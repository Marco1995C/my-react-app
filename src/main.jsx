import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import HomePage from './pages/homepage.jsx'
import DashboardPage from './pages/dashboardPage.jsx'
import LoginPage from './pages/loginPage.jsx'
import { IdeaProvider } from './context/ideacontext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import './style.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '',
        element: <HomePage />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <AuthProvider>
      <IdeaProvider>
        <RouterProvider router={router} />
      </IdeaProvider>
    </AuthProvider>
  </React.StrictMode>
)
