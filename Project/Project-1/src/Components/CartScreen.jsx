import React, { useContext } from 'react'
import CartCard from './CartCard'
import { MyStore } from '../Context/MyContext'

const CartScreen = () => {
  let {cartItem} = useContext(MyStore)
  
  return (
    <div className='h-full flex flex-col gap-3'>
      {
         cartItem.map((elem)=>{
            return <CartCard product={elem} key={elem.id} />
         })
      }
    </div>
  )
}

export default CartScreen
