import express from 'express'
import asyncHandler from 'express-async-handler'
import { protect, admin } from '../middleware/auth.js'
import Product from '../models/Product.js'
import User from '../models/User.js'
import Order from '../models/Order.js'

const router = express.Router()
router.use(protect, admin)

// products CRUD
router.post('/products', asyncHandler(async (req,res)=>{
  const p = await Product.create(req.body)
  res.json(p)
}))

router.put('/products/:id', asyncHandler(async (req,res)=>{
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(p)
}))

router.delete('/products/:id', asyncHandler(async (req,res)=>{
  await Product.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
}))

router.get('/stats', asyncHandler(async (req,res)=>{
  const users = await User.countDocuments()
  const orders = await Order.countDocuments()
  const revenueAgg = await Order.aggregate([ { $match: { status: 'paid' } }, { $group: { _id: null, total: { $sum: '$amount' } } } ])
  res.json({ users, orders, revenue: revenueAgg[0]?.total || 0 })
}))

export default router
