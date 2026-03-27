import { drizzle } from 'drizzle-orm/node-postgres'
import pg from 'pg'

let _db: ReturnType<typeof drizzle> | null = null

export function getDb() {
  if (_db) return _db

  const config = useRuntimeConfig()
  if (!config.databaseUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: 'DATABASE_URL is not configured',
    })
  }

  const pool = new pg.Pool({
    connectionString: config.databaseUrl,
  })

  _db = drizzle(pool)
  return _db
}

