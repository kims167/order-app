import { pool } from './pool.js'

export { pool }

export async function query(text, params) {
  return pool.query(text, params)
}

export async function testConnection() {
  const result = await pool.query('SELECT NOW() AS now')
  return result.rows[0]
}

export async function closePool() {
  await pool.end()
}
