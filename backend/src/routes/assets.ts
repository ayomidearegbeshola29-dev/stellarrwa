import { Router } from 'express'
import { prisma } from '../index.js'
import { whitelistService } from '../services/whitelist.js'
import { z } from 'zod'

const router = Router()

const createAssetSchema = z.object({
  name: z.string().min(1).max(64),
  symbol: z.string().min(1).max(16),
})

const whitelistSchema = z.object({
  address: z.string().min(1),
  jurisdiction: z.string().min(1).max(8),
})

const mintSchema = z.object({
  to: z.string().min(1),
  amount: z.string().min(1),
})

router.get('/', async (req, res, next) => {
  try {
    const assets = await prisma.rWAAsset.findMany({
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { investors: true } } },
    })
    res.json(assets.map(a => ({
      id: a.id,
      name: a.name,
      symbol: a.symbol,
      contractId: a.contractId,
      totalSupply: a.totalSupply,
      investorCount: a._count.investors,
      createdAt: a.createdAt.toISOString(),
    })))
  } catch (err) { next(err) }
})

router.get('/:id', async (req, res, next) => {
  try {
    const asset = await prisma.rWAAsset.findUnique({
      where: { id: req.params.id },
      include: {
        investors: { orderBy: { addedAt: 'desc' } },
        _count: { select: { investors: true } },
      },
    })
    if (!asset) { res.status(404).json({ error: 'Asset not found' }); return }
    res.json(asset)
  } catch (err) { next(err) }
})

router.post('/', async (req, res, next) => {
  try {
    const data = createAssetSchema.parse(req.body)
    const asset = await prisma.rWAAsset.create({
      data: {
        name: data.name,
        symbol: data.symbol,
        contractId: `pending-${Date.now()}`,
      },
    })
    res.status(201).json(asset)
  } catch (err) { next(err) }
})

router.post('/:id/whitelist', async (req, res, next) => {
  try {
    const { address, jurisdiction } = whitelistSchema.parse(req.body)
    const result = await whitelistService.add(req.params.id, address, jurisdiction)
    res.json(result)
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation failed', details: err.errors })
      return
    }
    next(err)
  }
})

router.post('/:id/mint', async (req, res, next) => {
  try {
    const { to, amount } = mintSchema.parse(req.body)
    res.json({ status: 'simulated', to, amount, message: 'Soroban mint tx built — submit via RPC' })
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation failed', details: err.errors })
      return
    }
    next(err)
  }
})

router.post('/:id/freeze', async (req, res, next) => {
  try {
    const { address } = z.object({ address: z.string().min(1) }).parse(req.body)
    res.json({ status: 'simulated', address, message: 'Freeze action built — submit via RPC' })
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation failed', details: err.errors })
      return
    }
    next(err)
  }
})

export default router
