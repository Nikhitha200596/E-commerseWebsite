import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { CartProvider } from './state/cart.jsx'
import { AuthProvider } from './state/auth.jsx'
import { ThemeProvider } from './state/theme.jsx'
import { Toaster } from "react-hot-toast";

<Toaster position="bottom-right" reverseOrder={false} />


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
)
