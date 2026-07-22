import React, { useState } from 'react'
const Register = ({setToggle,setUsers}) => {
    console.log("form is rendering")
    //form fill usered data
    //let [users,setUsers]=useState([]) State lifting Up
    //form pe entered data 
    let [formData,setFormData]=useState({
            name:"Naresh",
            email:"naresh@gmail.com",
            password:"123"
        });

    let handleChange=(e)=>{
        let {name,value} = e.target
        setFormData({...formData,[name]:value}) // jab-jab input pe kuch hoga page rerender hoga
    }
    let handleSubmit=(e)=>{
        e.preventDefault()
       // console.log(formData)
       //setUsers([...users,formData])   // not requried to pass user as a props
       setUsers((prev)=>[...prev,formData])  //App or form dono Re-render
       //console.log(users)//first user ke liye khali print hoga{due to asynsconus}
       //Register karne ke baad value gaya hojaye
       // WRONG : formData.name="",formData.email="",formData.password=""
       setFormData({
        name:"",
        email:"",
        password:""
       })
    }
  return (
   <div className='bg-white w-100 rounded  flex items-center justify-center'>
    <form onSubmit={handleSubmit}  
        className='bg-white w-100 rounded p-10 flex flex-col gap-7 justify-center'>
     <input onChange={handleChange} value={formData.name} required
     //name and default object key same hone jaruri hai hone jaruri hai
        name='name' type="text" placeholder='name' className='p-2 border border-gray-400 rounded' />
     <input onChange={handleChange} value={formData.email} required
        name="email" type="text" placeholder='email'  className='p-2 border border-gray-400 rounded'/>
     <input onChange={handleChange}  value={formData.password} required
        name="password" type="password" placeholder='password'  className='p-2 border border-gray-400 rounded'/>
     <button className='bg-blue-500 text-white px-4 py-1 rounded active:scale-95'>Register</button>
      <h1>Not an account ? <span onClick={()=>{setToggle(prev =>!prev)}} className='hover:bg-gray-200 
           cursor-pointer text-blue-700'>Register</span></h1>
    </form>
    </div>
  )
}
export default Register
