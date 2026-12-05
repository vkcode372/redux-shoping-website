import React from 'react'
import "./Login.css"
import { useSelector,useDispatch } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { fetchUserDetails } from '../User/UserSlice'
import { STATUS } from '../../CommonUtils/status'
const Login = () => {
  const navigater=useNavigate();
  const location=useLocation();
  const dispatch=useDispatch();
  const Username=useRef();
  const Userpassword=useRef();
  const userData=useSelector((state)=>state.user.UserDetails);
  const loginStatus=useSelector((state)=>state.user.UserDetailsStatus);
  const loginError=useSelector((state)=>state.user.UserDetailsError);
    const submit=(e)=>{
       e.preventDefault();
       const email=Username.current.value.trim();
       const password=Userpassword.current.value;
       dispatch(fetchUserDetails({
         username:email,
         password:password,
         expiresInMins: 60
       }));
    }

    useEffect(()=>{
      if(userData?.id){
        navigater(location.state?.from === '/checkout' ? '/checkout' : '/user', { replace: true });
      }
    },[location.state, navigater, userData])

    if(userData?.id){
      return null;
    }

  return (
   <>
<div className="container login-page">
  <div className="card">
    <h2>Welcome back</h2>
    <p className="text-muted">
      {location.state?.from === '/checkout'
        ? 'Please log in to continue to checkout.'
        : 'Sign in to view your FreshFinds profile.'}
    </p>
    <form onSubmit={submit}>
      <label htmlFor="username">Username</label>
      <input ref={Username} type="text" id="username" placeholder="Enter your username" autoComplete="username" required></input>

      <label htmlFor="password">Password</label>
      <input ref={Userpassword} type="password" id="password" placeholder="Enter your password" autoComplete="current-password" required></input>

      {loginError && <p className="login-error" role="alert">{loginError}</p>}
      <button type="submit" disabled={loginStatus===STATUS.LOADING}>
        {loginStatus===STATUS.LOADING ? 'Signing in…' : 'Login'}
      </button>
    </form>
  </div>
</div>
   </>
  )
}

export default Login