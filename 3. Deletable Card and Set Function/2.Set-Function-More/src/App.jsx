import React, { useState } from 'react'

const App = () => {
  let [name,setName] = useState("")
  return (
    <div>
      <h1>Name is = {name}</h1>
      <button onClick={()=>{setName("Suresh")}}>Change Name</button>
    </div>
  )
}

export default App
