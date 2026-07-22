import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import Nav from './Components/Nav'
import ProductCard from './Components/ProductCard'
import CartScreen from './Components/CartScreen'
import { MyStore } from './Context/MyContext'

const App = () => {
   // isse context me dalne ki jarurat nahi kyonki ye ekk baar hi pass ho raha hai
 
  let {isCartOpen,cartItem} = useContext(MyStore)
  let {productData} = useContext(MyStore)
  let {setProductData} = useContext(MyStore)
  console.log(cartItem)
  let getProductData =async()=>{
    try{
        let res = await axios.get("https://fakestoreapi.com/products")
        console.log(res.data)     //  iss data ko set karna hoga 
        setProductData(res.data)
     } 
    catch(errors){
        console.log("errors is = ",errors)
   }
  }
  // Ye keval ekk hi baar call ho (recursion naa ban jaye)
  useEffect(()=>{ getProductData()},[]) 
  

  return (
    <div className='h-full flex flex-col gap-4 p-3 bg-[#5f5f5f]'>
      <Nav />
      {
        (isCartOpen)?(
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                   {productData.map((elem) => { 

                    let isInCart = cartItem.find((val)=>val.id === elem.id)
                   return <ProductCard key={elem.id} product={elem} isInCart={isInCart} />
      })}
                 </div>
        ):(
                  <div className="h-screen">
                    <CartScreen/>
                  </div>
        )
      }
  
      
    </div>
  )
}

export default App
