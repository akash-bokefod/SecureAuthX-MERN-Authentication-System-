import React, { useState } from 'react'
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../../utils';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../axios/api';

function ResetPassword() {
    const {token}=useParams();
    
    const [newPasswordInfo,setNewPasswordInfo]=useState({
        newPassword:"",
        confirmPassword:""
    })

    const navigate=useNavigate();
    const handleChange=(e)=>{
         setNewPasswordInfo(prev=>({...prev,[e.target.name]:e.target.value}));
    }
    const handleSubmit=async (e)=>{
        try {
            e.preventDefault();
            if(!newPasswordInfo.newPassword || !newPasswordInfo.confirmPassword){
                return handleError("new password or confirm password is required");
            }
            if(newPasswordInfo.newPassword !== newPasswordInfo.confirmPassword){
                return handleError("password do not match");
            }
            const responce=await api.post( `/auth/resetPassword/${token}`,{password:newPasswordInfo.newPassword});
            handleSuccess(responce.data.message);
            setTimeout(() => {
                navigate('/login');
            }, 1000);

        } catch (error) {
            const res=error.response.data;
            handleError(res.message);
            console.log(res);
        }
    }
  return (
    <div className='container'>
            <h1>Change Password</h1>
            <form action="" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="newPassword">New Password:</label>
                    <input
                        type='password'
                        placeholder='Enter new password'
                        name='newPassword'
                        id='newPassword'
                        onChange={handleChange}
                        value={newPasswordInfo.newPassword}
                    />
                </div>
                <div>
                    <label htmlFor="confirmPassword">confirem Password:</label>
                    <input
                        type='password'
                        placeholder='Enter confirm Password'
                        name='confirmPassword'
                        id='confirmPassword'
                        onChange={handleChange}
                        value={newPasswordInfo.confirmPassword}
                    />
                </div>
                <div>
                    <button className='signup-btn' type='submit'>Enter</button>
                </div>
            </form>  
            <ToastContainer />
    </div>
  )
}

export default ResetPassword
