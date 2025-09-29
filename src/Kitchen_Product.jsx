
// import React, { useState } from 'react'

// const Kitchen_Product = () => {
//   const [activeTab, setActiveTab] = useState('Steam cookers'); 

//   return (
//     <div className='w-full h-[87vh]   gap-3   flex flex-col'>
//       {/* Navbar */}
//       <div className="w-full flex items-center justify-between h-full mt-4 mb-6 px-8">
//         <p className="text-[#e7640d] text-2xl font-bold">Kitchen Appliances</p>

//         <div className="flex items-center gap-6 text-sm">
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'All categories' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('All categories')}
//           >
//            All categories
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === '5g-mobiles' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('Kitchen Grinders')}
//           >
//            Kitchen Grinders
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'Cookwares' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('Cookwares')}
//           >
//            Cookwares
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'Steam cookers' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('Steam cookers')}
//           >
//            Steam cookers
//           </p>
//              <p
//             className={`font-semibold cursor-pointer ${activeTab === 'Oven & Cooktops' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('Oven & Cooktops')}
//           >
//          Oven & Cooktops   </p>|
//         </div>
//       </div>

//       {/* Sections */}
//       {activeTab === 'Cookwares' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[25%] flex flex-col gap-3 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Fry-pans-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Tawas-KA-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Premium-cookware-KA-web.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[25%] flex flex-col gap-4 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Paniyarakal-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Appachatty-KA-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//         </div>
//       )}

//       {activeTab === 'All categories' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[50%] gap-3 float-left h-full p-4 grid grid-cols-2'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Chimney-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Coffee-Makers-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Electic-Kettle-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Induction-cook-top-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Kitchen-appliances-new-60-off-web.webp" className='w-full h-99 object-cover'/>
//           </div>
//         </div>
//       )}

//       {activeTab === 'Kitchen Grinders' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Mixer-KA-web.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[50%] gap-3 float-left h-full p-4 grid grid-cols-2'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Food-Processor-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Wet-grinder-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Blender-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Juicers-KA-web.webp" className='w-full h-48 object-cover'/>
//           </div>
        
//         </div>
//       )}

//       {activeTab === 'Steam cookers' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[50%] gap-3 float-left h-full p-4 grid grid-cols-2'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Pressure-cooker-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Electric-cooker-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Egg-boiler-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Idy-maker-KA-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Healthier-life-KA-web.webp" className='w-full h-99 object-cover'/>
//           </div>
//         </div>
//       )}
//           {activeTab === 'Oven & Cooktops' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[25%] flex flex-col gap-3 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/OTG-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/HOBS-KA-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Kitchen-appliances-Web.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[25%] flex flex-col gap-4 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Convection-KA-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Gas-stoves-KA-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default Kitchen_Product
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Kitchen_Product = () => {
  const [activeTab, setActiveTab] = useState("Steam cookers");
    const navigate = useNavigate();


  const tabs = [
    "All categories",
    "Kitchen Grinders",
    "Cookwares",
    "Steam cookers",
    "Oven & Cooktops",
  ];

  return (
    <div className="w-full min-h-[64vh]  flex flex-col">
      {/* Navbar */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between mt-4 mb-6 px-4 md:px-8">
        <p className="text-[#e7640d] text-xl md:text-2xl font-bold mb-3 md:mb-0">
          Kitchen Appliances
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm md:gap-6">
          {tabs.map((tab) => (
            <p
              key={tab}
              className={`font-semibold cursor-pointer ${
                activeTab === tab ? "text-[#e7640d]" : "text-gray-700"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </p>
          ))}
        </div>
      </div>

      {/* Sections */}
      {activeTab === "Cookwares" && (
        <div className="w-full flex flex-col md:flex-row gap-4 px-4">
          <div className="flex-1 flex flex-col gap-3">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Fry-pans-KA-web.webp"
              className="w-full h-48 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Tawas-KA-web.webp"
              className="w-full h-48 object-cover rounded"
            />
          </div>
          <div className="flex-1">
            <img
              onClick={() => navigate("/laptop_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Premium-cookware-KA-web.webp"
              className="w-full h-full object-cover rounded"
            />
          </div>
          <div className="flex-1 flex flex-col gap-3">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Paniyarakal-KA-web.webp"
              className="w-full h-48 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Appachatty-KA-web.webp"
              className="w-full h-48 object-cover rounded"
            />
          </div>
        </div>
      )}

      {activeTab === "All categories" && (
        <div className="w-full flex flex-col md:flex-row gap-4 px-4">
          <div className="grid grid-cols-2 gap-3 flex-1">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Chimney-KA-web.webp"
              className="w-full h-45 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Coffee-Makers-web.webp"
              className="w-full h-45 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Electic-Kettle-web.webp"
              className="w-full h-45 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Induction-cook-top-web.webp"
              className="w-full h-45 object-cover rounded"
            />
          </div>
          <div className="flex-1">
            <img
               onClick={() => navigate("/laptop_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Kitchen-appliances-new-60-off-web.webp"
              className="w-full h-93 object-cover rounded"
            />
          </div>
        </div>
      )}

      {activeTab === "Kitchen Grinders" && (
        <div className="w-full flex flex-col md:flex-row gap-4 px-4">
          <div className="flex-1">
            <img
                          onClick={() => navigate("/laptop_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Mixer-KA-web.webp"
              className="w-full h-full object-cover rounded"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 flex-1">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Food-Processor-KA-web.webp"
              className="w-full h-45  object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Wet-grinder-KA-web.webp"
              className="w-full h-45  object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Blender-KA-web.webp"
              className="w-full h-45  object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Juicers-KA-web.webp"
              className="w-full h-45  object-cover rounded"
            />
          </div>
        </div>
      )}

      {activeTab === "Steam cookers" && (
        <div className="w-full flex flex-col md:flex-row gap-4 px-4">
          <div className="grid grid-cols-2 gap-3 flex-1">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Pressure-cooker-KA-web.webp"
              className="w-full h-45 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Electric-cooker-KA-web.webp"
              className="w-full h-45 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Egg-boiler-KA-web.webp"
              className="w-full h-45 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Idy-maker-KA-web.webp"
              className="w-full h-45 object-cover rounded"
            />
          </div>
          <div className="flex-1">
            <img
                          onClick={() => navigate("/laptop_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Healthier-life-KA-web.webp"
              className="w-full h-full object-cover rounded"
            />
          </div>
        </div>
      )}

      {activeTab === "Oven & Cooktops" && (
        <div className="w-full flex flex-col md:flex-row gap-4 px-4">
          <div className="flex-1 flex flex-col gap-3">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/OTG-KA-web.webp"
              className="w-full h-40 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/HOBS-KA-web.webp"
              className="w-full h-40 object-cover rounded"
            />
          </div>
          <div className="flex-1">
            <img
                          onClick={() => navigate("/laptop_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Kitchen-appliances-Web.webp"
              className="w-full h-full object-cover rounded"
            />
          </div>
          <div className="flex-1 flex flex-col gap-3">
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Convection-KA-web.webp"
              className="w-full h-40 object-cover rounded"
            />
            <img
                            onClick={() => navigate("/mobile_all")}

              src="https://img-prd-pim.poorvika.com/pageimg/Gas-stoves-KA-web.webp"
              className="w-full h-40 object-cover rounded"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Kitchen_Product;
