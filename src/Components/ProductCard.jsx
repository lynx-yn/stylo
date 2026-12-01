import React from 'react'
import { Link } from 'react-router-dom'

//Products
function ProductCard({ product }) {
  return (
    <div className='col-lg-3 col-md-4 col-sm-6 mb-4'>
      <div className='shadow rounded h-100 p-2'>
        <Link to={`/products/${product?.id}`}>
          <img style={{ height: '300px', objectFit: 'cover' }} className='w-100 rounded' src={product?.image} alt={product?.name} />
        </Link>
        <div className='p-2'>
          <small className='text-secondary'>{product?.category}</small>
          <h6>{product?.name}</h6>
          <h5>₹{product?.price}</h5>
          <Link to={`/products/${product?.id}`} className='btn btn-dark btn-sm w-100'>View Details</Link>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
