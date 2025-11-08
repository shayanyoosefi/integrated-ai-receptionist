// Simple in-memory mock users database
// Passwords are plaintext for demo purposes only. Do NOT use in production.

const users = [
  {
    id: 'u1',
    name: 'Alice Johnson',
    email: 'alice@customer.com',
    password: 'customer123',
    role: 'customer',
  },
  {
    id: 'u2',
    name: 'Bob Owner',
    email: 'bob@owner.com',
    password: 'owner123',
    role: 'owner',
  },
  {
    id: 'u3',
    name: 'Carol Admin',
    email: 'carol@admin.com',
    password: 'admin123',
    role: 'admin',
  },
]

export function findUserByEmail(email) {
  return users.find((u) => u.email.toLowerCase() === String(email || '').toLowerCase())
}

export function authenticate(email, password) {
  const user = findUserByEmail(email)
  if (!user) return null
  if (String(user.password) !== String(password)) return null
  // Return a copy without password
  const { password: _, ...safeUser } = user
  return safeUser
}

export function listUsers() {
  return users.map(({ password, ...u }) => u)
}


