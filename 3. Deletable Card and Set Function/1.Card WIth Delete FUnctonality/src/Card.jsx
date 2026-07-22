import React from 'react'

const Card = ({id,name,image,deleted}) => {
  return (
    <div className='h-[300px] w-[250px] p-4 bg-white flex flex-col gap-3 justify-center'>
      <div className="img h-[200px] overflow-hidden rounded-xl">
      <img src={image} alt=""  className='object-cover h-full w-full' />
    </div>
    <h1>Name - {name}</h1>
    <button className='bg-red-700 px-3 py-1 text-white rounded-lg' onClick={()=>deleted(id)}>Delete</button>
    </div>
  )
}

export default Card
