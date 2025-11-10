import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Product from './models/Product.js'
import products from "./productsData.js";

dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI

const products = [
  // === BASE PRODUCTS ===
  {
    name: 'Aurora Phone X',
    price: 69999,
    description: 'Flagship phone with AI camera.',
    images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'],
    category: 'phones',
    stock: 25,
    rating: 4.6
  },
  {
    name: 'NebulaBook Pro',
    price: 119999,
    description: 'Ultra-slim laptop, OLED display.',
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8'],
    category: 'laptops',
    stock: 10,
    rating: 4.7
  },
  {
    name: 'EchoPods Max',
    price: 15999,
    description: 'ANC earbuds with long battery.',
    images: ['https://images.unsplash.com/photo-1518443781041-41e6f94424b3'],
    category: 'audio',
    stock: 50,
    rating: 4.4
  },
  {
    name: 'Samsung Galaxy S23 Ultra',
    description: '200MP Pro camera | Snapdragon 8 Gen 2 | 12GB RAM',
    category: 'mobiles',
    price: 124999,
    rating: 4.8,
    stock: 20,
    images: ['https://images.unsplash.com/photo-1673039151158-7d6d4debcde1?w=800']
  },

  // === SHOES SECTION (50 ITEMS) ===
  {
    name: 'Nike Air Zoom Pegasus 40',
    price: 8999,
    description: 'Lightweight running shoes with responsive foam.',
    category: 'shoes',
    stock: 40,
    rating: 4.6,
    images: ['https://images.unsplash.com/photo-1600180758890-6f02de92a4a1?w=800']
  },
  {
    name: 'Adidas Ultraboost 23',
    price: 11999,
    description: 'Performance running shoes with adaptive cushioning.',
    category: 'shoes',
    stock: 35,
    rating: 4.8,
    images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800']
  },
  {
    name: 'Puma Smash Classic',
    price: 4999,
    description: 'Casual sneakers with soft suede upper and rubber sole.',
    category: 'shoes',
    stock: 60,
    rating: 4.3,
    images: ['https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800']
  },
  {
    name: 'Woodland Leather Trek',
    price: 6999,
    description: 'Outdoor shoes built for durability and comfort.',
    category: 'shoes',
    stock: 25,
    rating: 4.5,
    images: ['https://images.unsplash.com/photo-1612815154858-60aa4c8a88d8?w=800']
  },
  {
    name: 'Bata Formal Leather Shoes',
    price: 3499,
    description: 'Classic office wear with soft lining and polish-ready finish.',
    category: 'shoes',
    stock: 45,
    rating: 4.2,
    images: ['https://images.unsplash.com/photo-1571731956672-bc6b4d4d5fdd?w=800']
  },
]

// === DATABASE SEEDING ===
;(async () => {
  try {
    console.log('⏳ Connecting to MongoDB...')
    await mongoose.connect(MONGODB_URI)
    console.log('✅ MongoDB connected')

    console.log('🗑️ Clearing old products...')
    await Product.deleteMany({})

    console.log('🌱 Inserting new products...')
    await Product.insertMany(products)

    console.log(`✅ Seeded products successfully: ${products.length}`)
  } catch (err) {
    console.error('❌ Error seeding database:', err)
  } finally {
    await mongoose.disconnect()
    console.log('🔌 MongoDB disconnected')
    process.exit(0)
  }
})()
