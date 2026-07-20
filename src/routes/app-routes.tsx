import { createBrowserRouter } from 'react-router-dom';

import MainLayout from '../components/layout/MainLayout';
import DashboardPage from '../pages/DashboardPage';
import LandingPage from '../pages/LandingPage';
import RegisterPage from '../pages/RegisterPage';
import LoginPage from '../pages/LoginPage';
import ApplicationsPage from '../pages/ApplicationsPage';
import NotFoundPage from '../pages/NotFoundPage';

export const appRouter = createBrowserRouter([

  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index:true,
        element:<LandingPage/>
      },
      {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
      {
        path: '/dashboard',
        element: <DashboardPage />,
      },
      {
        path: '/applications',
        element: <ApplicationsPage />,
      },
     
    ],
  
},
  {
    path: '*',
    element: <NotFoundPage />
  },


]);