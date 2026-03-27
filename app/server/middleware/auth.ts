import { jwtVerify } from 'jose'

function getTokenFromHeader(event: any) {
  const auth = getHeader(event, 'authorization') || ''
  const m = auth.match(/^Bearer\s+(.+)$/i)
  return m?.[1]
}

export default defineEventHandler(async (event) => {
  const token = getTokenFromHeader(event)
  if (!token) {
    throw createError({ statusCode: 401, statusMessage: 'Missing token' })
  }

  const config = useRuntimeConfig()
  const secret = new TextEncoder().encode(config.jwtSecret)

  try {
    const { payload } = await jwtVerify(token, secret)
    ;(event.context as any).auth = payload
  } catch {
    throw createError({ statusCode: 401, statusMessage: 'Invalid token' })
  }
})

