import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaTrash, FaShoppingCart } from "react-icons/fa";
import { toast } from 'react-toastify';
import { addToCartApi, deleteWishlistApi, getCartApi, getWishlistApi, updateCartApi } from '../service/apiService';

function Wishlist() {
  const [wishlist, setWishlist] = useState([])
  useEffect(() => {
    getWishlist()
  }, [])
  const getWishlist = async () => {
    const response = await getWishlistApi()
    if (response.status === 200) {
      setWishlist(response.data)
    }
  }
  const removeItem = async (id) => {
    const response = await deleteWishlistApi(id)
    if (response.status === 200) {
      getWishlist()
    }
  }
  const moveToCart = async (item) => {
    const size = item.sizes[0]
    const cartResponse = await getCartApi()
    const existing = cartResponse.data.find(cartItem => cartItem.productId == item.productId && cartItem.size == size)
    if (existing) {
      await updateCartApi(existing.id, { ...existing, quantity: existing.quantity + 1 })
    } else {
      const { productId, name, price, image, category } = item
      await addToCartApi({ productId, name, price, image, category, size, quantity: 1 })
    }
    await deleteWishlistApi(item.id)
    toast.success(`Moved to cart with size ${size}`)
    getWishlist()
  }
  return (
    <div className='container my-5'>
      <h1 className='text-center mb-5'>My Wishlist</h1>
      <div className='row'>
        {
          wishlist?.length > 0 ?
            wishlist.map(item => (
              <div key={item?.id} className='col-lg-3 col-md-4 col-sm-6 mb-4'>
                <div className='shadow rounded p-2 h-100'>
                  <Link to={`/products/${item?.productId}`}>
                    <img style={{ height: '280px', objectFit: 'cover' }} className='w-100 rounded' src={item?.image} alt={item?.name} />
                  </Link>
                  <div className='p-2'>
                    <h6>{item?.name}</h6>
                    <h5>₹{item?.price}</h5>
                    <div className='d-flex justify-content-between'>
                      <button onClick={() => moveToCart(item)} className='btn btn-dark btn-sm'><FaShoppingCart /> Move to cart</button>
                      <button onClick={() => removeItem(item?.id)} className='btn btn-danger btn-sm'><FaTrash /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))
            :
            <div className='text-center'>
              <h5>Your wishlist is empty</h5>
              <Link to={'/products'} className='btn btn-dark mt-3'>Browse Products</Link>
            </div>
        }
      </div>
    </div>
  )
}
export default Wishlist
