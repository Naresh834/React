import React, { useState } from 'react'

const Login = ({setToggle}) => {
    let [formData,setFormData] = useState({})
    let handlechanges=(e)=>{
         let {name,value} = e.target
         setFormData({...formData,[name]:value})
         console.log(formData)
    }

    let handleSUbmit=(e)=>{
       e.preventDefault()
    }
  return (
    <div>
      <form  onSubmit={handleSUbmit}>
        <input 
        onChange={handlechanges}
        type="text" 
        placeholder='email' 
        name='email' 
        />
         <input 
         onChange={handlechanges}
         type="password" 
         placeholder='password' 
         name='Password' 
         />
          <input 
          type="submit"  
          />
          <h1>Noat a account ? <span onClick={()=>{setToggle(prev=>!prev)}}>Register</span></h1>
      </form>
      
    </div>
  )
}

export default Login
