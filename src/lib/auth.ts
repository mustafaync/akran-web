// AKRAN web – hesap işlemleri (Supabase Auth)
// Kayıt ve giriş Supabase Auth ile yapılır. Şifreler Supabase tarafında saklanır.
// Kullanıcının adı, rolü gibi bilgiler "profiles" tablosundadır.

import { supabase } from './supabase'

export type Role = 'customer' | 'business' | 'admin'

export interface PublicUser {
  id: string
  name: string
  email: string
  phone: string
  role: Role
  businessId?: string // işletme hesabı hangi işletmenin sahibi
  active?: boolean // false ise hesap pasif (giriş yapamaz)
}

// Giriş/çıkış olunca menüdeki butonun güncellenmesi için gönderilen olay
export const AUTH_EVENT = 'akran-auth-change'

let currentUser: PublicUser | null = null
let allUsers: PublicUser[] = []
let preparing: Promise<void> | null = null

function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_EVENT))
}

function toPublic(p: any): PublicUser {
  return { id: p.id, name: p.name, email: p.email, phone: p.phone || '', role: p.role, businessId: p.business_id || undefined, active: p.active !== false }
}

async function loadProfile(): Promise<PublicUser | null> {
  const { data: sessionData } = await supabase.auth.getSession()
  const userId = sessionData.session?.user.id
  if (!userId) {
    currentUser = null
    return null
  }
  const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle()
  currentUser = data ? toPublic(data) : null
  return currentUser
}

export type AuthError = 'invalid' | 'emailTaken' | 'disabled' | 'confirmEmail'

export async function login(email: string, password: string): Promise<PublicUser | AuthError> {
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password })
  if (error) return error.message.toLowerCase().includes('confirm') ? 'confirmEmail' : 'invalid'
  const user = await loadProfile()
  if (!user) return 'invalid'
  if (user.active === false) {
    await supabase.auth.signOut()
    currentUser = null
    return 'disabled' // yönetici hesabı pasifleştirmiş
  }
  notifyAuthChange()
  return user
}

export interface BusinessSignup {
  name: string
  category: string
  address: string
}

// business verilirse hesap işletme hesabı olarak açılır (işletme kaydı veritabanı tetikleyicisi ile oluşur)
export async function register(name: string, email: string, password: string, phone = '', business?: BusinessSignup): Promise<PublicUser | AuthError> {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,
    options: {
      data: {
        name: name.trim(),
        phone: phone.trim(),
        ...(business
          ? { account_type: 'business', business_name: business.name.trim(), business_category: business.category, business_address: business.address.trim() }
          : {}),
      },
      emailRedirectTo: typeof window !== 'undefined' ? window.location.origin + (process.env.PAGES_BASE_PATH || '') + '/login/' : undefined,
    },
  })
  if (error) return error.message.toLowerCase().includes('already') ? 'emailTaken' : 'invalid'
  // Bu e-posta zaten kayıtlıysa Supabase boş "identities" listesi döndürür
  if (data.user && data.user.identities && data.user.identities.length === 0) return 'emailTaken'
  // E-posta doğrulaması açıksa oturum hemen açılmaz
  if (!data.session) return 'confirmEmail'
  const user = await loadProfile()
  notifyAuthChange()
  return user || 'invalid'
}

// Sayfa açılırken oturumu ve profili yükler (aynı anda birden fazla çağrılsa da bir kez çalışır)
export function prepareAccounts(): Promise<void> {
  if (!preparing) {
    preparing = loadProfile()
      .then(() => undefined)
      .finally(() => {
        preparing = null
      })
  }
  return preparing
}

export function getCurrentUser(): PublicUser | null {
  return currentUser && currentUser.active !== false ? currentUser : null
}

// Profil güncelleme (ad soyad, telefon)
export async function updateProfile(id: string, data: { name: string; phone: string }): Promise<PublicUser | null> {
  const { error } = await supabase.from('profiles').update({ name: data.name.trim(), phone: data.phone.trim() }).eq('id', id)
  if (error) return null
  const user = await loadProfile()
  notifyAuthChange()
  return user
}

// Sistem yöneticisi için: tüm kullanıcıları yükler (yönetici değilse yalnızca kendi profili gelir)
export async function loadAllUsers() {
  const { data } = await supabase.from('profiles').select('*').order('email')
  allUsers = (data || []).map(toPublic)
}

export function getAllUsers(): PublicUser[] {
  return allUsers
}

// Hesabı pasifleştirir / tekrar açar
export async function setUserActive(id: string, active: boolean) {
  await supabase.rpc('kullanici_pasif_yap', { p_id: id, p_active: active })
  await loadAllUsers()
}

// Müşteri kendi hesabını siler; randevulardaki adı "Silinmiş kullanıcı" olur
export async function deleteAccount() {
  await supabase.rpc('hesabimi_sil')
  await supabase.auth.signOut()
  currentUser = null
  notifyAuthChange()
}

export async function logout() {
  await supabase.auth.signOut()
  currentUser = null
  allUsers = []
  notifyAuthChange()
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}
