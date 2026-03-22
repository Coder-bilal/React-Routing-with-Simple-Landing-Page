import React from 'react'
import './Button.css'
// import appleicon from '/assets/images/applelogo.png'
import { ButtonImages } from '../../../utils/constant/images'
const Button = ({text, isImg, buttonType}) => {
  const {appleIcon, roundIcon} = ButtonImages;
  
  // console.log(isImg);
  // if(isImg){
  //   console.log("is button mi image ha ");
  // }else{
  //   console.log("is button mi image nhi ha");
  // }
  
  // Choose icon based on buttonType - apple or play
  const iconSrc = buttonType === 'apple' ? appleIcon : roundIcon;
  
  return (
    <div>
      {/* <button><img src={appleicon} alt="" />{text}</button> */}
      {/* <button><img src={ButtonImages.appleIcon} alt="" />{text}</button> */}
      {/* <button><img src={appleIcon} alt="" />{text}</button> */}
      {/* <button>{isImg && <img src={appleIcon} alt="" />}{text}</button> */}
      
      {/* Updated button with dynamic icon selection */}
      <button>{isImg ? <img src={iconSrc} alt="" /> : null}{text}</button>

      {/* <button>{text}</button> */}
    </div>
  )
}

export default Button