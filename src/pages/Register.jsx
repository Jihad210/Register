import React, { useState } from 'react'
import { Form, Link } from 'react-router'
import { GoEye } from "react-icons/go";
import { GoEyeClosed } from "react-icons/go";
import axios from 'axios';
import { Bounce, toast, Zoom } from 'react-toastify';


const Register = () => {
    // ---------------input filds
    const [showPass , setshowPass] = useState(false)
    const [userName , setUserName] = useState(null)
    const [email , setemail] = useState(null)
    const [password , setPassword] = useState(null) 
    // const [confirmpassword , setConfirmPassword] = useState(null) 
    
    // ----------all errors handel
    const [userNameError , setUserNameError] = useState('border-gray-100')
    const [emailError , setEmailError] = useState('border-gray-100')
    const [passwordError , setpasswordError] = useState('border-gray-100')
    const [confirmpassError , setConfirmPassError] = useState('border-gray-100')
    
    
    
    
    
    
    const handelRegister = (e)=>{
        e.preventDefault()
        if(!userName) setUserNameError('border-red-500')
        if(!email) setEmailError('border-red-500')
        if(!password) setpasswordError('border-red-500')
        // if(!confirmpassword) setConfirmPassError('border-red-500')
        // if(!password !== confirmpassword) {return setConfirmPassError(['border-re d-500'])}

 

        axios.post('https://api.freeapi.app/api/v1/users/register' , {
            email,
            username:userName,
            password,
            "role": "ADMIN",

        },{headers: {accept: 'application/json', 'content-type': 'application/json'},})

        .then((res)=>{toast.success('🦄 Wow so easy!', {
position: "top-center",
autoClose: 2000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});})
        .catch((err)=>{toast.error('🦄 Wow so easy!', {
position: "top-center",
autoClose: 2000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});
})









    }






  return (
    <div className='w-full h-screen bg[#F0F0F0] flex justify-center items-center'>
        <form onSubmit={handelRegister} className='w-fit bg-white p-2'>
            <h2 className='text-4xl font-medium text-black text-center'>Sign Up</h2>
            {/* user name fild */}
            <div>
                <h2 className='text-sm font-medium text-black mt-5'>User Name</h2>
                <input onChange={(e)=>{setUserName(e.target.value); setUserNameError('border-gray-100') }} className={`w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-1 border-2 ${userNameError}`} placeholder='User Name' type="text" />
            </div>
            {/* E-mail fild */}
            <div>
                <h2 className='text-sm font-medium text-black mt-5'>E-mail</h2>
                <input onChange={(e)=>{setemail(e.target.value); setEmailError('border-gray-100')}}  className={`w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-1 border-2 ${emailError}`} placeholder='E-mail' type="text" />
            </div>
            {/* Password fild */}
            <div className=' relative'>
                <h2 className='text-sm font-medium text-black mt-5'>Password</h2>
                <input onChange={(e)=>{setPassword(e.target.value); setpasswordError('border-gray-100')}}  className={`w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-1 border-2 ${passwordError}`} placeholder='password' type={showPass? "text":"password"}/>
                {
                    showPass?
                    <div onClick={()=>setshowPass(!showPass)} className=' absolute top-8.75 right-3'><GoEye/></div>
                    :
                    <div onClick={()=>setshowPass(!showPass)} className=' absolute top-8.75 right-3'><GoEyeClosed/></div>
                }
                
                
            </div>
            {/* Confirm Password fild */}
            {/* <div>
                <h2 className='text-sm font-medium text-black mt-5'>Confirm Password</h2>
                <input onChange={(e)=>{setConfirmPassword(e.target.value); setConfirmPassError('border-gray-100')}}  className={`w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-1 border-2 ${confirmpassError}`} placeholder='Confirm-Password' type={showPass? "text":"password"}/>
            </div> */}
            <button className='w-full h-10  bg-black mt-5 text-white text-lg font-medium rounded-2xl active:scale-[1.1]'>Register</button>
            <p className='text-sm font-normal text-black'>Already have an account?
                <Link to={'/login'} className='font-medium text-blue-500'>Login</Link>
            </p>
        </form>
      
    </div>
  )
}

export default Register
