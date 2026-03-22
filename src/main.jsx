// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import {BrowserRouter} from 'react-router-dom'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </StrictMode>,
// )

import React from 'react'
import './index.css'
import App from './App.jsx'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Routes, Route, NavLink, RouterProvider } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About'
import Servic from './pages/Servic'
import Conta from './pages/Conta'
import Error from './pages/Error'
import OrderNow from './pages/OrderNow'
import AppLayout from './Components/AppLayout/AppLayout.jsx'
// import Header from './Components/Header/Header'
// import Footer from './Components/Footer/Footer'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppLayout />,
      children: [
        {
          path: '/',
          element: <Home />,
        },
        {
          path: '/about',
          element: <About />,
        },
        {
          path: '/contact',
          element: <Conta />,
        },
        {
          path: '/services',
          element: <Servic />,
        },
        {
          path: '/order-now',
          element: <OrderNow />,
        },
       
      ],
    },
     {
          path: '*',
          element: <Error />, 
        }
  ]
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
