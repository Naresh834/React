import React from 'react'

const Card=(props)=>{
  return (
    <div className='card'>
     <div className="img">
       <img src={props.image} alt="" height="100%" width="100%" />
     </div>
     <div className='duration'><h3>{props.duration}</h3></div>
     <div className="logo">
      <div className="imglogo">
          <img src="https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001882.png" alt="" height="100%" width="100%"/>
      </div>
      <h1 className='title'>{props.title}</h1>
     </div>
     <div className="text">
      <p className='channel'>{props.channel}</p>
      <div className="last">
        <p className='uploaded'>{props.uploaded}</p>
        <p className='views'>{props.views}</p>
      </div>
     </div>
    </div>
  )
}

export default Card
