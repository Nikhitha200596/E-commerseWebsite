import express from 'express'
import asyncHandler from 'express-async-handler'
import Stripe from 'stripe'
import Order from '../models/Order.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()
const stripe = new Stripe(process.env.STRIPE_SECRET)

router.post('/create-session', protect, asyncHandler(async (req,res)=>{
  const { items, shipping } = req.body
  // items: [{ name, price, qty, image, productId }]
  const line_items = items.map(i => ({
    price_data: {
      currency: 'inr',
      product_data: { name: i.name, images: i.image ? [i.image] : [] },
      unit_amount: Math.round(i.price * 100)
    },
    quantity: i.qty
  }))
  const order = await Order.create({
    user: req.user._id,
    items: items.map(i => ({ product: i.productId, name: i.name, price: i.price, qty: i.qty, image: i.image })),
    amount: items.reduce((a,b)=>a+b.price*b.qty,0),
    shipping,
    status: 'pending'
  })
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items,
    success_url: `${process.env.CLIENT_URL}/order-success?order=${order._id}`,
    cancel_url: `${process.env.CLIENT_URL}/cart`,
    metadata: { orderId: String(order._id) }
  })
  res.json({ id: session.id, url: session.url })
}))

// Webhook to mark paid
router.post('/webhook', express.raw({type: 'application/json'}), async (req,res)=>{
  const sig = req.headers['stripe-signature']
  let event
  try{
    event = require('stripe').webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET)
  }catch(err){
    console.error('Webhook signature verification failed', err.message)
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  if(event.type === 'checkout.session.completed'){
    const session = event.data.object
    const orderId = session.metadata?.orderId
    await Order.findByIdAndUpdate(orderId, { status: 'paid', paymentIntentId: session.payment_intent })
  }
  res.json({ received: true })
})

export default router
