import React, { useState } from 'react';
const App = () => {
const [name,setToggle] = useState(true);
  return (
    <div className='App'>
      {name ? <div className="div1"></div> :<div className="div2"></div> }
      <button className='btn' onClick={()=>setToggle(x=>!x)}>Toggle</button>
    </div>
  )
}

export default App
