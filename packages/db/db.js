import dotenv from 'dotenv'
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import path from 'path'
import { fileURLToPath } from 'url'

const currentDir = path.dirname(fileURLToPath(import.meta.url))

dotenv.config({
  path: path.resolve(currentDir, '../../.env'),
}) //loads the neon connection string from the root .env

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is missing')
}

const client = postgres(process.env.DATABASE_URL)

export const db = drizzle(client)


/////connecting drizzle to neon