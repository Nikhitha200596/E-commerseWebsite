import express from 'express'
import asyncHandler from 'express-async-handler'
import User from '../models/User.js'
import { signToken } from '../utils/token.js'
import { protect } from '../middleware/auth.js'
const router = express.Router()

router.post('/signup', asyncHandler(async (req, res) => {
  const { name, email, password } = req.body
  const exists = await User.findOne({ email })
  if(exists) return res.status(400).json({ message: 'Email already in use' })
  const user = await User.create({ name, email, password })
  const token = signToken(user)
  res.json({ user: { id: user._id, name, email, role: user.role }, token })
}))

router.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })
  if(!user || !(await user.matchPassword(password))) return res.status(401).json({ message: 'Invalid credentials' })
  const token = signToken(user)
  res.json({ user: { id: user._id, name: user.name, email, role: user.role }, token })
}))

router.get('/me', protect, asyncHandler(async (req,res)=>{
  res.json({ user: req.user })
}))

export default router
