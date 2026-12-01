import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { TextField } from '@mui/material';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { deleteCartApi, getCartApi, placeOrderApi } from '../service/apiService';

const steps = ['Delivery Address', 'Payment', 'Review & Place Order'];

function Checkout() {
  const navigate = useNavigate()
  const [activeStep, setActiveStep] = useState(0)
  const [cartItems, setCartItems] = useState([])
  const [details, setDetails] = useState({
    fullname: "", phone: "", address: "", city: "", pincode: "", payment: ""
  })
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  useEffect(() => {
    getCartItems()
  }, [])

  const getCartItems = async () => {
    const response = await getCartApi()
    if (response.status === 200) {
      setCartItems(response.data)
    }}

  const handleNext = () => {
    const { fullname, phone, address, city, pincode, payment } = details
    if (activeStep == 0 && !(fullname && phone && address && city && pincode)) {
      toast.warning("Please fill the address completely!!!")
    } else if (activeStep == 1 && !payment) {
      toast.warning("Please select a payment method")
    } else {
      setActiveStep(activeStep + 1)
    }
  }

  const handleBack = () => {
    setActiveStep(activeStep - 1)
  }

  const handlePlaceOrder = async () => {
    if (cartItems.length == 0) {
      toast.warning("Your cart is empty")
      return
    }
    const today = new Date()
    const timeStamp = `${today.toLocaleDateString()},${today.toLocaleTimeString()}`
    const orderDetails = { ...details, items: cartItems, total: totalPrice, timeStamp }

    const response = await placeOrderApi(orderDetails)
    if (response.status === 201) {
      // clear the cart after order placed
      for (const item of cartItems) {
        await deleteCartApi(item.id)
      }
      toast.success("Order placed successfully")
      navigate('/orders')
    }
  }
  const renderFormCount = (stepCount) => {
    switch (stepCount) {
      case 0: return (
        <div>
          <h3>Delivery Address</h3>
          <div className='row p-3'>
            <TextField value={details.fullname} onChange={e => setDetails({ ...details, fullname: e.target.value })} id="standard-basic-fullname" label="Full name" variant="standard" />
            <TextField value={details.phone} onChange={e => setDetails({ ...details, phone: e.target.value })} id="standard-basic-phone" label="Phone" variant="standard" />
            <TextField value={details.address} onChange={e => setDetails({ ...details, address: e.target.value })} id="standard-basic-address" label="Address" variant="standard" />
            <TextField value={details.city} onChange={e => setDetails({ ...details, city: e.target.value })} id="standard-basic-city" label="City" variant="standard" />
            <TextField value={details.pincode} onChange={e => setDetails({ ...details, pincode: e.target.value })} id="standard-basic-pincode" label="Pincode" variant="standard" />
          </div>
        </div>
      )
      case 1: return (
        <div>
          <h3>Payment Method</h3>
          <div className='row p-3'>
            <FormControl variant='standard'>
              <InputLabel id="payment-label">Choose Payment</InputLabel>
              <Select labelId="payment-label" value={details.payment} onChange={e => setDetails({ ...details, payment: e.target.value })}>
                <MenuItem value="Cash on Delivery">Cash on Delivery</MenuItem>
                <MenuItem value="UPI">UPI</MenuItem>
                <MenuItem value="Card">Card</MenuItem>
              </Select>
            </FormControl>
          </div>
        </div>
      )
      case 2: return (
        <div>
          <h3>Review Your Order</h3>
          <p className='mb-1'><b>{details.fullname}</b> - {details.phone}</p>
          <p>{details.address}, {details.city} - {details.pincode}</p>
          <p>Payment : <b>{details.payment}</b></p>
          <hr />
          {
            cartItems.map(item => (
              <p key={item?.id} className='mb-1'>{item?.name} ({item?.size}) x {item?.quantity} = ₹{item?.price * item?.quantity}</p>
            ))
          }
          <hr />
          <h4>Total : ₹{totalPrice}</h4>
        </div>
      )
      default: return null
    }
  }

  return (
    <div className='container my-5'>
      <div className='row'>
        <div className="col-lg-3"></div>
        <div className="col-lg-6">
          <Box sx={{ width: '100%' }}>
            <Stepper activeStep={activeStep}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            <Box>
              {renderFormCount(activeStep)}
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button color="inherit" disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {
                activeStep === steps.length - 1
                  ?
                  <Button onClick={handlePlaceOrder}>Place Order</Button>
                  :
                  <Button onClick={handleNext}>Next</Button>
              }
            </Box>
          </Box>
        </div>
        <div className="col-lg-3"></div>
      </div>
    </div>
  )
}

export default Checkout
