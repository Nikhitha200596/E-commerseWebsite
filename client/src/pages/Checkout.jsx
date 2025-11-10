import { useState } from 'react'
import { useCart } from '../state/cart.jsx'
import { useAuth } from '../state/auth.jsx'

export default function Checkout(){
  const cart = useCart()
  const { authFetch } = useAuth()
  const [shipping, setShipping] = useState({ name:'', address:'', city:'', zip:'' })
  const [loading, setLoading] = useState(false)

  const place = async (e) => {
    e.preventDefault()
    setLoading(true)
    const res = await authFetch(`${import.meta.env.VITE_API_BASE}/api/checkout/create-session`, {
      method:'POST', body: JSON.stringify({ items: cart.items, shipping })
    })
    setLoading(false)
    if(!res.ok) return alert('Checkout error')
    const data = await res.json()
    window.location.href = data.url
  }

  return (
    <form onSubmit={place} className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <h3 className="font-semibold mb-3">Shipping details</h3>
        {['name','address','city','zip'].map(k => (
          <input key={k} required placeholder={k} className="input mb-2" value={shipping[k]} onChange={e=>setShipping(s=>({...s,[k]:e.target.value}))} />
        ))}
      </div>
      <div className="card h-max">
        <h3 className="font-semibold mb-2">Summary</h3>
        <ul className="text-sm text-zinc-600 dark:text-zinc-400 space-y-1 max-h-60 overflow-auto pr-2">
          {cart.items.map(i => <li key={i._id}>{i.qty}× {i.name} — ₹{i.price * i.qty}</li>)}
        </ul>
        <p className="font-bold mt-3">Total: ₹{cart.totalPrice}</p>
        <button className="btn-primary w-full mt-3" disabled={loading}>{loading? 'Redirecting…' : 'Pay with Stripe'}</button>
      </div>
    </form>
  )
}
