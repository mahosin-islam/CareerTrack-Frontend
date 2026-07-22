import { createBrowserRouter } from 'react-router-dom';

import MainLayout from '../components/layout/MainLayout';
import { DashboardLayout } from '../components/layout/DashboardLayout';

import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import DashboardPage from '../pages/DashboardPage';
import { AddApplicationPage } from '../pages/AddApplicationPage';
import { ApplicationsPage } from '../pages/ApplicationsPage';
import { ProtectedRoute } from './protected-route';



export const appRouter = createBrowserRouter([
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
  element: <ProtectedRoute />, 
  children: [
    {
      path: '/dashboard',
      element: <DashboardLayout />,
      children: [
        {
          index: true,
          element: <DashboardPage />,
        },
        {
          path: 'applications',
          element: <ApplicationsPage />,
        },
        {
          path: 'add-application',
          element: <AddApplicationPage />,
        },
      ],
    },
  ],
},
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);