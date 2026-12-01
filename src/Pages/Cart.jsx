import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaTrash } from "react-icons/fa";
import { deleteCartApi, getCartApi, updateCartApi } from '../service/apiService';

function Cart() {

  const [cartItems, setCartItems] = useState([])
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  useEffect(() => {
    getCartItems()
  }, [])

  const getCartItems = async () => {
    const response = await getCartApi()
    if (response.status === 200) {
      setCartItems(response.data)
    } }

  const changeQuantity = async (item, value) => {
    const newQuantity = item.quantity + value
    if (newQuantity < 1) return
    const response = await updateCartApi(item.id, { ...item, quantity: newQuantity })
    if (response.status === 200) {
      getCartItems()
    }
  }

  const removeItem = async (id) => {
    if (confirm("Are you sure, do you want to remove this item?")) {
      const response = await deleteCartApi(id)
      if (response.status === 200) {
        getCartItems()
      }
    }
  }

  return (
    <div className='container my-5'>
      <h1 className='text-center mb-5'>My Cart</h1>
      {
        cartItems?.length > 0 ?
          <div className='row'>
            <div className="col-lg-8">
              {
                cartItems.map(item => (
                  <div key={item?.id} className='d-flex align-items-center shadow rounded p-3 mb-3'>
                    <img style={{ width: '100px', height: '120px', objectFit: 'cover' }} className='rounded' src={item?.image} alt={item?.name} />
                    <div className='ms-4 flex-grow-1'>
                      <h5>{item?.name}</h5>
                      <p className='mb-1'>Size : {item?.size}</p>
                      <p className='mb-1'>₹{item?.price}</p>
                    </div>
                    <div className='d-flex align-items-center'>
                      <button onClick={() => changeQuantity(item, -1)} className='btn btn-outline-dark btn-sm'>-</button>
                      <span className='mx-3'>{item?.quantity}</span>
                      <button onClick={() => changeQuantity(item, 1)} className='btn btn-outline-dark btn-sm'>+</button>
                    </div>
                    <button onClick={() => removeItem(item?.id)} className='btn btn-danger ms-4'><FaTrash /></button>
                  </div>
                ))
              }
            </div>
            <div className="col-lg-4">
              <div className='shadow rounded p-4'>
                <h4>Order Summary</h4>
                <hr />
                <p>Total items : <b>{cartItems.length}</b></p>
                <h4>Total : ₹{totalPrice}</h4>
                <Link to={'/checkout'} className='btn btn-dark w-100 mt-3'>Proceed to Checkout</Link>
              </div>
            </div>
          </div>
          :
          <div className='text-center'>
            <h5>Your cart is empty</h5>
            <Link to={'/products'} className='btn btn-dark mt-3'>Continue Shopping</Link>
          </div>
      }
    </div>
  )}

export default Cart
