import './App.css'
import {Routes,Route, Navigate, useNavigate, useLocation} from 'react-router-dom'
import Home from './pages/Home'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import { useEffect, useState } from 'react'
import CheckIsLoggedIn from './pages/RefreshHandler'
import RefreshHandler from './pages/RefreshHandler'
import PageNotFound from './pages/PageNotFound'
import ForgetPassword from './pages/ForgetPassword'
import ResetPassword from './pages/ResetPassword'

function App() {
  const [isLoggedIn,setIsLoggedIn]=useState(null);

  const PrivateRoute = ({ children }) => {
    return isLoggedIn ? children : <Navigate to="/login" />;
  };


  return (
  <div>
    <RefreshHandler setIsLoggedIn={setIsLoggedIn}/>
    <Routes>
      <Route path='/' element={<Navigate to="/login"/>}/>
      <Route path='/home' element={<PrivateRoute><Home/></PrivateRoute>}/>
      <Route path='/signUp' element={<SignUp/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/forgetPassword' element={<ForgetPassword/>}/>
      <Route path='/resetpassword/:token' element={<ResetPassword/>}/>
      <Route path='/*' element={<PageNotFound/>}/>
    </Routes>
  </div>
  )
}

export default App
