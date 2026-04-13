import { useState } from 'react'
import './SignUp_Login.css'
import { Link,useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { handleError, handleSuccess } from '../../utils'
// import axios from 'axios'
import api from '../axios/api.js'

function Login() {
    const [loginInfo,setLoginInfo]=useState({
        email:"",
        password:""
    })
    const navigate=useNavigate();
    const handleChange=(e)=>{
        const {name,value}=e.target;
        const copyLoginInfo={...loginInfo};
        copyLoginInfo[name]=value;
        setLoginInfo(copyLoginInfo);
    }  

    const handleSubmit=async (e)=>{
        try{
            e.preventDefault()
            const {email,password}=loginInfo;
            if(!email ||!password){
                return handleError("email,password must be required");
            }
            
            const responce=await api.post("/auth/login",loginInfo);
            const data=responce.data.data;
            localStorage.setItem("token",data.jwtToken);
            localStorage.setItem("username",data.username);
            
            handleSuccess(responce.data.message);
            setTimeout(() => {
                navigate('/home');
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
            <h1>Login From</h1>
            <form action="" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type='text'
                        placeholder='Enter your email'
                        name='email'
                        id='email'
                        onChange={handleChange}
                        value={loginInfo.email}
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
                        value={loginInfo.password}
                    />
                </div>
                <div>
                    <button className='signup-btn' type='submit'>Login</button>
                </div>
            </form>
            <span>Forgot <Link to={'/forgetPassword'}>Password</Link> ?</span> <br />
            <span>Don't have an account? <Link to="/signup">signUp</Link></span>
            <ToastContainer />
        </div>
    )
}

export default Login
