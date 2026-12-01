import React from 'react'
import { MdEmail } from "react-icons/md";
import { FaFacebook, FaInstagram, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <div style={{ backgroundColor: '#1d1d1d' }} className='container-fluid text-light p-4 mt-5'>
      <div className="row">
        <div className="col-lg-4">
          <h4 className='mb-3'>STYLO</h4>
          <p style={{ textAlign: "justify" }}>Stylo is a simple fashion store for men, women and kids. Find your style with fresh designs and comfortable fabrics at friendly prices.</p>
        </div>
        <div className="col-lg-4"></div>
        <div className="col-lg-4">
          <h4>Contact Us</h4>
          <p><MdEmail /> stylo@gmail.com</p>
          <p><FaPhoneAlt /> 9876543210</p>
          <h4>Connect With Us</h4>
          <div className='fs-5'>
            <FaInstagram />
            <FaFacebook className='mx-3' />
            <FaWhatsapp />
          </div>
        </div>
      </div>
      <h6 className='text-center mt-3'>Designed & built with ❤️ using React</h6>
    </div>
  )
}

export default Footer
