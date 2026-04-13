import React, { useState } from 'react'
import './SignUp_Login.css'
import { Link,useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { handleError, handleSuccess } from '../../utils'
import api from '../axios/api'
// import axios from 'axios'

function SignUp() {
    const [signUpInfo,setsignUpInfo]=useState({
        username:"",
        email:"",
        password:""
    })
    const navigate=useNavigate();
    const handleChange=(e)=>{
        const {name,value}=e.target;
        const copySignUpInfo={...signUpInfo};
        copySignUpInfo[name]=value;
        setsignUpInfo(copySignUpInfo);
    }  

    const handleSubmit=async (e)=>{
        try{
            e.preventDefault()
            const {username,email,password}=signUpInfo;
            if(!username || !email ||!password){
                return handleError("username,email,password must be required");
            }
            const responce=await api.post("/auth/signup",signUpInfo);
            console.log(responce);
            
            handleSuccess(responce.data.message);
            setTimeout(() => {
                navigate('/login');
            },1000);
        }
        catch(error){
            const res=error.response.data;
            handleError(res.message);
            console.log(res);
        }
    }
    return (
        <div className='container'>
            <h1>SignUp From</h1>
            <form action="" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        placeholder='Enter your name'
                        name='username'
                        id='username'
                        onChange={handleChange}
                        value={signUpInfo.username}
                    
                    />
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type='text'
                        placeholder='Enter your email'
                        name='email'
                        id='email'
                        onChange={handleChange}
                        value={signUpInfo.email}
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        placeholder='Enter your password'
                        name='password'
                        id='password'
                        onChange={handleChange}
                        value={signUpInfo.password}
                    />
                </div>
                <div>
                    <button className='signup-btn' type='submit'>SignUp</button>
                </div>
            </form>
            <span>Already have an accound ? <Link to="/login">Login</Link></span>
            <ToastContainer />
        </div>
    )
}

export default SignUp
