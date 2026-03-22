// import { Routes,Route } from 'react-router-dom'
// import React from 'react'
// import Home from './pages/Home'
// import About from './pages/About'
// import Servic from './pages/Servic'
// import Conta from './pages/Conta'
// import Error from './pages/Error'
// import OrderNow from './pages/OrderNow'
// import Header from './Components/Header/Header'
// import Footer from './Components/Footer/Footer'

// const App = () => {
//   return (
//     <div>
//       <Header />
//       <Routes>
//         <Route path='/' element={<Home />} />
//         <Route path='/about' element={<About />} />
//         <Route path='/services' element={<Servic />} />
//         <Route path='/contact' element={<Conta />} />
//         <Route path='/order-now' element={<OrderNow />} />
//         {/* <Route path='/signup' element="signup" /> */}
//         <Route path='*' element={<Error />} />
//       </Routes>
//       <Footer />
//     </div>
//   )
// }

// export default App

import React from 'react'
import Home from './pages/Home'


const App = () => {
  return (
    <div>
      <Home/>
    </div>
  )
}

export default App
// ✅ 1) yi Code — createBrowserRouter + RouterProvider (Modern / Recommended)

// Ye React Router v6.4+ ka modern data-router system use karta hai.
// Isme:

// ✔ AppLayout parent hai
// ✔ Children routes uske andar render hotay hain
// ✔ BrowserRouter ki jagah createBrowserRouter use hota hai
// ✔ RouterProvider se pura router chalta hai
// ✔ Nested routing proper style mein hoti hai

// Structure clean hota hai, specially jab Header/Footer sab pages pe same hon.

// Best for big projects.