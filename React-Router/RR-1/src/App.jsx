import React, { useContext, useState } from 'react'
import Home from './components/Home'
import Contact from './components/Contact'
import About from './components/About'
import { Route, Routes } from 'react-router'
import { MyClick } from './context/frist'


const App = () => {

  let {count,setCount} = useContext(MyClick)

   /*
     let[toggle,setToggle] = useState("Home")

      <div>
         {toggle==="Home" && <Home/>}
         {toggle==="Contact" && <Contact/>}
         {toggle==="About" && <About/>}
      </div>
   */
  return (
    <div className='h-screen bg-red-500 text-white p-4'>
      
    <nav >
    <div className="bg-[#3e3e3e] text-white flex items-center justify-between p-3 rounded">
        <p>logo</p>
        <div className='flex items-center justify-between gap-4 '>
          <p>Home</p>
          <p>About</p>
          <p>Contact</p>
        </div>
        <p>Clicked on Screen - {count}</p>
      </div>
    </nav>
      <Routes>
        <Route path='/Home' element={<Home/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Contect' element={<Contact/>}/>
      </Routes>
     

    </div>
  )
}

export default App
