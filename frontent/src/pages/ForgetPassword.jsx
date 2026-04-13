import React, { useState } from 'react'
import './SignUp_Login.css'
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../../utils';
import api from '../axios/api';
import { Link } from 'react-router-dom';
import Loader from '../Compoent/Loader';

function ForgetPassword() {
    const [email,setEmail]=useState("");
    const [loading,setLoading]=useState();

    const handleChange=(e)=>{
        setEmail(e.target.value);
    }
    const handleSubmit=async (e)=>{
        if(loading) return;
        try {
            e.preventDefault();
            if(email===""){
                return handleSuccess("email is required"); 
            }
            setLoading(true);
            const res=await api.post('/auth/resetPassword',{email:email});
            handleSuccess(res.data.message); 
        } catch (error) {
            handleError(error.response.data.message);
            console.log(error.response.data);
        }
        finally{
            setLoading(false);
        }
         
    }

    return (
        <div className='container'>
                <Loader show={loading} />
                <h1>Email</h1>
                <form action="" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email">Email:</label>
                        <input
                            type='text'
                            placeholder='Enter your email'
                            name='email'
                            id='email'
                            onChange={handleChange}
                            value={email}
                        />
                    </div>
                    <div>
                        <button className='signup-btn' type='submit'>Enter</button>
                    </div>
                    <span>back to the login Page <Link to="/login">Login</Link></span>
                </form>
                <ToastContainer />
        </ div>
    )
}

export default ForgetPassword
