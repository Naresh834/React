import React from "react";

const ProductCard = ({ products,setCartOptions }) => {
    let addToCart=(products)=>{
        setCartOptions((prev)=>[...prev,products])
    }

  return (
    <div className="w-full h-[550px] bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition flex flex-col">

      {/* Product Image */}
      <div className="h-60 bg-gray-100 flex items-center justify-center p-4">
        <img
          src={products.image}
          alt={products.title}
          className="h-48 object-contain hover:scale-105 transition duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-1 p-4">

        {/* Category */}
        <p className="text-sm text-blue-600 font-medium capitalize">
          {products.category}
        </p>

        {/* Title */}
        <h2 className="text-lg font-bold mt-2 line-clamp-2">
          {products.title}
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm mt-2 line-clamp-3 flex-1">
          {products.description}
        </p>

        {/* Price & Rating */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-green-600">
            ${products.price}
          </span>

          <span className="bg-yellow-400 px-3 py-1 rounded-full text-sm font-semibold">
            ⭐ {products.rating.rate}
          </span>
        </div>

        {/* Button */}
        <button onClick={()=>addToCart(products)} className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition cursor-pointer">
          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default ProductCard;