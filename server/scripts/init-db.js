import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'
import { env } from '../src/config/env.js'

const { Client } = pg

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const sqlDir = path.resolve(__dirname, '../sql')

const SEED_MENUS = [
  {
    name: '아메리카노(ICE)',
    description: '시원하고 깔끔한 아이스 아메리카노',
    price: 4000,
    image_url: '/images/americano-ice.svg',
    stock: 10,
  },
  {
    name: '아메리카노(HOT)',
    description: '고소한 원두 향의 핫 아메리카노',
    price: 4000,
    image_url: '/images/americano-hot.svg',
    stock: 10,
  },
  {
    name: '카페라떼',
    description: '부드러운 우유와 에스프레소의 조화',
    price: 5000,
    image_url: '/images/cafe-latte.svg',
    stock: 10,
  },
  {
    name: '바닐라라떼',
    description: '달콤한 바닐라 시럽이 들어간 라떼',
    price: 5500,
    image_url: '/images/vanilla-latte.svg',
    stock: 10,
  },
  {
    name: '카라멜 마키아또',
    description: '카라멜 드리즐과 에스프레소의 달콤함',
    price: 6000,
    image_url: '/images/caramel-macchiato.svg',
    stock: 10,
  },
  {
    name: '콜드브루',
    description: '12시간 저온 추출한 진한 콜드브루',
    price: 4500,
    image_url: '/images/cold-brew.svg',
    stock: 10,
  },
]

const SEED_OPTIONS = [
  { name: '샷 추가', extra_price: 500 },
  { name: '시럽 추가', extra_price: 0 },
]

async function ensureDatabase() {
  const admin = new Client({
    host: env.db.host,
    port: env.db.port,
    database: 'postgres',
    user: env.db.user,
    password: env.db.password,
  })

  await admin.connect()

  const exists = await admin.query(
    'SELECT 1 FROM pg_database WHERE datname = $1',
    [env.db.database],
  )

  if (exists.rowCount === 0) {
    await admin.query(`CREATE DATABASE ${quoteIdent(env.db.database)}`)
    console.log(`[db:init] Created database "${env.db.database}"`)
  } else {
    console.log(`[db:init] Database "${env.db.database}" already exists`)
  }

  await admin.end()
}

function quoteIdent(name) {
  return `"${name.replace(/"/g, '""')}"`
}

async function runSqlFile(client, filename) {
  const sql = await fs.readFile(path.join(sqlDir, filename), 'utf8')
  await client.query(sql)
  console.log(`[db:init] Applied ${filename}`)
}

async function seedIfEmpty(client) {
  const { rows } = await client.query('SELECT COUNT(*)::int AS count FROM menus')
  if (rows[0].count > 0) {
    console.log('[db:init] Seed skipped (menus already exist)')
    return
  }

  const optionIds = []

  for (const option of SEED_OPTIONS) {
    const result = await client.query(
      `INSERT INTO options (name, extra_price)
       VALUES ($1, $2)
       RETURNING id`,
      [option.name, option.extra_price],
    )
    optionIds.push(result.rows[0].id)
  }

  for (const menu of SEED_MENUS) {
    const menuResult = await client.query(
      `INSERT INTO menus (name, description, price, image_url, stock)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [menu.name, menu.description, menu.price, menu.image_url, menu.stock],
    )
    const menuId = menuResult.rows[0].id

    for (const optionId of optionIds) {
      await client.query(
        `INSERT INTO menu_options (menu_id, option_id) VALUES ($1, $2)`,
        [menuId, optionId],
      )
    }
  }

  console.log('[db:init] Seed data inserted')
}

async function main() {
  await ensureDatabase()

  const client = new Client({
    host: env.db.host,
    port: env.db.port,
    database: env.db.database,
    user: env.db.user,
    password: env.db.password,
  })

  await client.connect()
  await runSqlFile(client, 'schema.sql')
  await seedIfEmpty(client)

  const ping = await client.query('SELECT NOW() AS now')
  console.log(`[db:init] Connected to "${env.db.database}" at ${ping.rows[0].now}`)

  await client.end()
}

main().catch((err) => {
  console.error('[db:init] Failed:', err.message)
  process.exit(1)
})
