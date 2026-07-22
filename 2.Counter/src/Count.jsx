import React, { useState } from 'react'

const Count = () => {
  console.log("Rendring.......")
    let [count,setCount] = useState(0)
  return (
    <div className='count'>
      <h1>clicked me {count} times</h1>
      <button className='btn' onClick={()=>{
        //Method  - 1
        //value update properly but endring only one time
        //Batching : same function me multipule time setCount ko cal; karne par rendring ek hi baar hoti hai
        //setCount : jitni baar call utni baar rendring
        //rendring : only caught updated value(use hook : use state hook)
        //reload : pura page reload , suru me assumed value fir se reassign
        //  setCount(count++)
        // setCount(count++)
        // setCount(count++)
        // setCount(count++)
        // setCount(count++)
        // setCount(count++)

        //Method - 2
        //use concept of previous 
        // setcount ke andar function call with return previous value(updated current value)
        //return karna jaruri hai nahi to second return me by default return undefiend
        setCount((prev)=>prev+1) // implict return
        setCount((prev)=>prev+1)
        setCount((prev)=>prev+1)
        setCount((prev)=>prev+1)
        setCount((prev)=>prev+1)
        setCount((prev)=>prev+1)

        }}>click</button>
    </div>
  )
}

export default Count
