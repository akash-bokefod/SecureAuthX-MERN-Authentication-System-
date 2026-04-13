import React, { useEffect, useState } from 'react'
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../../utils';
import { useNavigate } from 'react-router-dom';
import api from '../axios/api';

function Home() {
  const [products,setProducts]=useState([]);

  const navigate=useNavigate();

  const handleClick=()=>{
      handleSuccess("user is logout...!");
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      setTimeout(() => {
        navigate('/login');
      }, 1000);
  }

 useEffect(() => {
  async function fetchData() {
    try {
      const res = await api.get('/products');
      setProducts(res.data.data);
    } catch (error) {
      console.log(error);
      if(error.response?.data.error === "invalide Token or Reset link expaiery"){
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        navigate('/login');
      }
      else{
        handleError(error.response?.data.error)
      }
    }
  }

  fetchData();
}, []);
  
  return (
    <div>
        <h2>Welcome {localStorage.getItem('username')}</h2>
        <button className='signup-btn' onClick={handleClick}>Logout</button>
        <ul>
          {products.map((product,index)=>{
            return <li key={index}>name={product.name},price={product.price}</li>
          })}
        </ul>


        <ToastContainer />
    </div>
  )
}

export default Home
