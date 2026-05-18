import express from 'express'
import { PrismaClient } from '@prisma/client'
import assetsRouter from './routes/assets.js'
import investorsRouter from './routes/investors.js'
import { corsMiddleware } from './middleware/cors.js'
import { errorHandler } from './middleware/errorHandler.js'

export const prisma = new PrismaClient()

const app = express()

app.use(express.json())
app.use(corsMiddleware)

app.get('/healthz', (_, res) => res.json({ ok: true, timestamp: new Date().toISOString() }))

app.use('/api/assets', assetsRouter)
app.use('/api/investors', investorsRouter)

app.use(errorHandler)

const PORT = process.env.PORT ?? 3001
app.listen(PORT, () => {
  console.log(`[stellarrwa-backend] running on :${PORT}`)
})

process.on('SIGTERM', async () => {
  await prisma.$disconnect()
  process.exit(0)
})
