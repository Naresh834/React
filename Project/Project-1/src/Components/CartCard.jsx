import React from "react";

const CartCard = ({ product }) => {
  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-gray-200 p-4 flex gap-5 items-center">

      {/* Product Image */}
      <div className="w-28 h-28 bg-gray-100 rounded-lg flex items-center justify-center p-3">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1">

        <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        <p className="text-sm text-gray-500 mt-1 capitalize">
          {product.category}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">
            ⭐ {product.rating.rate}
          </span>

          <span className="text-sm text-gray-500">
            ({product.rating.count} Reviews)
          </span>
        </div>

        <h3 className="text-2xl font-bold text-green-600 mt-3">
          ${product.price}
        </h3>
      </div>

      {/* Quantity + Remove */}
      <div className="flex flex-col items-center gap-4">

        {/* Quantity */}
        <div className="flex items-center border rounded-lg overflow-hidden">
          <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200">
            −
          </button>

          <span className="px-5 font-semibold">
            1
          </span>

          <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200">
            +
          </button>
        </div>

        {/* Remove */}
        <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg">
          Remove
        </button>

      </div>

    </div>
  );
};

export default CartCard;