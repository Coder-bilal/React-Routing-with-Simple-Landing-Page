import React from 'react'
// import { BannerImages } from '../../utils/constant/images'
import Button from '../Common/Button/Button';
import './Banner.css'

const Baner = ({data,isRotate}) => {
    // const {bannerimage}=BannerImages;
  const {title, subtitle, buttonText, buttonText2, imageUrl} = data
  
  return (
    <div className={`banner-wrapper ${isRotate&& "rotateImg"}`}>
      <div className="text-wrapper">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        
        {/* Button group for app store buttons */}
        <div className="button-group">
          {buttonText && <Button text={buttonText} isImg buttonType="apple"/>}
          {buttonText2 && <Button text={buttonText2} isImg buttonType="play"/>}
        </div>
      </div>
      
      <div className="img-wrapper">
        {/* <img src={bannerimage} alt="" /> */}
        <img src={imageUrl} alt="" /> 
      </div>
    </div>
  )
}

export default Baner
