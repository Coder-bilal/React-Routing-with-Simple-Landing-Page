import React from 'react'
import "./Footer.css"
import { footerData } from '../../utils/constant/footer'

const Footer = () => {
  return (
    <div className="footer-wrapper">
      {footerData.map((section, index) => {
        const sectionData = section[0];
        return (
          <div key={index} className="footer-column">
            <h3 className="footer-header">{sectionData.header}</h3>
            <ul>
              {sectionData.items1 && <li><a href="#">{sectionData.items1}</a></li>}
              {sectionData.items2 && <li><a href="#">{sectionData.items2}</a></li>}
              {sectionData.items3 && <li><a href="#">{sectionData.items3}</a></li>}
              {sectionData.items4 && <li><a href="#">{sectionData.items4}</a></li>}
            </ul>
          </div>
        );
      })}
    </div>
  )
}

export default Footer
