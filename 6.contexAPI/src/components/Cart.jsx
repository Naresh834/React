import React from "react";

const Cart = ({ cartOptions }) => {
  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Shopping Cart ({cartOptions.length})
      </h1>

      <div className="flex flex-col gap-5">
        {cartOptions.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-5 flex items-center justify-between"
          >
            {/* Left Side */}
            <div className="flex items-center gap-5">

              <div className="w-28 h-28 bg-gray-100 rounded-lg flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-contain"
                />
              </div>

              <div>
                <h2 className="text-lg font-semibold line-clamp-2">
                  {item.title}
                </h2>

                <p className="text-sm text-blue-600 capitalize mt-1">
                  {item.category}
                </p>

                <p className="text-yellow-500 font-semibold mt-2">
                  ⭐ {item.rating.rate}
                </p>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-8">

              <h2 className="text-2xl font-bold text-green-600">
                ${item.price}
              </h2>

              {/* Quantity */}
              <div className="flex items-center border rounded-lg overflow-hidden">
                <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 cursor-pointer">
                  -
                </button>

                <span className="px-5 font-semibold">
                  {item.quantity || 1}
                </span>

                <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 cursor-pointer">
                  +
                </button>
              </div>

              <button className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 cursor-pointer">
                Remove
              </button>

            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="mt-8 bg-white rounded-xl shadow-md p-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold">
          Total Items : {cartOptions.length}
        </h2>

        <h2 className="text-3xl font-bold text-green-600">
          $
          {cartOptions
            .reduce((sum, item) => sum + item.price * (item.quantity || 1), 0)
            .toFixed(2)}
        </h2>
      </div>

    </div>
  );
};

export default Cart;