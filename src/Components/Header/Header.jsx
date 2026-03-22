import React from 'react'
import Button from '../Common/Button/Button'
import './Header.css'
import {  NavLink } from 'react-router-dom'
const Header = () => {
  return (
    <div className='header-wrapper'>
      <div className='logo'>
        <h1>Foodies</h1>
      </div>
      <div className="navbar">
        <ul>{/*NAVLINK: component to component link*/}{/*LINK:pages to pages link*/}
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/services">Services</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </div>
      <div className="btn_wrapper">
       <NavLink to="/order-now"><Button text="Order now!" /></NavLink>
       {/* <NavLink to="/signup"><Button text="signup!" /></NavLink> */}

      </div>
    </div>
  )
}

export default Header
