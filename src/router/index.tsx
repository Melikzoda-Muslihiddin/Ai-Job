import { createBrowserRouter } from 'react-router';
import AuthLayout from '../components/layout/AuthLayout.tsx';
import MainLayout from '../components/layout/MainLayout.tsx';
import AuthGuard from '../components/auth/AuthGuard.tsx';

import LoginPage from '../pages/auth/LoginPage.tsx';
import RegisterPage from '../pages/auth/RegisterPage.tsx';
import FeedPage from '../pages/FeedPage.tsx';
import JobsPage from '../pages/JobsPage.tsx';
import ProfilePage from '../pages/ProfilePage.tsx';
import NetworkPage from '../pages/NetworkPage.tsx';
import MessagesPage from '../pages/MessagesPage.tsx';
import NotificationsPage from '../pages/NotificationsPage.tsx';
import AiPage from '../pages/AiPage.tsx';

export const router = createBrowserRouter([
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
    ],
  },
  {
    path: '/',
    element: <AuthGuard />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <FeedPage /> },
          { path: 'jobs', element: <JobsPage /> },
          { path: 'profile/:id', element: <ProfilePage /> },
          { path: 'network', element: <NetworkPage /> },
          { path: 'messages', element: <MessagesPage /> },
          { path: 'notifications', element: <NotificationsPage /> },
          { path: 'ai', element: <AiPage /> },
        ],
      },
    ],
  },
]);
