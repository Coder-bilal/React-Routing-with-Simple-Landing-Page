import React from 'react'
import Header from '../Components/Header/Header'
import Baner from '../Components/Banner/Baner'
import { BannerText1, BannerText2, BannerText3, BannerText4 } from '../utils/constant/banner.Text'
import Services from '../Components/Services/Services'
import Contact from '../Components/Contact/Contact'
import Footer from '../Components/Footer/Footer'
const Home = () => {
  return (
    <div>
      {/* <Header/> */}
      <Baner data={BannerText1}/>
      <Baner data={BannerText2} isRotate/>
      <Baner data={BannerText3}/>
      <Services/>
      <Baner data={BannerText4} isRotate/>
      <Contact/>
      {/* <Footer/> */}
    </div>
  )
}

export default Home
