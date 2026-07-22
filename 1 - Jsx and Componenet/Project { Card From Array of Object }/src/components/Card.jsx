import React from 'react'

const Card = (props) => {

  
  return (
    <div className='card'>
      <div className="img">
        <img src={props.image} alt="" height="100%" width="100%"/>
      </div>
      <h1>Name : {props.name}</h1>
      <div className="button">
        <button className='btn btn-1'>Edit</button>
        <button className='btn btn-2'>Delete</button>
      </div>
    </div>
  )
}

export default Card