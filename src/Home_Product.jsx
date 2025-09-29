// // import React from 'react'

// // const Home_Product = () => {
// //   return (
// //     <div>Home_Product</div>
// //   )
// // }

// // export default Home_Product
// import React, { useState } from 'react'

// const  Home_Product = () => {
//   const [activeTab, setActiveTab] = useState('top-brands'); // default section

//   return (
//     <div className='w-full h-full gap-3 flex flex-col'>
//       {/* Navbar */}
//       <div className="w-full flex items-center justify-between h-full mt-4 mb-6 px-8">
//         <p className="text-[#e7640d] text-2xl font-bold">Home Appliances</p>

//         <div className="flex items-center gap-6 text-sm">
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'best-seller' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('best-seller')}
//           >
//         All Categories
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === '5g-mobiles' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('5g-mobiles')}
//           >
//             Ac
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'top-brands' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('top-brands')}
//           >
//        Home Cleaners
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'accessories' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('accessories')}
//           >
//           Small Appliances
//           </p>
//         </div>
//       </div>

//       {/* Sections */}
//       {activeTab === 'top-brands' && (
      
//           <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[25%] flex flex-col gap-3 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Vivo-Web-view.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Samsung-Web-view.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Samsung-S25-banner.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[25%] flex flex-col gap-4 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Oppo-Web-vieW.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Nothing-web-vieW.webp" className='w-full h-48 object-cover'/>
//           </div>
//         </div>
//       )}

//       {activeTab === 'best-seller' && (
//    <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[25%] flex flex-col gap-3 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Water-purifier-Home-appliances.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Air-purifier-Home-appliances.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Healthy-Home-Appliances-web.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[25%] flex flex-col gap-4 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Vaccum-cleaner-Home-appliances.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Washing-machine-Home-appliances.webp" className='w-full h-48 object-cover'/>
//           </div>
//         </div>
//       )}

//       {activeTab === '5g-mobiles' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//             <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Air-conditioner-web.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[50%] gap-3 float-left h-full p-4 grid grid-cols-2'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Split-Ac.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/window-AC.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Inverter-WEB.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/non-inverter-ac.webp" className='w-full h-48 object-cover'/>
//           </div>
      
//         </div>
//       )}

//       {activeTab === 'accessories' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[50%] gap-3 float-left h-full p-4 grid grid-cols-2'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Irons-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Water-Dispenser-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/GEYSER.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Stabilizer-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Small-Appliances-web.webp" className='w-full h-99 object-cover'/>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default  Home_Product
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home_Product = () => {
  const [activeTab, setActiveTab] = useState("top-brands");      
   const navigate = useNavigate();
  

  return (
    <div className="w-full h-full gap-3 flex flex-col">
      {/* Navbar */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between mt-4 mb-6 px-4 md:px-8 gap-4">
        <p className="text-[#e7640d] text-xl md:text-2xl font-bold">
          Home Appliances
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm md:gap-6">
          <p
            className={`font-semibold cursor-pointer ${
              activeTab === "best-seller" ? "text-[#e7640d]" : ""
            }`}
            onClick={() => setActiveTab("best-seller")}
          >
            All Categories
          </p>
          |
          <p
            className={`font-semibold cursor-pointer ${
              activeTab === "5g-mobiles" ? "text-[#e7640d]" : ""
            }`}
            onClick={() => setActiveTab("5g-mobiles")}
          >
            AC
          </p>
          |
          <p
            className={`font-semibold cursor-pointer ${
              activeTab === "top-brands" ? "text-[#e7640d]" : ""
            }`}
            onClick={() => setActiveTab("top-brands")}
          >
            Home Cleaners
          </p>
          |
          <p
            className={`font-semibold cursor-pointer ${
              activeTab === "accessories" ? "text-[#e7640d]" : ""
            }`}
            onClick={() => setActiveTab("accessories")}
          >
            Small Appliances
          </p>
        </div>
      </div>

      {/* Sections */}
      {activeTab === "top-brands" && (
        <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
          <div className="flex flex-col gap-3">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Vivo-Web-view.webp"
              className="w-full h-48 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Samsung-Web-view.webp"
              className="w-full h-48 object-cover rounded"
            />
          </div>
          <div className="col-span-2">
            <img
               onClick={() => navigate("/laptop_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Samsung-S25-banner.webp"
    className="w-full h-48 md:h-99 lg:h-98 object-cover rounded"
            />
          </div>
          <div className="flex flex-col gap-3">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Oppo-Web-vieW.webp"
              className="w-full h-48 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Nothing-web-vieW.webp"
              className="w-full h-48 object-cover rounded"
            />
          </div>
        </div>
      )}

      {activeTab === "best-seller" && (
        <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
          <div className="flex flex-col gap-3">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Water-purifier-Home-appliances.webp"
              className="w-full h-48 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Air-purifier-Home-appliances.webp"
              className="w-full h-48 object-cover rounded"
            />
          </div>
          <div className="col-span-2">
            <img
                           onClick={() => navigate("/laptop_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Healthy-Home-Appliances-web.webp"
    className="w-full h-48 md:h-99 lg:h-98 object-cover rounded"
            />
          </div>
          <div className="flex flex-col gap-3">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Vaccum-cleaner-Home-appliances.webp"
              className="w-full h-48 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Washing-machine-Home-appliances.webp"
              className="w-full h-48 object-cover rounded"
            />
          </div>
        </div>
      )}

      {activeTab === "5g-mobiles" && (
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          <div>
            <img
                           onClick={() => navigate("/laptop_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Air-conditioner-web.webp"
            className="w-full h-48 md:h-99 lg:h-94 object-cover rounded"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Split-Ac.webp"
              className="w-full h-40 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/window-AC.webp"
              className="w-full h-40 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Inverter-WEB.webp"
              className="w-full h-40 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/non-inverter-ac.webp"
              className="w-full h-40 object-cover rounded"
            />
          </div>
        </div>
      )}

      {activeTab === "accessories" && (
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          <div className="grid grid-cols-2 gap-3">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Irons-web.webp"
              className="w-full h-40 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Water-Dispenser-web.webp"
              className="w-full h-40 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/GEYSER.webp"
              className="w-full h-40 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Stabilizer-web.webp"
              className="w-full h-40 object-cover rounded"
            />
          </div>
          <div>
            <img
                           onClick={() => navigate("/laptop_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Small-Appliances-web.webp"
    className="w-full h-48 md:h-82 lg:h-98 object-cover rounded"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Home_Product;
