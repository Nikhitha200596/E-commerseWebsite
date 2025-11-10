import { useEffect, useState } from 'react'
import { useAuth } from '../state/auth.jsx'

export default function Account(){
  const { authFetch } = useAuth()
  const [orders, setOrders] = useState([])
  useEffect(()=>{
    authFetch(`${import.meta.env.VITE_API_BASE}/api/orders/mine`).then(r=>r.json()).then(setOrders)
  },[])
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My Account</h1>
      <div className="card">
        <h3 className="font-semibold mb-2">Orders</h3>
        <ul className="space-y-2 text-sm">{orders.map(o => (
          <li key={o._id} className="border-b border-zinc-200 dark:border-zinc-800 pb-2">
            <div>#{o._id} • ₹{o.amount} • {o.status}</div>
          </li>
        ))}</ul>
      </div>
    </div>
  )
}
