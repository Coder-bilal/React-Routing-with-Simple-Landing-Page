import React from 'react'
import Button from '../Common/Button/Button'
import './Contact.css'
import { contactData, contactlist } from '../../utils/constant/contact'

const Contact = () => {
    const { title, subTitle } = contactData;

    return (
        <div className='contact-wrapper'>
            <div>
                <h1>{title}</h1>
                <p>{subTitle}</p>
            </div>
            <div>
                <ul>
                    {contactlist.map((item, index) => {
                        return (
                            <li key={index}>{item.spanText}
                            <a href="">{item.text}</a> </li>
                                  )
                    })}
                </ul>

            </div>
            <div>
                <Button text="contact us" />
            </div>
        </div>
    )
}

export default Contact
