import React, { useEffect, useState } from 'react'
import { FaBackward, FaForward, FaSearch } from "react-icons/fa";
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import ProductCard from '../Components/ProductCard';
import { getAllProductsApi } from '../service/apiService';
import categories from '../assets/categories.json'

function Products() {

  const [allProducts, setAllProducts] = useState([])
  const [dummyAllProducts, setDummyAllProducts] = useState([])
  const [searchKey, setSearchKey] = useState("")
  const [category, setCategory] = useState("")

  // pagination
  const [currentPage, setCurrentPage] = useState(1)
  const rowPerPage = 8
  const lastIndexofCurrentPage = currentPage * rowPerPage
  const firstIndexOfCurrentPage = lastIndexofCurrentPage - rowPerPage
  const currentProducts = allProducts.slice(firstIndexOfCurrentPage, lastIndexofCurrentPage)
  const totalPages = Math.ceil(allProducts.length / rowPerPage)

  useEffect(() => {
    getAllProducts()
  }, [])

  // filter 
  useEffect(() => {
    setAllProducts(
      dummyAllProducts.filter(item =>
        item.name.toLowerCase().includes(searchKey.toLowerCase()) &&
        (category == "" || item.category == category)
      )
    )
    setCurrentPage(1)
  }, [searchKey, category, dummyAllProducts])

  const getAllProducts = async () => {
    const response = await getAllProductsApi()
    if (response.status === 200) {
      setAllProducts(response.data)
      setDummyAllProducts(response.data)
    }
  }

  return (
    <div className='container my-5'>
      <h1 className='text-center'>All Products</h1>
      {/* search and filter */}
      <div className='d-flex justify-content-center align-items-center my-4'>
        <input onChange={(e) => setSearchKey(e.target.value)} type="text" placeholder='Search products by name' className='form-control w-50' />
        <FaSearch style={{ marginLeft: "20px", marginRight: "30px" }} />
        <FormControl variant='standard' sx={{ minWidth: 150 }}>
          <InputLabel id="category-label">Category</InputLabel>
          <Select labelId="category-label" value={category} onChange={e => setCategory(e.target.value)}>
            <MenuItem value="">All</MenuItem>
            {
              categories.categories.map(item => (
                <MenuItem key={item} value={item}>{item}</MenuItem>
              ))
            }
          </Select>
        </FormControl>
      </div>
      {}
      <div className='row mt-5'>
        {
          currentProducts?.length > 0 ?
            currentProducts.map(product => (
              <ProductCard key={product?.id} product={product} />
            ))
            :
            <p className='text-center'>NO PRODUCTS FOUND</p>
        }
      </div>
      {/* pagination */}
      <div className='d-flex justify-content-center align-items-center'>
        <button className='btn' onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage == 1}>
          <FaBackward />
        </button>
        {currentPage} of {totalPages}
        <button className='btn' onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage == totalPages || totalPages == 0}>
          <FaForward />
        </button>
      </div>
    </div>
  )
}
export default Products
