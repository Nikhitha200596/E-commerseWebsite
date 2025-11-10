import { useState } from 'react'
import { useAuth } from '../state/auth.jsx'
import { useNavigate, Link } from 'react-router-dom'

export default function Signup(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { signup } = useAuth()
  const navigate = useNavigate()

  async function onSubmit(e){
    e.preventDefault()
    try{
      await signup(name, email, password)
      navigate('/account')
    }catch{ alert('Signup error') }
  }

  return (
    <form onSubmit={onSubmit} className="card max-w-md mx-auto space-y-3">
      <h1 className="text-xl font-bold">Create account</h1>
      <input required placeholder="Name" className="input" value={name} onChange={e=>setName(e.target.value)} />
      <input required type="email" placeholder="Email" className="input" value={email} onChange={e=>setEmail(e.target.value)} />
      <input required type="password" placeholder="Password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn-primary w-full">Sign up</button>
      <p className="text-sm text-center">Already have an account? <Link to="/login" className="underline">Login</Link></p>
    </form>
  )
}
