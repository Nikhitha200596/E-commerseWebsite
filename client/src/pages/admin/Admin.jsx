import { useEffect, useState } from 'react'
import { useAuth } from '../../state/auth.jsx'

export default function Admin(){
  const { authFetch } = useAuth()
  const [stats, setStats] = useState(null)
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')

  useEffect(()=>{
    authFetch(`${import.meta.env.VITE_API_BASE}/api/admin/stats`).then(r=>r.json()).then(setStats)
  },[])

  async function createProduct(e){
    e.preventDefault()
    const res = await authFetch(`${import.meta.env.VITE_API_BASE}/api/admin/products`, {
      method:'POST', body: JSON.stringify({ name, price: Number(price), images: [], category: 'misc', stock: 5 })
    })
    alert(res.ok ? 'Product created' : 'Error')
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <div className="card">
        <h3 className="font-semibold">Stats</h3>
        {stats ? <div className="grid grid-cols-3 gap-3 mt-3">
          <div className="card">Users: {stats.users}</div>
          <div className="card">Orders: {stats.orders}</div>
          <div className="card">Revenue: ₹{stats.revenue}</div>
        </div> : <p>Loading…</p>}
      </div>

      <form className="card flex gap-3 items-end" onSubmit={createProduct}>
        <div className="flex-1">
          <label className="text-sm">Name</label>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div>
          <label className="text-sm">Price</label>
          <input className="input" value={price} onChange={e=>setPrice(e.target.value)} />
        </div>
        <button className="btn-primary">Add Product</button>
      </form>
    </div>
  )
}
