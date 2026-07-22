import React, { useRef } from 'react'
import UseRef from './compunents/UseRef'
import { useForm } from 'react-hook-form'

const App = () => {
  console.log("form is rendring")
  
  let {handleSubmit,formState,register,reset}= useForm()
  let formData = (data)=>{
     console.log(data)
     reset()
  }

  return (
    <>
     <form onSubmit={handleSubmit(formData)}>
      <input {...register("Name")} type="text" placeholder='Name' />
      <input {...register("Age")} type="text" placeholder='age' />
      <button>click</button>
     </form>
    </>
  )
}

export default App
