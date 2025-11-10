import { useState } from 'react'
import { useAuth } from '../state/auth.jsx'
import { useLocation, useNavigate, Link } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()
  const loc = useLocation()

  async function onSubmit(e){
    e.preventDefault()
    try{
      await login(email, password)
      navigate(loc.state?.from?.pathname || '/')
    }catch{ alert('Invalid email or password') }
  }

  return (
    <form onSubmit={onSubmit} className="card max-w-md mx-auto space-y-3">
      <h1 className="text-xl font-bold">Login</h1>
      <input required type="email" placeholder="Email" className="input" value={email} onChange={e=>setEmail(e.target.value)} />
      <input required type="password" placeholder="Password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn-primary w-full">Login</button>
      <p className="text-sm text-center">No account? <Link to="/signup" className="underline">Sign up</Link></p>
    </form>
  )
}
