import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Types from './types.jsx'
import Access from './access.jsx'
import { CartProvider } from './custom.jsx';

const router=createBrowserRouter([
    {path:'/',element:<App />},
    {path:'/type/:label',element:<Types/>},
    {path:'/cart',element:<Access />},
  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>
    
    
  
)
