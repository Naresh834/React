import React, { useContext } from 'react'
import { MyClick } from '../context/frist'

const Home = () => {
  let {count,setCount} = useContext(MyClick)
  return (
    <div  className='h-screen bg-[#5f5f5f]'>
      <h1 onClick={()=>setCount(count++)}>this is home section</h1>
    </div>
  )
}

export default Home
