import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)
export function ThemeProvider({ children }){
  const [dark, setDark] = useState(true)
  useEffect(()=>{
    const saved = localStorage.getItem('theme-dark')
    if(saved !== null) setDark(saved === 'true')
  },[])
  useEffect(()=>{
    localStorage.setItem('theme-dark', dark ? 'true' : 'false')
    document.documentElement.classList.toggle('dark', dark)
  },[dark])
  return <ThemeContext.Provider value={{ dark, setDark }}>{children}</ThemeContext.Provider>
}
export const useTheme = () => useContext(ThemeContext)
