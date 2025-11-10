const API = import.meta.env.VITE_API_BASE

export const getProducts = async (params={}) => {
  const q = new URLSearchParams(params)
  const res = await fetch(`${API}/api/products?${q}`)
  if(!res.ok) throw new Error('Failed products')
  return res.json()
}

export const getProduct = async (id) => {
  const res = await fetch(`${API}/api/products/${id}`)
  if(!res.ok) throw new Error('Not found')
  return res.json()
}
