import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'

const connectionString = `postgresql://postgres:admin@localhost:5432/postgres`

const adapter = new PrismaPg({ connectionString })
const client = new PrismaClient({
    adapter: adapter
})

export { client }