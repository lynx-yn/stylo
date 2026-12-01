import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Tooltip } from '@mui/material';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart } from "react-icons/fa";

function Header() {
  const title = "Stylo is a simple fashion store where you can browse clothes for men, women and kids, save your favourites, add items to the cart and place orders."
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ background: '#1d1d1d' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Link to={'/'} className='text-light text-decoration-none'>STYLO</Link>
          </Typography>
          <Link to={'/products'} className='text-light text-decoration-none mx-3'>SHOP</Link>
          <Link to={'/orders'} className='text-light text-decoration-none mx-3'>MY ORDERS</Link>
          <Link to={'/wishlist'} className='text-light text-decoration-none mx-3'><FaHeart /></Link>
          <Link to={'/cart'} className='text-light text-decoration-none mx-3'><FaShoppingCart /></Link>
          <Tooltip title={title}><Button color="inherit">About Us</Button></Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header
