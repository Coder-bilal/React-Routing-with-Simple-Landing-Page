import React from 'react'
import { BannerText1, BannerText2, BannerText3, BannerText4 } from '../utils/constant/banner.Text'
import Services from '../Components/Services/Services'
import Contact from '../Components/Contact/Contact'
import Baner from '../Components/Banner/Baner'

const About = () => {
  return (
    <div>
     
      <Baner data={BannerText2} isRotate/>{/*yi about us ha*/}
      <Baner data={BannerText3}/>
      <Services/>
      <Baner data={BannerText4} isRotate/>
      <Contact/>
    </div>
  )
}

export default About
