import React, { useState } from 'react'

const Register = ({setToggle}) => {
  let[formData,setFormData]=useState({})
  let handleChanges=(e)=>{
    let {name,value}=e.target
    setFormData({...formData,[name]:vale})
  }
  let handleSubmit=()=>{
    e.preventDefault()
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input 
        type="text"
        placeholder='Name'
        name='Name'
        />
        <input 
        type="text"
        placeholder='Email'
        name='Email'
        />
        <input 
        type="password"
        placeholder='Password'
        name='Password'
        />
        <input type="submit" />
        <h1>Alradey logedin ? <span onClick={()=>{setToggle(prev=>!prev)}}>login</span></h1>
      </form>
    </div>
  )
}

export default Register
