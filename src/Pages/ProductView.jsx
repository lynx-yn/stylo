import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaBackward, FaHeart, FaShoppingCart } from "react-icons/fa";
import { toast } from 'react-toastify';
import { addToCartApi, addToWishlistApi, getCartApi, getProductApi, getWishlistApi, updateCartApi } from '../service/apiService';

function ProductView() {
  const [product, setProduct] = useState()
  const [size, setSize] = useState("")
  const { id } = useParams()

  useEffect(() => {
    getProductDetails()
  }, [])
  const getProductDetails = async () => {
    const response = await getProductApi(id)
    if (response.status === 200) {
      setProduct(response.data)
    }
  }

  const handleAddToCart = async () => {
    if (!size) {
      toast.warning("Please select a size")
      return
    }
    const cartResponse = await getCartApi()
    const existing = cartResponse.data.find(item => item.productId == product.id && item.size == size)
    if (existing) {
      // increase quantity
      const response = await updateCartApi(existing.id, { ...existing, quantity: existing.quantity + 1 })
      if (response.status === 200) {
        toast.success("Quantity updated in cart")
      }
    } else {
      const { name, price, image, category } = product
      const response = await addToCartApi({ productId: product.id, name, price, image, category, size, quantity: 1 })
      if (response.status === 201) {
        toast.success("Added to cart")
      }
    }
  }

  const handleAddToWishlist = async () => {
    const wishResponse = await getWishlistApi()
    const existing = wishResponse.data.find(item => item.productId == product.id)
    if (existing) {
      toast.info("Already in your wishlist")
    } else {
      const { name, price, image, category, sizes } = product
      const response = await addToWishlistApi({ productId: product.id, name, price, image, category, sizes })
      if (response.status === 201) {
        toast.success("Added to wishlist")
      } }
  }
  return (
    <div className='container my-5'>
      <Link to={'/products'} className='btn'><FaBackward /> Back to products</Link>
      <div className='row mt-4'>
        <div className="col-lg-5">
          <img className='w-100 rounded shadow' src={product?.image} alt={product?.name} />
        </div>
        <div className="col-lg-1"></div>
        <div className="col-lg-6">
          <small className='text-secondary'>{product?.category}</small>
          <h2>{product?.name}</h2>
          <h3 className='my-3'>₹{product?.price}</h3>
          <p style={{ textAlign: "justify" }}>{product?.description}</p>
          <h5 className='mt-4'>Select Size</h5>
          <div className='my-3'>
            {
              product?.sizes?.map(item => (
                <button key={item} onClick={() => setSize(item)} className={size == item ? 'btn btn-dark me-2' : 'btn btn-outline-dark me-2'}>{item}</button>
              ))
            }
          </div>
          <div className='mt-4'>
            <button onClick={handleAddToCart} className='btn btn-dark me-3'><FaShoppingCart /> Add to Cart</button>
            <button onClick={handleAddToWishlist} className='btn btn-outline-danger'><FaHeart /> Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  )
}
export default ProductView
