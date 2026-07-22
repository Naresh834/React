
import React, { useState } from 'react'

const UseRef = () => {

    //let [formData,setFormData] =useState({})

    // console.log("UseRef is rendering")
    // let handleChange=(e)=>{
    //     let {name,value} =e.target
    //       setFormData({...formData,[name]:value})
    // }

    // let handleSubmit=(e)=>{
    //       e.preventDefault();
    //       console.log("Submited")
    //       console.log(formData)
    //       console.log(formData.name)
    //       console.log(formData.age)
    // }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input onChange={handleChange} name='name' type="text" placeholder='name'  />
         <input onChange={handleChange} name='age' type="text" placeholder='age'  />
         <button>Submit</button>
      </form>
    </div>
  )
}

export default UseRef
