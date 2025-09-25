import React from 'react'
import { FaLaptop, FaHeadphones, FaMobileAlt, FaApple, FaShoppingBag } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const card = () => {
     const navigate = useNavigate();
 return (
    <div className="flex flex-col items-center justify-center h-full py-10 bg-gray-200 shadow-orange-400 ">
     

      {/* Main Cart Box */}
      <div className="bg-white shadow-md rounded-lg p-10 flex flex-col items-center gap-6 w-full max-w-5xl">
      
        <div className="flex justify-center items-center mb-4">
<img src="https://img.poorvika.com/common/emty-cart.jpg" alt=""
className='h-40 w-full ' />
        </div>
        <h2 className="text-gray-800 font-semibold text-lg text-center">
          Your shopping cart is empty!
        </h2>
        <button
          onClick={() => navigate("/")} // navigate back to shop
          className="bg-orange-500 text-white px-6 py-2 rounded shadow hover:bg-orange-600 transition"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default card