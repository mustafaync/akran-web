// AKRAN web – basit (demo) hesap sistemi
// Projede henüz sunucu (backend) olmadığı için hesaplar yalnızca bu tarayıcının
// localStorage alanında tutulur. Şifreler düz metin değil, kullanıcıya özel
// rastgele bir "salt" ile SHA-256 özeti (hash) olarak saklanır.
// Gerçek sistemde bu işlemler sunucuda yapılmalıdır.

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

interface StoredUser extends PublicUser {
  salt: string
  passwordHash: string
}

const USERS_KEY = 'akran-web-users-v2'
// Giriş/çıkış olunca menüdeki butonun güncellenmesi için gönderilen olay
export const AUTH_EVENT = 'akran-auth-change'

function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_EVENT))
}
const SESSION_KEY = 'akran-web-session'

// Mobil uygulamadaki demo hesaplarla aynı bilgiler
const DEMO_USERS: Array<PublicUser & { password: string }> = [
  { id: 'u1', name: 'Ali Yılmaz', email: 'musteri@akran.com', phone: '0532 111 22 33', role: 'customer', password: '123456' },
  { id: 'u2', name: 'Ahmet Usta', email: 'isletme@akran.com', phone: '0216 555 10 20', role: 'business', businessId: 'b1', password: '123456' },
  { id: 'u0', name: 'Sistem Yöneticisi', email: 'yonetici@akran.com', phone: '', role: 'admin', password: '123456' },
]

function randomId(): string {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(salt + password)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

function readUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? (JSON.parse(raw) as StoredUser[]) : []
  } catch {
    return []
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function toPublic(user: StoredUser): PublicUser {
  return { id: user.id, name: user.name, email: user.email, phone: user.phone || '', role: user.role, businessId: user.businessId, active: user.active !== false }
}

// İlk açılışta demo hesapları (şifreleri hash'lenmiş olarak) ekler
async function ensureDemoUsers(): Promise<StoredUser[]> {
  const users = readUsers()
  let changed = false
  for (const demo of DEMO_USERS) {
    if (!users.some((u) => u.email === demo.email)) {
      const salt = randomId()
      users.push({
        id: demo.id,
        name: demo.name,
        email: demo.email,
        phone: demo.phone,
        role: demo.role,
        businessId: demo.businessId,
        salt,
        passwordHash: await hashPassword(demo.password, salt),
      })
      changed = true
    }
  }
  if (changed) writeUsers(users)
  return users
}

export type AuthError = 'invalid' | 'emailTaken' | 'disabled'

export async function login(email: string, password: string): Promise<PublicUser | AuthError> {
  const users = await ensureDemoUsers()
  const user = users.find((u) => u.email === email.trim().toLowerCase())
  if (!user) return 'invalid'
  const hash = await hashPassword(password, user.salt)
  if (hash !== user.passwordHash) return 'invalid'
  if (user.active === false) return 'disabled' // yönetici hesabı pasifleştirmiş
  localStorage.setItem(SESSION_KEY, user.id)
  notifyAuthChange()
  return toPublic(user)
}

export async function register(name: string, email: string, password: string, phone = ''): Promise<PublicUser | AuthError> {
  const users = await ensureDemoUsers()
  const normalized = email.trim().toLowerCase()
  if (users.some((u) => u.email === normalized)) return 'emailTaken'
  const salt = randomId()
  const user: StoredUser = {
    id: randomId(),
    name: name.trim(),
    email: normalized,
    phone: phone.trim(),
    role: 'customer',
    salt,
    passwordHash: await hashPassword(password, salt),
  }
  writeUsers([...users, user])
  localStorage.setItem(SESSION_KEY, user.id)
  notifyAuthChange()
  return toPublic(user)
}

export function getCurrentUser(): PublicUser | null {
  try {
    const id = localStorage.getItem(SESSION_KEY)
    if (!id) return null
    const user = readUsers().find((u) => u.id === id)
    return user && user.active !== false ? toPublic(user) : null
  } catch {
    return null
  }
}

// Profil güncelleme (ad soyad, telefon)
export function updateProfile(id: string, data: { name: string; phone: string }): PublicUser | null {
  const users = readUsers()
  const user = users.find((u) => u.id === id)
  if (!user) return null
  user.name = data.name.trim()
  user.phone = data.phone.trim()
  writeUsers(users)
  notifyAuthChange()
  return toPublic(user)
}

// Sistem yöneticisi için: tüm kullanıcıları listeler
export function getAllUsers(): PublicUser[] {
  return readUsers().map(toPublic)
}

// Hesabı pasifleştirir / tekrar açar
export function setUserActive(id: string, active: boolean) {
  const users = readUsers()
  const user = users.find((u) => u.id === id)
  if (!user) return
  user.active = active
  writeUsers(users)
}

// Hesabı siler (müşteri kendi hesabını silmek isterse)
export function deleteAccount(id: string) {
  writeUsers(readUsers().filter((u) => u.id !== id))
  localStorage.removeItem(SESSION_KEY)
  notifyAuthChange()
}

// Sayfa açılışında demo hesapların hazır olmasını sağlar
export async function prepareAccounts() {
  await ensureDemoUsers()
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
  notifyAuthChange()
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}
