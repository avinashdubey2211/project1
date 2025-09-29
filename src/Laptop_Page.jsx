

// import React, { useState } from 'react'

// const Laptop_Page = () => {
//   const [activeTab, setActiveTab] = useState('iPad & Tablets'); // default section

//   return (
//     <div className='w-full h-full gap-3'>
//       {/* Navbar */}
//       <div className="w-full flex items-center justify-between h-full mt-4 mb-6 px-8">
//         <p className="text-[#e7640d] text-2xl font-bold">Laptops & Accessories</p>

//         <div className="flex items-center gap-6 text-sm">
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === ' Best Laptops' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('Best Laptops')}
//           >
//            Best Laptops
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'Desktop Pc' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('Desktop Pc')}
//           >
//             Desktop Pc
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'iPad & Tablets' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('iPad & Tablets')}
//           >
//           iPad & Tablets
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'accessories' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('accessories')}
//           >
//             Accessories
//           </p>
//         </div>
//       </div>

//       {/* Sections */}
//       {activeTab === 'iPad & Tablets' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[25%] flex flex-col gap-3 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Ipad-WEB.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Ipad-air.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Work-play-learn-All-on-one-Device.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[25%] flex flex-col gap-4 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/apple-ipad-pro-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Tablets-Web.webp" className='w-full h-48 object-cover'/>
//           </div>
//         </div>
//       )}

//       {activeTab === 'Best Laptops' && (
//          <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[25%] flex flex-col gap-3 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Macbooks-2608801.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Gaming-Laptop-2608815.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Macbook-Air-M4-Best-Laptop.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[25%] flex flex-col gap-4 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=300,height=170,quality=75/pageimg/2-in-1-laptop-w.png" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Windows-Laptop-2608843.webp" className='w-full h-48 object-cover'/>
//           </div>
//         </div>
//       )}

//       {activeTab === 'Desktop Pc' && (
//        <div className='w-full h-full p-4'>
//         <img src="https://img-prd-pim.poorvika.com/pageimg/All-in-one-PC-available-at-poorvika-67b4872105750.webp" className='w-full h-65 object-cover'/>
//        </div>
//       )}

//       {activeTab === 'accessories' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[50%] gap-3 float-left h-full p-4 grid grid-cols-2'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/printers-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/mouse-keyboards.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Charger-adapters-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Storage-devices-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/mobiles-accessories-mob.webp" className='w-full h-99 object-cover'/>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default Laptop_Page
// import React, { useState } from 'react'
// import { useNavigate } from "react-router-dom";


// const Laptop_Page = () => {
//   const [activeTab, setActiveTab] = useState('iPad & Tablets'); 
//       const navigate = useNavigate();
  

//   return (
//     <div className="w-full h-full px-4 md:px-8">
//       {/* Navbar */}
//       <div className="w-full flex flex-col md:flex-row md:items-center md:justify-between mt-4 mb-6 gap-3">
//         <p className="text-[#e7640d] text-xl md:text-2xl font-bold">
//           Laptops & Accessories
//         </p>

//         <div className="flex flex-wrap md:flex-nowrap items-center gap-3 md:gap-6 text-sm">
//           <p
//             className={`font-semibold cursor-pointer ${
//               activeTab === 'Best Laptops' ? 'text-[#e7640d]' : ''
//             }`}
//             onClick={() => setActiveTab('Best Laptops')}
//           >
//             Best Laptops
//           </p>
//           |
//           <p
//             className={`font-semibold cursor-pointer ${
//               activeTab === 'Desktop Pc' ? 'text-[#e7640d]' : ''
//             }`}
//             onClick={() => setActiveTab('Desktop Pc')}
//           >
//             Desktop Pc
//           </p>
//           |
//           <p
//             className={`font-semibold cursor-pointer ${
//               activeTab === 'iPad & Tablets' ? 'text-[#e7640d]' : ''
//             }`}
//             onClick={() => setActiveTab('iPad & Tablets')}
//           >
//             iPad & Tablets
//           </p>
//           |
//           <p
//             className={`font-semibold cursor-pointer ${
//               activeTab === 'accessories' ? 'text-[#e7640d]' : ''
//             }`}
//             onClick={() => setActiveTab('accessories')}
//           >
//             Accessories
//           </p>
//         </div>
//       </div>

//       {/* Sections */}
//       {activeTab === 'iPad & Tablets' && (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div className="flex flex-col gap-3">
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Ipad-WEB.webp"
//               className="w-full h-48 object-cover rounded"
//             />
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Ipad-air.webp"
//               className="w-full h-48 object-cover rounded"
//             />
//           </div>

//           <div className="flex flex-col gap-4">
//             <img
//                           onClick={() => navigate("/laptop_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Work-play-learn-All-on-one-Device.webp"
//     className="w-full h-48 md:h-72 lg:h-98 object-cover rounded"
//             />
//           </div>

//           <div className="flex flex-col gap-4">
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/apple-ipad-pro-web.webp"
//               className="w-full h-48 object-cover rounded"
//             />
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Tablets-Web.webp"
//               className="w-full h-48 object-cover rounded"
//             />
//           </div>
//         </div>
//       )}

//       {activeTab === 'Best Laptops' && (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div className="flex flex-col gap-3">
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Macbooks-2608801.webp"
//               className="w-full h-48 object-cover rounded"
//             />
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Gaming-Laptop-2608815.webp"
//               className="w-full h-48 object-cover rounded"
//             />
//           </div>

//           <div className="flex flex-col gap-4">
//             <img
//                 onClick={() => navigate("/laptop_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Macbook-Air-M4-Best-Laptop.webp"
//     className="w-full h-48 md:h-72 lg:h-98 object-cover rounded"
//             />
//           </div>

//           <div className="flex flex-col gap-4">
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=300,height=170,quality=75/pageimg/2-in-1-laptop-w.png"
//               className="w-full h-48 object-cover rounded"
//             />
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Windows-Laptop-2608843.webp"
//               className="w-full h-48 object-cover rounded"
//             />
//           </div>
//         </div>
//       )}

//       {activeTab === 'Desktop Pc' && (
//         <div className="w-full h-full p-2 md:p-4">
//           <img
//               onClick={() => navigate("/laptop_all")}

//             src="https://img-prd-pim.poorvika.com/pageimg/All-in-one-PC-available-at-poorvika-67b4872105750.webp"
//     className="w-full h-48 md:h-72 lg:h-98 object-cover rounded"
//           />
//         </div>
//       )}

//       {activeTab === 'accessories' && (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div className="grid grid-cols-2 gap-3">
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/printers-web.webp"
//               className="w-full h-40 md:h-48 object-cover rounded"
//             />
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/mouse-keyboards.webp"
//               className="w-full h-40 md:h-48 object-cover rounded"
//             />
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Charger-adapters-web.webp"
//               className="w-full h-40 md:h-48 object-cover rounded"
//             />
//             <img
//                             onClick={() => navigate("/mobile_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Storage-devices-web.webp"
//               className="w-full h-40 md:h-48 object-cover rounded"
//             />
//           </div>

//           <div className="flex flex-col gap-4">
//             <img
//                onClick={() => navigate("/laptop_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/mobiles-accessories-mob.webp"
//     className="w-full h-48 md:h-72 lg:h-98 object-cover rounded"
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default Laptop_Page
import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

const Laptop_Page = () => {
  const [activeTab, setActiveTab] = useState('iPad & Tablets'); 
  const navigate = useNavigate();

  return (
    <div className="w-full h-full px-4 ">
      {/* Navbar */}
      <div className="w-full flex flex-col md:flex-row md:items-center md:text-sm md:justify-between mt-4 mb-6 gap-3">
        <p className="text-[#e7640d] text-xl md:text-2xl font-bold">
          Laptops & Accessories
        </p>

        <div className="flex flex-wrap md:flex-nowrap items-center gap-3 md:gap-6 md:text-xs lg:text-sm">
          {['Best Laptops', 'Desktop Pc', 'iPad & Tablets', 'accessories'].map((tab) => (
            <p
              key={tab}
              className={`font-semibold cursor-pointer ${
                activeTab === tab ? 'text-[#e7640d]' : ''
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </p>
          ))}
        </div>
      </div>

      {/* Sections */}
      {/* {activeTab === 'iPad & Tablets' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ">
          <div className="flex flex-col gap-3">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Ipad-WEB.webp"
              className="w-full h-36 md:h-44 lg:h-48  object-cover rounded"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Ipad-air.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
          </div>

          <div className="flex flex-col gap-4">
            <img
              onClick={() => navigate("/laptop_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Work-play-learn-All-on-one-Device.webp"
              className="w-full h-48 md:h-90 lg:h-96 object-cover rounded"
            />
          </div>

          <div className="flex flex-col gap-4">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/apple-ipad-pro-web.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Tablets-Web.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
          </div>
        </div>
      )} */}
   {activeTab === 'iPad & Tablets' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="grid grid-cols-2 gap-3">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Ipad-WEB.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Ipad-air.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/apple-ipad-pro-web.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Tablets-Web.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
          </div>

          <div className="flex flex-col gap-4">
            <img
              onClick={() => navigate("/laptop_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Work-play-learn-All-on-one-Device.webp"
              className="w-full h-48 md:h-90 lg:h-96 object-cover rounded"
            />
          </div>
        </div>
      )}
      {activeTab === 'Best Laptops' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-3 w-full  ">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Macbooks-2608801.webp"
              className="w-full lg:w-98 h-36 md:h-44 lg:h-48 object-cover rounded"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Gaming-Laptop-2608815.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
          </div>

          <div className="flex flex-col gap-4 w-full  ">
            <img
              onClick={() => navigate("/laptop_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Macbook-Air-M4-Best-Laptop.webp"
              className="w-full h-48 md:h-90 lg:h-96 object-cover rounded"
            />
          </div>

          <div className="flex flex-col gap-4 w-full  ">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=300,height=170,quality=75/pageimg/2-in-1-laptop-w.png"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Windows-Laptop-2608843.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
          </div>
        </div>
      )}

      {activeTab === 'Desktop Pc' && (
        <div className="w-full h-full p-2 md:p-4">
          <img
            onClick={() => navigate("/laptop_all")}
            src="https://img-prd-pim.poorvika.com/pageimg/All-in-one-PC-available-at-poorvika-67b4872105750.webp"
            className="w-full h-48 md:h-90 lg:h-96 object-cover rounded"
          />
        </div>
      )}

      {activeTab === 'accessories' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="grid grid-cols-2 gap-3">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/printers-web.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/mouse-keyboards.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Charger-adapters-web.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Storage-devices-web.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded"
            />
          </div>

          <div className="flex flex-col gap-4">
            <img
              onClick={() => navigate("/laptop_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/mobiles-accessories-mob.webp"
              className="w-full h-48 md:h-90 lg:h-96 object-cover rounded"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Laptop_Page;
