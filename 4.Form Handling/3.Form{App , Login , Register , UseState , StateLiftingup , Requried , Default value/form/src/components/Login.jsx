import React from 'react'

const Login = ({setToggle}) => {
  return (
    <div className='bg-white w-100 rounded p-10 flex flex-col gap-7 justify-center'>
      
      <input type="text" placeholder='Email'  className='p-2 border border-gray-400 rounded'/>
      <input type="text" placeholder='Password'  className='p-2 border border-gray-400 rounded'/>
      <button className='bg-blue-500 text-white px-4 py-1 rounded active:scale-95'>Login</button>


      <h1>Not an account ? <span onClick={()=>{setToggle(prev =>!prev)}} className='hover:bg-gray-200 cursor-pointer text-blue-700'>Register</span></h1>
    </div>
  )
}

export default Login
