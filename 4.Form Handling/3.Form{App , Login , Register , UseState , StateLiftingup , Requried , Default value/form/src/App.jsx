import React, { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'

const App = () => {
  console.log("App is rendering")
  let [users,setUsers] = useState([])
  let [toggle,setToggle] = useState(true)
  console.log(users)

  return (
    <div className='h-screen bg-gray-200 flex items-center justify-center '>
     <Register setToggle={setToggle} setUsers={setUsers}/>
    </div>
  )
}
export default App
