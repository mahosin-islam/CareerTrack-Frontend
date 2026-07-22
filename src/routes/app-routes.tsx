import { createBrowserRouter } from 'react-router-dom';

// Layouts
import MainLayout from '../components/layout/MainLayout';

// Pages
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';

import { NotFoundPage } from '../pages/NotFoundPage';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import DashboardPage from '../pages/DashboardPage';

import { AddApplicationPage } from '../pages/AddApplicationPage';
import { ApplicationsPage } from '../pages/ApplicationsPage';
import { ProtectedRoute } from './protected-route';

export const appRouter = createBrowserRouter([
  // 🟢 1. Public Routes (সহজ Navbar লেআউট - Landing, Login, Register)
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },
    ],
  },

  
  {
    path: '/dashboard',
    element: (
     
        <DashboardLayout />
      
    ),
    children: [
      {
        index: true, // URL: /dashboard (Overview/Stats দেখাবে)
        element:
      
            <DashboardPage />,
       
      
      },
      {
        path: 'applications', // URL: /dashboard/applications (Applications Table দেখাবে)
        element: <ApplicationsPage />,
      },
      { path: 'add-application', 
        
        element: <AddApplicationPage /> }
    ],
  },

  // 🔴 3. 404 Page
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);