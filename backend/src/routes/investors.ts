import { Router } from 'express'
import { prisma } from '../index.js'

const router = Router()

router.get('/', async (req, res, next) => {
  try {
    const investors = await prisma.investor.findMany({
      include: { asset: { select: { name: true, symbol: true } } },
      orderBy: { addedAt: 'desc' },
    })
    res.json(investors)
  } catch (err) { next(err) }
})

export default router
