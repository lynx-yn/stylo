import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../Components/ProductCard'
import { getAllProductsApi } from '../service/apiService'
import categories from '../assets/categories.json'

function Home() {

  const [featured, setFeatured] = useState([])

  useEffect(() => {
    getFeatured()
  }, [])

  const getFeatured = async () => {
    const response = await getAllProductsApi()
    if (response.status === 200) {
      // show only first 4 products as featured
      setFeatured(response.data.slice(0, 4))
    }
  }

  return (
    <div>
      {}
      <div style={{ height: '100vh', background: 'url(https://wallpaperaccess.com/full/5130346.jpg)', backgroundSize: 'cover', backgroundAttachment: 'fixed' }} className='d-flex justify-content-center align-items-center'>
        <div style={{ backgroundColor: "rgba(53, 53, 53, 0.54)" }} className='text-center rounded p-5 w-50 text-light'>
          <h1>Wear Your Style. Own Your Day.</h1>
          <p>New season collections for men, women and kids</p>
          <Link to={'/products'} className='btn btn-light'>SHOP NOW</Link>
        </div>
      </div>
      {}
      <div  className='container my-5'>
        <h1 className='text-center my-5'>Shop By Category</h1>
        <div className='row text-center'>
          {
            categories.categories.map(category => (
              <div key={category} className='col-lg-3 col-md-6 mb-3'>
                <Link to={'/products'} className='text-decoration-none text-dark'>
                  <div className='shadow rounded p-5'>
                    <h4>{category}</h4>
                  </div>
                </Link>
              </div>
            ))
          }
        </div>
      </div>
      {}
      <div className='container my-5'>
        <h1 className='text-center my-5'>Featured Products</h1>
        <div className='row'>
          {
            featured?.length > 0 ?
              featured.map(product => (
                <ProductCard key={product?.id} product={product} />
              ))
              :
              <p className='text-center'>No products available</p>
          }
        </div>
      </div>
    </div>
  )
}
export default Home
