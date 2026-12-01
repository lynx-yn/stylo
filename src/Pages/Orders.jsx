import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { getAllOrdersApi } from '../service/apiService';

ChartJS.register(ArcElement, Tooltip, Legend)

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  maxHeight: '80vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Orders() {

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [orders, setOrders] = useState([])
  const [label, setLabel] = useState([])
  const [value, setValue] = useState([])
  const colorPallete = ['#f7d897', '#a8e3e8', '#032c60', '#8c5747']
  const backgroundColor = label.map((item, index) => colorPallete[index % colorPallete.length])

  const data = {
    labels: label,
    datasets: [
      {
        label: 'Items Ordered',
        data: value,
        backgroundColor
      }
    ]
  }

  useEffect(() => {
    getAllOrders()
  }, [])

  const getAllOrders = async () => {
    const result = await getAllOrdersApi()
    setOrders(result.data)

    // count ordered items category wise for the pie chart
    const output = {}
    result.data.forEach(order => {
      order.items.forEach(item => {
        const currentCategory = item.category
        if (currentCategory in output) {
          output[currentCategory] += item.quantity
        } else {
          output[currentCategory] = item.quantity
        }
      })
    })
    setLabel(Object.keys(output))
    setValue(Object.values(output))
  }

  return (
    <div className='container my-5'>
      <div className='d-flex justify-content-between align-items-center'>
        <h3>My Orders</h3>
        <Button className='btn text-light' style={{ backgroundColor: "#1d1d1d" }} onClick={handleOpen}>View in chart</Button>
      </div>
      <p className='mt-3 fs-4 fw-semibold text-primary'>Total orders placed : <span className='fw-bolder text-danger'>{orders.length}</span></p>
      <div className='row my-4'>
        {
          orders?.length > 0 ?
            orders.map(order => (
              <div key={order?.id} className='col-lg-6 mb-4'>
                <div className='rounded shadow p-3 h-100'>
                  <h6>Order #{order?.id} - {order?.timeStamp}</h6>
                  <p className='mb-1'>Deliver to : {order?.fullname}, {order?.city}</p>
                  <p>Payment : {order?.payment}</p>
                  <hr />
                  {
                    order?.items?.map(item => (
                      <div key={item?.id} className='d-flex align-items-center mb-2'>
                        <img style={{ width: '50px', height: '60px', objectFit: 'cover' }} className='rounded' src={item?.image} alt={item?.name} />
                        <span className='ms-3'>{item?.name} ({item?.size}) x {item?.quantity}</span>
                      </div>
                    ))
                  }
                  <hr />
                  <h5>Total : ₹{order?.total}</h5>
                </div>
              </div>
            ))
            :
            <div>No orders placed yet</div>
        }
      </div>
      {/* Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography variant="h6" component="h2" sx={{ backgroundColor: "#1d1d1d", width: "100%", height: "50px", color: "white" }}>
            Items Ordered by Category
          </Typography>
          <div className='text-center'>
            <Pie data={data} />
          </div>
          <Typography sx={{ mt: 2 }}>
            This chart shows how many pieces from each category were ordered from our store.
          </Typography>
        </Box>
      </Modal>
    </div>
  )
}

export default Orders
