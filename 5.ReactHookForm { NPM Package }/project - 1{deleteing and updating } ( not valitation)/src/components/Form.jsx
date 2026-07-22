import React from 'react'
import {useForm} from 'react-hook-form'
const Form = ({setToggle,setUsers,editIndex,users}) => { 

    console.log("Form is rendring...")

    let { reset,register,handleSubmit,formState:{ errors }} = useForm({
        mode:"onChange",
        defaultValues:(editIndex!==null) ? (users[editIndex]): {}
        
    })

    let formSubmit=(data)=>{
        if(editIndex===null)
         {
                setUsers((prev)=>[...prev,data])
         }
         else{
                let copy = [...users]
                copy[editIndex]=data
                setUsers(copy)
         }
        reset()
        setToggle((prev)=>!prev)
    }
  return (
      <div className='flex flex-col items-center gap-2'>
        <h1 className='font-bold text-2xl mb-4 text-white'>Registration form</h1>
        <form  
          onSubmit={handleSubmit(formSubmit)}
          className=' bg-[#5f5f5f] w-120 rounded p-8 flex flex-col gap-5'
       >
        <input {...register("name")}
                type="text" 
                placeholder='name'
                className='bg-white p-3 border border-black rounded'
        />
        {errors.name && <p>name is requried</p>}
        <input {...register("email")}
                type="email" 
                placeholder='email'
                className='bg-white p-3 border border-black rounded'
        />

        <button className='bg-blue-700 px-3 py-1 text-white rounded'>Register</button>

      </form>
      </div>
  )
}

export default Form
