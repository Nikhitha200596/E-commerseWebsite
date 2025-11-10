import { createContext, useContext, useEffect, useState } from 'react'
import { jwtDecode } from "jwt-decode"


const API = import.meta.env.VITE_API_BASE
const AuthContext = createContext(null)
export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

  useEffect(()=>{
    const t = localStorage.getItem('token')
    const u = localStorage.getItem('user')
    if(t && u){ setToken(t); setUser(JSON.parse(u)) }
  },[])

  const login = async (email, password) => {
    const res = await fetch(`${API}/api/auth/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password }) })
    if(!res.ok) throw new Error('Login failed')
    const data = await res.json()
    setToken(data.token); setUser(data.user)
    localStorage.setItem('token', data.token); localStorage.setItem('user', JSON.stringify(data.user))
  }

  const signup = async (name, email, password) => {
    const res = await fetch(`${API}/api/auth/signup`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name, email, password }) })
    if(!res.ok) throw new Error('Signup failed')
    const data = await res.json()
    setToken(data.token); setUser(data.user)
    localStorage.setItem('token', data.token); localStorage.setItem('user', JSON.stringify(data.user))
  }

  const logout = () => { setUser(null); setToken(null); localStorage.removeItem('user'); localStorage.removeItem('token') }

  const authFetch = (url, opts={}) => {
    const headers = { ...(opts.headers||{}), 'Content-Type':'application/json' }
    if(token) headers.Authorization = `Bearer ${token}`
    return fetch(url, { ...opts, headers })
  }

  return <AuthContext.Provider value={{ user, token, login, signup, logout, authFetch }}>{children}</AuthContext.Provider>
}
export const useAuth = ()=> useContext(AuthContext)
