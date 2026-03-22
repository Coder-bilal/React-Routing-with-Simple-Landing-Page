// Services.jsx
import React from 'react'
import Card from '../Card/Card'
import { servicesData } from '../../utils/constant/services'
import './Services.css'

const Services = () => {
  return (
    <div className='services-wrapper'>
      <h1>Some Services We Offer</h1>
      <div className='card-box'>
        {servicesData.map((item, index) => (
          <Card key={index} data={item} />
        ))}
      </div>
    </div>
  )
}

export default Services
