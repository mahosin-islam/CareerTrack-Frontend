
import { createRoot } from 'react-dom/client'
import './index.css'

import { RouterProvider } from 'react-router'
import { appRouter } from './routes/app-routes.tsx'
import { AuthProvider } from './context/auth-context.tsx'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
   <RouterProvider router={appRouter} />
   </AuthProvider>
  </QueryClientProvider>,
)
