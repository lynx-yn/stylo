import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div style={{ height: '70vh' }} className='d-flex justify-content-center align-items-center flex-column'>
      <h1 style={{ fontSize: '100px' }}>404</h1>
      <h3 className='my-4'>WE ARE SORRY, LOOKS LIKE YOU'RE LOST</h3>
      <Link to={'/'} className='btn btn-dark'>BACK TO HOME</Link>
    </div>
  )
}

export default Pnf
