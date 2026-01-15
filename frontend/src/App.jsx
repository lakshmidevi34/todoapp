import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RootLayout from './components/RootLayout.jsx'
import Login from './components/Login.jsx'
import Register from './components/Register.jsx'
import UserProfile from './components/UserProfile.jsx'

export default function App() {

  const browserRouterObj = createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          index: true,          
          element: <Login />
        },
        {
          path: 'login',       
          element: <Login />
        },
        {
          path: 'register',     
          element: <Register />
        },
        {
          path: 'profile',      
          element: <UserProfile />
        },
      ],
    },
  ])

  return <RouterProvider router={browserRouterObj} />
}
