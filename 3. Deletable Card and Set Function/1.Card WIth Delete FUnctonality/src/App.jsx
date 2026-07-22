/*
1. Delete button click.
2. deleteProduct(id) call hota hai.
3. filter() selected product ko hata kar NEW array banata hai.
4. setProducts(newArray) state update karta hai.
5. REACT ne dekha State change{10 product to 9 product} → App Re-render.
6. Re-render → JSX aur products.map() dobara execute hote hain.
7. React New Virtual DOM banata hai.
8. Old vs New Virtual DOM compare (Diffing/Reconciliation).
9. Sirf changed item Real DOM se remove/update hota hai.
*/

// On CLick 
/*
1.onClick={deleted(id)} ye button dabne ka wait nahi karega {page render hote hi automaticaly chaljayega}
2.onClick={()=>deleted(id)} ye call back function ko store kar lega or click karne parr hi chalayega

import React, { useState } from 'react'
import Card from './Card';
*/
const App = () => {
let [products,setProducts] = useState([
  {
    id: 1,
    name: "Apple iPhone 16",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
  },
  {
    id: 2,
    name: "Samsung Galaxy S25",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400"
  },
  {
    id: 3,
    name: "MacBook Air",
    img: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=400"
  },
  {
    id: 4,
    name: "Sony Headphones",
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
  },
  {
    id: 5,
    name: "Smart Watch",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
  },
  {
    id: 6,
    name: "Gaming Keyboard",
    img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400"
  },
  {
    id: 7,
    name: "Wireless Mouse",
    img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400"
  },
  {
    id: 8,
    name: "DSLR Camera",
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
  },
  {
    id: 9,
    name: "Bluetooth Speaker",
    img: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400"
  },
  {
    id: 10,
    name: "Nike Running Shoes",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
  }
])

let deleteProduct =(id)=>{
  // let productData = products.filter((elem)=>elem.id===id) ye rakhane par keval selected item productdata me dalega baki sare gayab
  //setProducts(productData) usi selected Product ko dikha dega
  let productData = products.filter((elem)=>elem.id!=id)
  setProducts(productData)
}

  return (
    <div className='bg-red-400 flex flex-wrap gap-4 '>
      {products.map((elem)=>{
        return<Card
        id={elem.id}
        name={elem.name}
        image={elem.img}
        key={elem.id}
        deleted={deleteProduct}
        />
      })}
    </div>
  )
}

export default App
