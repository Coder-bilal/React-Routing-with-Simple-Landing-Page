import React from 'react'
import './Card.css'
const Card = ({data}) => {
  const {title,imageUrl,subTitle}=data
  return (
    <div className='card-wrapper'>
      <h1>{title}</h1>
      <img src={imageUrl} alt=""  />
      <p>{subTitle}</p>
      <a href="">learn more</a>
    </div>
  )
}

export default Card