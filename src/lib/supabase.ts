// Supabase bağlantısı. Bu adres ve "publishable" anahtar herkese açık olacak şekilde tasarlanmıştır;
// verilerin güvenliği veritabanındaki RLS kurallarıyla sağlanır. Gizli (secret) anahtar projede kullanılmaz.
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  'https://ansygndkzjrvrjuxiloc.supabase.co',
  'sb_publishable_oUES1vA9K5M4JUUWjkuqKA_D_m4hpx-'
)
