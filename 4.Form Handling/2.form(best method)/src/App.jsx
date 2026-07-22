import React, { useState } from 'react'
import Login from './Login'
import Register from './Register'


const App = () => {
  let [toggle,setToggle] = useState(true)
  return (
    <div>
      {toggle? <Login setToggle={setToggle} /> : <Register setToggle={setToggle}/>}
    </div>
  )
}

export default App
