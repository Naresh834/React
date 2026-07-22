import React, { useState } from 'react'

const Card = ({user,indexD,del,Form,setToggle,setUser,upd}) => {
    console.log("Card is rendring...")
    
    
    let handleUpdates=()=>{
        upd(indexD)
    }

  return(
    <div className='h-80 w-60 text-white bg-[#5e5e5e]/100 p-3 flex flex-col gap-1 rounded'>

        <div className="img  h-[70%] w-full rounded overflow-hidden">
            <img className='h-full w-full object-cover' src={user.image} alt="" />
        </div>

        <div className="text break-all">
            <h1>Name-{user.name}</h1>
            <p>{user.email}</p>
            <p>Pass-{user.password}</p>
            <p>No.-{user.number}</p>
        </div>

        <div  className="flex  gap-4 ">
            <button className='bg-blue-400 px-4 py-1 rounded text-white' onClick={handleUpdates} >Update</button>
            <button className='bg-red-400 px-4 py-1 rounded text-white' onClick={()=>del(indexD)}>Delete</button>
        </div>

    </div>
    )
}

export default Card
