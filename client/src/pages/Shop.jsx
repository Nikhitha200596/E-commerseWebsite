import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProducts } from '../services/api.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Shop(){
  const [params, setParams] = useSearchParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(()=>{
    const q = {}; if(params.get('q')) q.q = params.get('q'); if(params.get('category')) q.category = params.get('category')
    setLoading(true); getProducts(q).then(setItems).finally(()=>setLoading(false))
  }, [params])

  const sorted = useMemo(()=>{
    const s = params.get('sort')
    const list = [...items]
    if(s==='price-asc') list.sort((a,b)=>a.price-b.price)
    if(s==='price-desc') list.sort((a,b)=>b.price-a.price)
    if(s==='rating-desc') list.sort((a,b)=>b.rating-a.rating)
    return list
  },[items, params])

  const set = (k,v)=>{ const next = new URLSearchParams(params); v?next.set(k,v):next.delete(k); setParams(next) }

  return (
    <div>
      <div className="card mb-4 flex flex-wrap items-center gap-3">
        <select className="input max-w-xs" value={params.get('category')||''} onChange={e=>set('category', e.target.value)}>
          <option value="">All categories</option>
          <option value="phones">Phones</option>
          <option value="laptops">Laptops</option>
          <option value="audio">Audio</option>
        </select>
        <select className="input max-w-xs" value={params.get('sort')||''} onChange={e=>set('sort', e.target.value)}>
          <option value="">Sort by</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Rating: High to Low</option>
        </select>
      </div>
      {loading ? <p>Loading…</p> : (
        <div className="grid-cards">
          {sorted.map(p => <ProductCard key={p._id} p={p} />)}
        </div>
      )}
    </div>
  )
}
