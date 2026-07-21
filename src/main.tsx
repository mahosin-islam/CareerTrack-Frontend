import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { RouterProvider } from 'react-router'
import { appRouter } from './routes/app-routes.tsx'
import { AuthProvider } from './context/auth-context.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
   <RouterProvider router={appRouter} />
   </AuthProvider>
  </StrictMode>,
)
