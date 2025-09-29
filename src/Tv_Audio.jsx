// // import React from 'react'

// // const Tv_Audio = () => {
// //   return (
// //     <div>Tv_Audio</div>
// //   )
// // }

// // export default Tv_Audio
// import React, { useState } from 'react'

// const Tv_Audio = () => {
//   const [activeTab, setActiveTab] = useState('top-brands'); // default section

//   return (
//     <div className='w-full h-full gap-3'>
//       {/* Navbar */}
//       <div className="w-full flex items-center justify-between h-full mt-4 mb-6 px-8">
//         <p className="text-[#e7640d] text-2xl font-bold">Tv_Audio</p>

//         <div className="flex items-center gap-6 text-sm">
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'best-seller' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('best-seller')}
//           >
//         All categories
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === '5g-mobiles' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('5g-mobiles')}
//           >
//             TV
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'top-brands' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('top-brands')}
//           >
//            Audio
//           </p>|
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'accessories' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('accessories')}
//           >
//            Entertainment
//           </p>
//         </div>
//       </div>

//       {/* Sections */}
//       {activeTab === 'top-brands' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[50%] gap-3 float-left h-full p-4 grid grid-cols-2'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/party-speakers-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Bluetooth-speaker-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Sound-bar-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/headphone-and-Headsets-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/premium-sound-web.webp" className='w-full h-99 object-cover'/>
//           </div>
//         </div>
//       )}

//       {activeTab === 'best-seller' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//              <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Experience-the-latest-in-sound-innovation.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[50%] gap-3 float-left h-full p-4 grid grid-cols-2'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Smart-tvs-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Entertainment-web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Audio-Device-Web.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Tv-accessories-Web.webp" className='w-full h-48 object-cover'/>
//           </div>
     
//         </div>
//       )}

//       {activeTab === '5g-mobiles' && (
//        <div className='w-full h-full gap-3 mt-4 mb-6'>
//           <div className='w-[25%] flex flex-col gap-3 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/led.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Oled-web.webp" className='w-full h-48 object-cover'/>
//           </div>
//           <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/smart-tv-Web.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[25%] flex flex-col gap-4 float-left h-full p-4 '>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/qled.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/qned.webp" className='w-full h-48 object-cover'/>
//           </div>
//         </div>
//       )}

//       {activeTab === 'accessories' && (
//         <div className='w-full h-full gap-3 mt-4 mb-6'>
//          <div className='flex flex-col gap-4 w-[50%] float-left h-[480px] p-4'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/Stream-play.webp" className='w-full h-99 object-cover'/>
//           </div>
//           <div className='w-[50%] gap-3 float-left h-full p-4 grid grid-cols-2'>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/CONSOLES-w.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/GAMES.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/CONTROLLERS.webp" className='w-full h-48 object-cover'/>
//             <img src="https://img-prd-pim.poorvika.com/pageimg/STREAMING-DEVICES.webp" className='w-full h-48 object-cover'/>
//           </div>
         
//         </div>
//       )}
//     </div>
//   )
// }

// export default Tv_Audio
import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";



const Tv_Audio = () => {
  const [activeTab, setActiveTab] = useState('top-brands'); 
      const navigate = useNavigate();


  return (
    <div className='w-full h-full gap-3'>
      {/* Navbar */}
      <div className="w-full flex flex-wrap items-center justify-between h-full mt-4 mb-6 px-4 sm:px-8">
        <p className="text-[#e7640d] text-xl sm:text-2xl font-bold">Tv_Audio</p>

        <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm mt-2 sm:mt-0">
          {[
            { key: 'best-seller', label: 'All categories' },
            { key: '5g-mobiles', label: 'TV' },
            { key: 'top-brands', label: 'Audio' },
            { key: 'accessories', label: 'Entertainment' },
          ].map(({ key, label }) => (
            <p
              key={key}
              className={`font-semibold cursor-pointer ${
                activeTab === key ? 'text-[#e7640d]' : ''
              }`}
              onClick={() => setActiveTab(key)}
            >
              {label}
            </p>
          ))}
        </div>
      </div>

      {/* Sections */}
      {activeTab === 'top-brands' && (
        <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-4 p-4'>
          {/* Left */}
          <div className='grid grid-cols-2 gap-4'>
            <img 
                            onClick={() => navigate("/mobile_all")}

            src="https://img-prd-pim.poorvika.com/pageimg/party-speakers-web.webp" className='w-full h-38 sm:h-48 object-cover'/>
            <img
                            onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/Bluetooth-speaker-web.webp" className='w-full h-38 sm:h-48 object-cover'/>
            <img 
                            onClick={() => navigate("/mobile_all")}

            src="https://img-prd-pim.poorvika.com/pageimg/Sound-bar-web.webp" className='w-full h-38 sm:h-48 object-cover'/>
            <img                onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/headphone-and-Headsets-web.webp" className='w-full h-38 sm:h-48 object-cover'/>
          </div>
          {/* Right */}
          <div className='flex flex-col'>
            <img 
                                      onClick={() => navigate("/laptop_all")}
                   src="https://img-prd-pim.poorvika.com/pageimg/premium-sound-web.webp"
    className="w-full h-48 md:h-99 lg:h-98 object-cover rounded"
              
             />
          </div>
        </div>
      )}

      {activeTab === 'best-seller' && (
        <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-4 p-4'>
          <div className='flex flex-col'>
            <img 
             onClick={() => navigate("/laptop_all")}

            src="https://img-prd-pim.poorvika.com/pageimg/Experience-the-latest-in-sound-innovation.webp" 
            className="w-full h-48 md:h-99 lg:h-98 object-cover rounded"
                 
            />
          </div>
          <div className='grid grid-cols-2 gap-4'>
            <img
                            onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/Smart-tvs-web.webp" className='w-full h-38 sm:h-48 object-cover'/>
            <img
                            onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/Entertainment-web.webp" className='w-full h-40 sm:h-48 object-cover'/>
            <img
                            onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/Audio-Device-Web.webp" className='w-full h-40 sm:h-48 object-cover'/>
            <img
                            onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/Tv-accessories-Web.webp" className='w-full h-40 sm:h-48 object-cover'/>
          </div>
        </div>
      )}

      {activeTab === '5g-mobiles' && (
        <div className='w-full grid grid-cols-1 md:grid-cols-4 gap-4 p-4'>
          <div className='flex flex-col gap-3'>
            <img                onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/led.webp" className='w-full h-40 sm:h-48 object-cover'/>
            <img                onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/Oled-web.webp" className='w-full h-40 sm:h-48 object-cover'/>
          </div>
          <div className='col-span-2 flex'>
            <img 
               onClick={() => navigate("/laptop_all")}

            src="https://img-prd-pim.poorvika.com/pageimg/smart-tv-Web.webp" className='w-full h-60 sm:h-96 md:h-99 object-cover'/>
          </div>
          <div className='flex flex-col gap-3'>
            <img
                            onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/qled.webp" className='w-full h-40 sm:h-48 object-cover'/>
            <img
                            onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/qned.webp" className='w-full h-40 sm:h-48 object-cover'/>
          </div>
        </div>
      )}

      {activeTab === 'accessories' && (
        <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-4 p-4'>
          <div className='flex flex-col'>
            <img
               onClick={() => navigate("/laptop_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/Stream-play.webp" 
    className="w-full h-48 md:h-99 lg:h-98 object-cover rounded"
              
            />
          </div>
          <div className='grid grid-cols-2 gap-4'>
            <img 
                            onClick={() => navigate("/mobile_all")}

            src="https://img-prd-pim.poorvika.com/pageimg/CONSOLES-w.webp" className='w-full h-40 sm:h-48 object-cover'/>
            <img 
                            onClick={() => navigate("/mobile_all")}

            src="https://img-prd-pim.poorvika.com/pageimg/GAMES.webp" className='w-full h-40 sm:h-48 object-cover'/>
            <img
                            onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/CONTROLLERS.webp" className='w-full h-40 sm:h-48 object-cover'/>
            <img
                            onClick={() => navigate("/mobile_all")}

             src="https://img-prd-pim.poorvika.com/pageimg/STREAMING-DEVICES.webp" className='w-full h-40 sm:h-48 object-cover'/>
          </div>
        </div>
      )}
    </div>
  )
}

export default Tv_Audio
