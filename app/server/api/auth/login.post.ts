import { SignJWT } from 'jose'
import bcrypt from 'bcryptjs'

type LoginBody = {
  username?: string
  password?: string
}

const DEV_USERS = [
  {
    id: 1,
    username: 'admin',
    passwordHash: bcrypt.hashSync('admin', 10),
    role: 'admin',
  },
]

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) as LoginBody
  const username = (body.username ?? '').trim()
  const password = body.password ?? ''

  if (!username || !password) {
    throw createError({ statusCode: 400, statusMessage: 'Missing credentials' })
  }

  // DB hook point: replace DEV_USERS with a real lookup via drizzle if desired.
  const user = DEV_USERS.find((u) => u.username === username)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }

  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }

  const config = useRuntimeConfig()
  const secret = new TextEncoder().encode(config.jwtSecret)

  const token = await new SignJWT({
    sub: String(user.id),
    username: user.username,
    role: user.role,
  })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret)

  return {
    token,
    user: { id: user.id, username: user.username, role: user.role },
  }
})

