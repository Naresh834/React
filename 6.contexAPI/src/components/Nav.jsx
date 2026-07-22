import React from 'react'

const Nav = ({setToggle}) => {
  return (
    <div className='p-4 rounded bg-black text-white flex items-center justify-between '>
      <div>Logo</div>
      <div className='flex gap-4'>
        <p onClick={()=>setToggle(true)} className='cursor-pointer'>Home</p>
        <p onClick={()=>setToggle(false)} className='cursor-pointer'>Cart</p>
      </div>
      <button>Login</button>
    </div>
  )
}

export default Nav
