-- İşletme sahibi kendi kaydını yapabilsin: kayıt sırasında hesap türü "business" ise
-- işletme, varsayılan çalışan ve işletme rolü otomatik oluşturulur.
-- Güvenlik: rol yalnızca bu fonksiyon tarafından, yeni oluşturulan kendi işletmesi için verilir.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  bname text := trim(coalesce(meta->>'business_name', ''));
  bid text;
begin
  insert into profiles (id, email, name, phone)
  values (new.id, lower(new.email), coalesce(meta->>'name', ''), coalesce(meta->>'phone', ''));

  if meta->>'account_type' = 'business' and length(bname) >= 2 then
    if exists (select 1 from businesses where lower(name) = lower(bname)) then
      bname := bname || ' ' || substr(md5(random()::text), 1, 4);
    end if;
    bid := gen_random_uuid()::text;
    insert into businesses (id, name, category, address, phone, description)
    values (bid, left(bname, 80), left(coalesce(meta->>'business_category', ''), 40), left(coalesce(meta->>'business_address', ''), 200),
            left(coalesce(meta->>'phone', ''), 30), '');
    insert into employees (business_id, name) values (bid, coalesce(nullif(trim(meta->>'name'), ''), 'Çalışan'));
    update profiles set role = 'business', business_id = bid where id = new.id;
  end if;
  return new;
end
$$;
