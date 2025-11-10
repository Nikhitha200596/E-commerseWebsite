import express from 'express'
import asyncHandler from 'express-async-handler'
import Coupon from '../models/Coupon.js'
const router = express.Router()

router.post('/apply', asyncHandler(async (req,res)=>{
  const { code, total } = req.body
  const c = await Coupon.findOne({ code, active: true, validTill: { $gt: new Date() } })
  if(!c) return res.status(400).json({ message: 'Invalid coupon' })
  const discount = Math.round((total * c.discountPercent) / 100)
  res.json({ discount, final: total - discount })
}))

export default router
