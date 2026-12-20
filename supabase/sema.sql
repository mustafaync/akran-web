create extension if not exists btree_gist;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text not null default '',
  phone text not null default '',
  role text not null default 'customer' check (role in ('customer','business','admin')),
  business_id text,
  active boolean not null default true
);

create table public.businesses (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  category text not null default '',
  address text not null default '',
  phone text not null default '',
  description text not null default '',
  rating numeric not null default 0,
  work_start text not null default '09:00',
  work_end text not null default '18:00',
  work_days int[] not null default '{1,2,3,4,5,6}',
  active boolean not null default true
);

create table public.employees (
  id text primary key default gen_random_uuid()::text,
  business_id text not null references public.businesses(id) on delete cascade,
  name text not null,
  service_ids text[]
);

create table public.services (
  id text primary key default gen_random_uuid()::text,
  business_id text not null references public.businesses(id) on delete cascade,
  name text not null,
  duration int not null check (duration > 0),
  price numeric not null default 0
);

create table public.appointments (
  id text primary key default gen_random_uuid()::text,
  business_id text not null references public.businesses(id) on delete cascade,
  business_name text not null,
  customer_id uuid,
  customer_name text not null,
  service_id text not null,
  service_name text not null,
  price numeric not null default 0,
  employee_id text not null,
  employee_name text not null,
  date date not null,
  start_time time not null,
  end_time time not null,
  status text not null default 'pending' check (status in ('pending','approved','cancelled','completed','noshow')),
  check (end_time > start_time),
  constraint randevu_cakismasi exclude using gist (
    employee_id with =,
    tsrange(date + start_time, date + end_time) with &&
  ) where (status <> 'cancelled')
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  target_user_id uuid,
  target_business_id text,
  text_tr text not null,
  text_en text not null,
  created_at timestamptz not null default now(),
  read boolean not null default false
);

create function public.is_admin() returns boolean language sql security definer stable set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin' and active)
$$;

create function public.owns_business(b text) returns boolean language sql security definer stable set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'business' and business_id = b and active)
$$;

create function public.is_active_user() returns boolean language sql security definer stable set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and active)
$$;

alter table public.profiles enable row level security;
alter table public.businesses enable row level security;
alter table public.employees enable row level security;
alter table public.services enable row level security;
alter table public.appointments enable row level security;
alter table public.notifications enable row level security;

create policy profiles_oku on public.profiles for select to authenticated using (id = auth.uid() or is_admin());
create policy profiles_guncelle on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy isletme_oku on public.businesses for select using (true);
create policy isletme_yaz on public.businesses for update to authenticated using (owns_business(id) or is_admin()) with check (owns_business(id) or is_admin());

create policy calisan_oku on public.employees for select using (true);
create policy calisan_ekle on public.employees for insert to authenticated with check (owns_business(business_id));
create policy calisan_yaz on public.employees for update to authenticated using (owns_business(business_id)) with check (owns_business(business_id));
create policy calisan_sil on public.employees for delete to authenticated using (owns_business(business_id));

create policy hizmet_oku on public.services for select using (true);
create policy hizmet_ekle on public.services for insert to authenticated with check (owns_business(business_id));
create policy hizmet_yaz on public.services for update to authenticated using (owns_business(business_id)) with check (owns_business(business_id));
create policy hizmet_sil on public.services for delete to authenticated using (owns_business(business_id));

create policy randevu_oku on public.appointments for select to authenticated using (customer_id = auth.uid() or owns_business(business_id) or is_admin());
create policy randevu_ekle on public.appointments for insert to authenticated with check (customer_id = auth.uid() and status = 'pending' and is_active_user());
create policy randevu_guncelle on public.appointments for update to authenticated using (customer_id = auth.uid() or owns_business(business_id)) with check (customer_id = auth.uid() or owns_business(business_id));

create policy bildirim_oku on public.notifications for select to authenticated using (target_user_id = auth.uid() or owns_business(target_business_id));
create policy bildirim_guncelle on public.notifications for update to authenticated using (target_user_id = auth.uid() or owns_business(target_business_id)) with check (target_user_id = auth.uid() or owns_business(target_business_id));

revoke insert, update, delete on public.profiles from authenticated, anon;
grant update (name, phone) on public.profiles to authenticated;
revoke update on public.businesses from authenticated;
grant update (name, category, address, phone, description, work_start, work_end, work_days, active) on public.businesses to authenticated;
revoke insert, delete on public.businesses from authenticated, anon;
revoke insert, update, delete on public.notifications from authenticated, anon;
grant update (read) on public.notifications to authenticated;
revoke all on public.profiles, public.appointments, public.notifications from anon;
revoke insert, update, delete on public.businesses, public.employees, public.services from anon;

create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email, name, phone)
  values (new.id, lower(new.email), coalesce(new.raw_user_meta_data->>'name', ''), coalesce(new.raw_user_meta_data->>'phone', ''));
  return new;
end
$$;
create trigger yeni_kullanici after insert on auth.users for each row execute function public.handle_new_user();

create function public.randevu_kontrol() returns trigger language plpgsql security definer set search_path = public as $$
declare b businesses;
begin
  if tg_op = 'INSERT' then
    select * into b from businesses where id = new.business_id;
    if b.id is null or not b.active then raise exception 'isletme_yok'; end if;
    if not (extract(dow from new.date)::int = any (b.work_days)) then raise exception 'isletme_kapali'; end if;
    if new.date < (now() at time zone 'Europe/Istanbul')::date then raise exception 'gecmis_tarih'; end if;
    return new;
  end if;
  if not (owns_business(old.business_id) or is_admin()) then
    if new.status <> 'cancelled' or new.business_id <> old.business_id or new.customer_id is distinct from old.customer_id
       or new.date <> old.date or new.start_time <> old.start_time or new.end_time <> old.end_time
       or new.employee_id <> old.employee_id or new.service_id <> old.service_id or new.price <> old.price then
      raise exception 'yetkisiz_guncelleme';
    end if;
  end if;
  return new;
end
$$;
create trigger randevu_kontrol_ekle before insert on public.appointments for each row execute function public.randevu_kontrol();
create trigger randevu_kontrol_guncelle before update on public.appointments for each row execute function public.randevu_kontrol();

create function public.randevu_bildirim() returns trigger language plpgsql security definer set search_path = public as $$
declare ozet_tr text; ozet_en text;
begin
  if tg_op = 'INSERT' then
    insert into notifications (target_business_id, text_tr, text_en) values (
      new.business_id,
      'Yeni randevu talebi: ' || new.customer_name || ', ' || new.service_name || ' (' || new.date || ' ' || to_char(new.start_time, 'HH24:MI') || ', ' || new.employee_name || ')',
      'New booking request: ' || new.customer_name || ', ' || new.service_name || ' (' || new.date || ' ' || to_char(new.start_time, 'HH24:MI') || ', ' || new.employee_name || ')');
    return new;
  end if;
  if new.status = old.status or new.status not in ('approved','cancelled') then return new; end if;
  ozet_tr := new.service_name || ', ' || new.date || ' ' || to_char(new.start_time, 'HH24:MI');
  if auth.uid() is not distinct from new.customer_id then
    if new.status = 'cancelled' then
      insert into notifications (target_business_id, text_tr, text_en) values (new.business_id,
        new.customer_name || ' randevusunu iptal etti: ' || ozet_tr,
        new.customer_name || ' cancelled the booking: ' || ozet_tr);
    end if;
  elsif new.customer_id is not null then
    insert into notifications (target_user_id, text_tr, text_en) values (new.customer_id,
      new.business_name || case when new.status = 'approved' then ' randevunuzu onayladı: ' else ' randevunuzu iptal etti: ' end || ozet_tr,
      new.business_name || case when new.status = 'approved' then ' approved your booking: ' else ' cancelled your booking: ' end || ozet_tr);
  end if;
  return new;
end
$$;
create trigger randevu_bildirim_ekle after insert on public.appointments for each row execute function public.randevu_bildirim();
create trigger randevu_bildirim_guncelle after update on public.appointments for each row execute function public.randevu_bildirim();

create function public.dolu_saatler(p_business text)
returns table (id text, business_id text, employee_id text, date date, start_time time, end_time time, status text)
language sql security definer stable set search_path = public as $$
  select id, business_id, employee_id, date, start_time, end_time, status
  from appointments where business_id = p_business and status <> 'cancelled' and date >= current_date - 1
$$;
revoke all on function public.dolu_saatler(text) from public, anon;
grant execute on function public.dolu_saatler(text) to authenticated;

create function public.kullanici_pasif_yap(p_id uuid, p_active boolean) returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'yetkisiz'; end if;
  update profiles set active = p_active where id = p_id and role <> 'admin';
end
$$;
revoke all on function public.kullanici_pasif_yap(uuid, boolean) from public, anon;
grant execute on function public.kullanici_pasif_yap(uuid, boolean) to authenticated;

create function public.hesabimi_sil() returns void language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'yetkisiz'; end if;
  update appointments set customer_id = null, customer_name = 'Silinmiş kullanıcı' where customer_id = auth.uid();
  delete from notifications where target_user_id = auth.uid();
  delete from auth.users where id = auth.uid() and not exists (select 1 from profiles where id = auth.uid() and role <> 'customer');
end
$$;
revoke all on function public.hesabimi_sil() from public, anon;
grant execute on function public.hesabimi_sil() to authenticated;

insert into businesses (id, name, category, address, phone, description, rating, work_start, work_end, work_days) values
 ('b1','Makas Berber','Berber','Bağdat Cad. No: 112, Kadıköy / İstanbul','0216 555 10 20','Klasik ve modern erkek saç kesimi, sakal tıraşı ve bakım hizmetleri.',4.8,'09:00','20:00','{1,2,3,4,5,6}'),
 ('b2','Saç Tasarım Kuaför','Kuaför','Atatürk Bulvarı No: 45, Beylikdüzü / İstanbul','0212 555 30 40','Kesim, fön, boya ve saç bakımı için uzman kadromuzla hizmetinizdeyiz.',4.6,'10:00','19:00','{1,2,3,4,5,6}'),
 ('b3','Işıltı Güzellik Salonu','Güzellik Salonu','Cumhuriyet Mah. Gül Sok. No: 8, Esenyurt / İstanbul','0212 555 50 60','Cilt bakımı, kaş tasarımı, manikür ve pedikür hizmetleri.',4.7,'10:00','18:00','{2,3,4,5,6}'),
 ('b4','Usta Berber Salonu','Berber','İstiklal Cad. No: 210, Beyoğlu / İstanbul','0212 555 70 80','Çocuk tıraşı, damat tıraşı ve klasik ustura tıraşı.',4.5,'08:30','19:30','{1,2,3,4,5,6}');

insert into employees (id, business_id, name) values
 ('e1','b1','Ahmet Usta'),('e2','b1','Emre Kaya'),('e3','b2','Selin Aydın'),('e4','b2','Zeynep Arslan'),('e5','b3','Elif Demir'),('e6','b4','Hasan Yıldız');

insert into services (id, business_id, name, duration, price) values
 ('s1','b1','Saç Kesimi',30,300),('s2','b1','Sakal Tıraşı',30,150),('s3','b1','Saç + Sakal',60,400),
 ('s4','b2','Kadın Saç Kesimi',60,600),('s5','b2','Fön',30,250),('s6','b2','Saç Boyama',120,1500),
 ('s7','b3','Cilt Bakımı',60,900),('s8','b3','Manikür',30,350),('s9','b3','Kaş Tasarımı',30,250),
 ('s10','b4','Saç Kesimi',30,250),('s11','b4','Çocuk Tıraşı',30,200);

create function pg_temp.kullanici(p_email text, p_pw text, p_name text, p_phone text, p_role text, p_business text) returns uuid language plpgsql as $$
declare uid uuid := gen_random_uuid();
begin
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
  values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', p_email, crypt(p_pw, gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}', jsonb_build_object('name', p_name, 'phone', p_phone), now(), now(), '', '', '', '');
  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), uid, uid::text, jsonb_build_object('sub', uid::text, 'email', p_email), 'email', now(), now(), now());
  update public.profiles set role = p_role, business_id = p_business where id = uid;
  return uid;
end
$$;

do $$
declare musteri uuid; t1 date := current_date + 1; t2 date := current_date + 2;
begin
  musteri := pg_temp.kullanici('musteri@akran.com', '123456', 'Ali Yılmaz', '0532 111 22 33', 'customer', null);
  perform pg_temp.kullanici('isletme@akran.com', '123456', 'Ahmet Usta', '0216 555 10 20', 'business', 'b1');
  perform pg_temp.kullanici('yonetici@akran.com', '__YONETICI_SIFRESI__', 'Sistem Yöneticisi', '', 'admin', null);
  if extract(dow from t1) = 0 then t1 := t1 + 1; end if;
  if extract(dow from t2) = 0 then t2 := t2 + 1; end if;
  insert into appointments (business_id, business_name, customer_id, customer_name, service_id, service_name, price, employee_id, employee_name, date, start_time, end_time, status) values
   ('b1','Makas Berber', musteri,'Ali Yılmaz','s1','Saç Kesimi',300,'e1','Ahmet Usta', t1,'14:00','14:30','approved'),
   ('b1','Makas Berber', null,'Mehmet Demir','s3','Saç + Sakal',400,'e1','Ahmet Usta', t1,'15:00','16:00','pending'),
   ('b1','Makas Berber', null,'Can Öztürk','s2','Sakal Tıraşı',150,'e2','Emre Kaya', t1,'11:00','11:30','pending'),
   ('b1','Makas Berber', null,'Burak Şahin','s1','Saç Kesimi',300,'e1','Ahmet Usta', t2,'10:00','10:30','approved');
  delete from notifications;
end
$$;
