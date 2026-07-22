import React, { useContext } from "react";
import { MyStore } from "../Context/MyContext";

const ProductCard = ({product,isInCart}) => {
  let {setCartItem} = useContext(MyStore)

  let AddCart=()=>{
    setCartItem((prev)=>[...prev,{...product,quantity:1}])
    alert("Product Added into cart")
    
  }

  return (
    <div className="w-60 bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-gray-200">

      {/* Product Image */}
      <div className="h-40 bg-gray-100 flex items-center justify-center p-3">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="p-3">

        {/* Category */}
        <span className="inline-block text-[10px] bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full capitalize">
          {product.category}
        </span>

        {/* Title */}
        <h2
          className="mt-2 text-sm font-semibold text-gray-800 line-clamp-2 h-10"
          title={product.title}
        >
          {product.title}
        </h2>

        {/* Description */}
        <p
          className="mt-1 text-xs text-gray-500 line-clamp-2 h-8"
          title={product.description}
        >
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1">
            <span className="bg-green-600 text-white text-[11px] px-2 py-0.5 rounded">
              ⭐ {product.rating.rate}
            </span>

            <span className="text-[11px] text-gray-500">
              ({product.rating.count})
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <h3 className="text-lg font-bold text-green-600">
              ${product.price}
            </h3>

            <p className="text-[11px] text-gray-400 line-through">
              ${(product.price * 1.2).toFixed(2)}
            </p>
          </div>

          <span className="text-xs font-semibold text-red-500">
            20% OFF
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-4">
         {  (isInCart)?<div className="flex-1 bg-black text-white text-1.5xl rounded flex items-center justify-center gap-4"><span>-</span> <span>1</span> <span onClick={update(product.id)}>+</span></div> : (<button onClick={AddCart} className="flex-1 bg-yellow-400 active:scale-105 transition-all duration-300">
            Cart
          </button>)
       }
     
          <button className="flex-1 bg-black hover:bg-gray-800 text-white text-sm font-medium py-2 rounded-md transition">
            Buy
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;