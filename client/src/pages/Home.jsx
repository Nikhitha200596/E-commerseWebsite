import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getProducts } from '../services/api.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Home(){
  const [items, setItems] = useState([])
  useEffect(()=>{ getProducts({}).then(setItems) },[])
  return (
    <div className="space-y-8">
      <section className="hero">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-black leading-tight">Bold Tech. Luxury Finish.</h1>
          <p className="mt-2 text-white/90">Experience premium gadgets curated for performance and style.</p>
          <Link to="/shop" className="btn mt-6 bg-white text-zinc-900 hover:bg-zinc-100 border-transparent rounded-2xl px-6 py-3">Shop Now</Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-4">Featured</h2>
        <div className="grid-cards">
          {items.slice(0,8).map(p => <ProductCard key={p._id} p={p} />)}
        </div>
      </section>
    </div>
  )
}
