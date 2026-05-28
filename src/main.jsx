import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import HomePage from './pages/homepage.jsx'
import DashboardPage from './pages/dashboardPage.jsx'
import { IdeaProvider } from './context/ideacontext.jsx'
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
    ],
  },
])

ReactDOM.createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <IdeaProvider>
      <RouterProvider router={router} />
    </IdeaProvider>
  </React.StrictMode>
)
