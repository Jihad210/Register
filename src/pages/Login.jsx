import React from 'react'
import { Form, Link } from 'react-router'

const Login = () => {
  return (
    <div className='w-full h-screen bg[#F0F0F0] flex justify-center items-center'>
        <form className='w-fit bg-white p-2'>
            <h2 className='text-4xl font-medium text-black text-center'>Sign In</h2>
            {/* user name fild */}
            <div>
                <h2 className='text-sm font-medium text-black mt-5'>User Name</h2>
                <input className='w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-1' placeholder='User Name' type="text" />
            </div>

            {/* Password fild */}
            <div>
                <h2 className='text-sm font-medium text-black mt-5'>Password</h2>
                <input className='w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-1' placeholder='password' type="text" />
            </div>
            {/* Confirm Password fild */}
            <div>
                <h2 className='text-sm font-medium text-black mt-5'>Confirm Password</h2>
                <input className='w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-1' placeholder='Confirm Password' type="text" />
            </div>
            <button className='w-full h-10  bg-black mt-5 text-white text-lg font-medium rounded-2xl active:scale-[1.1]'>Login</button>
            <p className='text-sm font-normal text-black'>Don't have an account?
                <Link to={'/'} className='font-medium text-blue-500'>Register</Link>
            </p>
        </form>
      
    </div>
  )
}

export default Login
