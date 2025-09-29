

// import React, { useState } from 'react'

// const Personal_Care = () => {
//   const [activeTab, setActiveTab] = useState('iPad & Tablets'); // default section

//   return (
//     <div className='w-full h-full gap-3'>
//       {/* Navbar */}
//       <div className="w-full flex items-center justify-between h-full mt-4 mb-6 px-8">
//         <p className="text-[#e7640d] text-2xl font-bold">Personal Care</p>

//         <div className="flex items-center gap-6 text-sm">
         
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'accessories' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('accessories')}
//           >
//            Trending Products
//           </p>
//             <p
//             className={`font-semibold cursor-pointer ${activeTab === 'best-seller' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('best-seller')}
//           >
//         Personal Care
//           </p>|
//             <p
//             className={`font-semibold cursor-pointer ${activeTab === 'Desktop Pc' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('Desktop Pc')}
//           >
//          Health Care
//           </p>|
//         </div>
//       </div>

//       {/* Sections */}
     
//     {activeTab === 'best-seller' && (
//    <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[25%] flex flex-col gap-3 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/hair-stylers-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/hair-dryers-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/home-salon-banner.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[25%] flex flex-col gap-4 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/trimmers-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/hair-straighteners-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//         </div>
//       )}


//       {activeTab === 'Desktop Pc' && (
//        <div className='w-full h-full p-4'>
//         <img src="https://img-prd-pim.poorvika.com/pageimg/Healthcare-products-available-at-poorvika-67b4871f000c0.webp" className='w-full h-70 object-cover'/>
//        </div>
//       )}

//       {activeTab === 'accessories' && (
//       <div className='w-full h-[40vh] p-4 flex  gap-3'>
//         <img src="https://img-prd-pim.poorvika.com/pageimg/Personalcare-category-web.webp" className='w-1/2 h-70 object-cover'/>
//                 <img src="https://img-prd-pim.poorvika.com/pageimg/Electric-Toothbrushes-web.webp" className='w-1/2 h-70 object-cover'/>

//        </div>
//       )}
//     </div>
//   )
// }

// export default Personal_Care
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Personal_Care = () => {
  const [activeTab, setActiveTab] = useState("best-seller"); 
     const navigate = useNavigate();


  return (
    <div className="w-full h-full">
      {/* Navbar */}
      <div className="w-full flex flex-wrap items-center justify-between mt-4 mb-6 px-4 sm:px-8">
        <p className="text-[#e7640d] text-xl sm:text-2xl font-bold">
          Personal Care
        </p>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm mt-2 sm:mt-0">
          <p
            className={`font-semibold cursor-pointer ${
              activeTab === "accessories" ? "text-[#e7640d]" : ""
            }`}
            onClick={() => setActiveTab("accessories")}
          >
            Trending Products
          </p>
          <p
            className={`font-semibold cursor-pointer ${
              activeTab === "best-seller" ? "text-[#e7640d]" : ""
            }`}
            onClick={() => setActiveTab("best-seller")}
          >
            Personal Care
          </p>
          <p
            className={`font-semibold cursor-pointer ${
              activeTab === "Desktop Pc" ? "text-[#e7640d]" : ""
            }`}
            onClick={() => setActiveTab("Desktop Pc")}
          >
            Health Care
          </p>
        </div>
      </div>

      {/* Sections */}
      {activeTab === "best-seller" && (
        <div className="w-full grid grid-cols-1 sm:grid-cols-4 gap-4 p-4">
          {/* Left */}
          <div className="flex flex-col gap-4">
            <img
               onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/hair-stylers-web.webp"
              className="w-full h-48 sm:h-56 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/hair-dryers-web.webp"
              className="w-full h-48 sm:h-56 object-cover rounded"
            />
          </div>

          {/* Middle */}
          <div className="sm:col-span-2">
            <img
                           onClick={() => navigate("/laptop_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/home-salon-banner.webp"
              className="w-full h-[250px] sm:h-[460px] object-cover rounded"
            />
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/trimmers-web.webp"
              className="w-full h-48 sm:h-56 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/hair-straighteners-web.webp"
              className="w-full h-48 sm:h-56 object-cover rounded"
            />
          </div>
        </div>
      )}

      {activeTab === "Desktop Pc" && (
        <div className="w-full p-4">
          <img
                          onClick={() => navigate("/mobile_all")}

            src="https://img-prd-pim.poorvika.com/pageimg/Healthcare-products-available-at-poorvika-67b4871f000c0.webp"
            className="w-full h-[190px] sm:h-[350px] lg:h-[400px] object-cover rounded"
          />
        </div>
      )}

      {activeTab === "accessories" && (
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
          <img
                          onClick={() => navigate("/mobile_all")}

            src="https://img-prd-pim.poorvika.com/pageimg/Personalcare-category-web.webp"
            className="w-full h-[200px] sm:h-[300px] object-cover rounded"
          />
          <img
                          onClick={() => navigate("/mobile_all")}

            src="https://img-prd-pim.poorvika.com/pageimg/Electric-Toothbrushes-web.webp"
            className="w-full h-[200px] sm:h-[300px] object-cover rounded"
          />
        </div>
      )}
    </div>
  );
};

export default Personal_Care;
