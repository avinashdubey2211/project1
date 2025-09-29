// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Phone_page = () => {
//       const navigate = useNavigate();

//   const [activeTab, setActiveTab] = useState("top-brands"); // default section

//   return (
//     <div className="w-full h-full gap-3">
//       {/* Navbar */}
//       <div className="w-full flex flex-col md:flex-row md:items-center md:justify-between mt-4 mb-6 px-4 md:px-8">
//         <p className="text-[#e7640d] text-xl md:text-2xl font-bold mb-3 md:mb-0">
//           Mobiles & Accessories
//         </p>

//         <div className="flex flex-wrap items-center gap-4 text-sm md:gap-6">
//           {["best-seller", "5g-mobiles", "top-brands", "accessories"].map(
//             (tab) => (
//               <p
//                 key={tab}
//                 className={`font-semibold cursor-pointer ${
//                   activeTab === tab ? "text-[#e7640d]" : ""
//                 }`}
//                 onClick={() => setActiveTab(tab)}
//               >
//                 {tab
//                   .replace("-", " ")
//                   .replace(/\b\w/g, (c) => c.toUpperCase())}
//               </p>
//             )
//           )}
//         </div>
//       </div>

//       {/* Sections */}
//       {activeTab === "top-brands" && (
//         <div className="w-full flex flex-col md:flex-row gap-4 mt-4 mb-6">
//           {/* Left */}
//           <div className="w-full md:w-1/4 flex flex-col gap-3 p-2">
//             <img
//                 onClick={() => navigate("/mobile_all")}
//               src="https://img-prd-pim.poorvika.com/pageimg/Vivo-Web-view.webp"
//               className="w-full h-40 md:h-48 object-cover rounded-lg"
//             />
//             <img
//                 onClick={() => navigate("/mobile_all")}
//               src="https://img-prd-pim.poorvika.com/pageimg/Samsung-Web-view.webp"
//               className="w-full h-40 md:h-48 object-cover rounded-lg"
//             />
//           </div>
//           {/* Middle */}
//           <div className="w-full md:w-2/4 flex flex-col p-2">
//             <img
//               onClick={() => navigate("/laptop_all")}

//               src="https://img-prd-pim.poorvika.com/pageimg/Samsung-S25-banner.webp"
//               className="w-full h-48 md:h-96 object-cover rounded-lg"
//             />
//           </div>
            
//           {/* Right */}
//           <div className="w-full md:w-1/4 flex flex-col gap-3 p-2">
//             <img
//                 onClick={() => navigate("/mobile_all")}
//               src="https://img-prd-pim.poorvika.com/pageimg/Oppo-Web-vieW.webp"
//               className="w-full h-40 md:h-48 object-cover rounded-lg"
//             />
//             <img
//                 onClick={() => navigate("/mobile_all")}
//               src="https://img-prd-pim.poorvika.com/pageimg/Nothing-web-vieW.webp"
//               className="w-full h-40 md:h-48 object-cover rounded-lg"
//             />
//           </div>
//         </div>
//       )}

//       {activeTab === "best-seller" && (
//         <div className="w-full flex flex-col md:flex-row gap-4 mt-4 mb-6">
//           {/* Left grid */}
//           <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 p-2">
//             <img 
//              onClick={() => navigate("/mobile_all")}

//             src="https://img-prd-pim.poorvika.com/pageimg/iphone-Web-view.webp" className="w-full h-40 object-cover rounded-lg" />
//             <img
//                 onClick={() => navigate("/mobile_all")}
//              src="https://img-prd-pim.poorvika.com/pageimg/Galaxy-Ai-phones-Web.webp" className="w-full h-40 object-cover rounded-lg" />
//             <img
//                 onClick={() => navigate("/mobile_all")}
//              src="https://img-prd-pim.poorvika.com/pageimg/Smart-phones-Web.webp" className="w-full h-40 object-cover rounded-lg" />
//             <img
//                 onClick={() => navigate("/mobile_all")}
//              src="https://img-prd-pim.poorvika.com/pageimg/Mobile-Accessories-WEB.webp" className="w-full h-40 object-cover rounded-lg" />
//           </div>
//           {/* Right */}
//           <div className="w-full md:w-1/2 flex flex-col p-2">
//             <img 
//                           onClick={() => navigate("/laptop_all")}

//             src="https://img-prd-pim.poorvika.com/pageimg/Samsung-S25-banner.webp" className="w-full h-48 md:h-96 object-cover rounded-lg" />
//           </div>
//         </div>
//       )}

//       {activeTab === "5g-mobiles" && (
//         <div className="w-full flex flex-col md:flex-row gap-4 mt-4 mb-6">
//           {/* Left grid */}
//           <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 p-2">
//             <img
//     onClick={() => navigate("/mobile_all")}
//              src="https://img-prd-pim.poorvika.com/pageimg/Oppo-f29-pro-5g-shop-now-mobiles-W.webp" className="w-full h-40 object-cover rounded-lg" />
//             <img
//     onClick={() => navigate("/mobile_all")}
//              src="https://img-prd-pim.poorvika.com/pageimg/OnePlus-13s-5G-shop-now-mobiles-W.webp" className="w-full h-40 object-cover rounded-lg" />
//             <img 
//     onClick={() => navigate("/mobile_all")}
//             src="https://img-prd-pim.poorvika.com/pageimg/Realme-GT-7-5G-Shop-Now-Mobiles-W.webp" className="w-full h-40 object-cover rounded-lg" />
//             <img
//     onClick={() => navigate("/mobile_all")}
//              src="https://img-prd-pim.poorvika.com/pageimg/Vivo-V60-5G-Pre-Book-Mobiles-w.webp" className="w-full h-40 object-cover rounded-lg" />
//           </div>
//           {/* Right */}
//           <div className="w-full md:w-1/2 flex flex-col p-2">
//             <img 
//                           onClick={() => navigate("/laptop_all")}

//             src="https://img-prd-pim.poorvika.com/pageimg/Vivo-X200-FE-co-engineered-with-zeiss-image-pro-packed.webp" className="w-full h-48 md:h-96 object-cover rounded-lg" />
//           </div>
//         </div>
//       )}

//       {activeTab === "accessories" && (
//         <div className="w-full flex flex-col md:flex-row gap-4 mt-4 mb-6">
//           {/* Left grid */}
//           <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 p-2">
//             <img 
//                 onClick={() => navigate("/mobile_all")}
//             src="https://img-prd-pim.poorvika.com/pageimg/Chargers-Web.webp" className="w-full h-40 object-cover rounded-lg" />
//             <img
//                 onClick={() => navigate("/mobile_all")}
//              src="https://img-prd-pim.poorvika.com/pageimg/Headphones-headsets-web.webp" className="w-full h-40 object-cover rounded-lg" />
//             <img
//                 onClick={() => navigate("/mobile_all")}
//              src="https://img-prd-pim.poorvika.com/pageimg/Bluetooth-Speakers-Web.webp" className="w-full h-40 object-cover rounded-lg" />
//             <img 
//                 onClick={() => navigate("/mobile_all")}
//             src="https://img-prd-pim.poorvika.com/pageimg/Case-Covers.webp" className="w-full h-40 object-cover rounded-lg" />
//           </div>
//           {/* Right */}
//           <div className="w-full md:w-1/2 flex flex-col p-2">
//             <img 
//                           onClick={() => navigate("/laptop_all")}

//             src="https://img-prd-pim.poorvika.com/pageimg/mobiles-accessories-mob.webp" className="w-full h-48 md:h-96 object-cover rounded-lg" />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Phone_page;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Phone_page = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("top-brands"); // default section

  return (
    <div className="w-full h-full gap-3">
      {/* Navbar */}
      <div className="w-full flex flex-col md:flex-row md:items-center md:justify-between mt-4 mb-6 px-4 md:px-8">
        <p className="text-[#e7640d] text-xl md:text-2xl font-bold mb-3 md:mb-0">
          Mobiles & Accessories
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm md:gap-6">
          {["best-seller", "5g-mobiles", "top-brands", "accessories"].map(
            (tab) => (
              <p
                key={tab}
                className={`font-semibold cursor-pointer ${
                  activeTab === tab ? "text-[#e7640d]" : ""
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab
                  .replace("-", " ")
                  .replace(/\b\w/g, (c) => c.toUpperCase())}
              </p>
            )
          )}
        </div>
      </div>

      {/* Sections */}
      {activeTab === "top-brands" && (
        <div className="w-full flex flex-col md:flex-row gap-4 mt-4 mb-6">
          {/* Left */}
          <div className="w-full md:w-1/4 flex flex-col gap-3 p-2">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Vivo-Web-view.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Samsung-Web-view.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded-lg"
            />
          </div>
          {/* Middle */}
          <div className="w-full md:w-2/4  flex flex-col p-2">
            <img
              onClick={() => navigate("/laptop_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Samsung-S25-banner.webp"
              className="w-full h-48 md:h-90 lg:h-98 object-cover rounded-lg"
            />
          </div>
          {/* Right */}
          <div className="w-full md:w-1/4 flex flex-col gap-3 p-2">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Oppo-Web-vieW.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Nothing-web-vieW.webp"
              className="w-full h-36 md:h-44 lg:h-48 object-cover rounded-lg"
            />
          </div>
        </div>
      )}

      {activeTab === "best-seller" && (
        <div className="w-full flex flex-col md:flex-row gap-4 mt-4 mb-6">
          {/* Left grid */}
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 p-2">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/iphone-Web-view.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Galaxy-Ai-phones-Web.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Smart-phones-Web.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Mobile-Accessories-WEB.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
          </div>
          {/* Right */}
          <div className="w-full md:w-1/2 flex flex-col p-2">
            <img
              onClick={() => navigate("/laptop_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Samsung-S25-banner.webp"
              className="w-full h-48 md:h-90 lg:h-86 object-cover rounded-lg"
            />
          </div>
        </div>
      )}

      {activeTab === "5g-mobiles" && (
        <div className="w-full flex flex-col md:flex-row gap-4 mt-4 mb-6">
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 p-2">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Oppo-f29-pro-5g-shop-now-mobiles-W.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/OnePlus-13s-5G-shop-now-mobiles-W.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Realme-GT-7-5G-Shop-Now-Mobiles-W.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Vivo-V60-5G-Pre-Book-Mobiles-w.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
          </div>
          <div className="w-full md:w-1/2 flex flex-col p-2">
            <img
              onClick={() => navigate("/laptop_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Vivo-X200-FE-co-engineered-with-zeiss-image-pro-packed.webp"
              className="w-full h-48 md:h-90 lg:h-86 object-cover rounded-lg"
            />
          </div>
        </div>
      )}

      {activeTab === "accessories" && (
        <div className="w-full flex flex-col md:flex-row gap-4 mt-4 mb-6">
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 p-2">
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Chargers-Web.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Headphones-headsets-web.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Bluetooth-Speakers-Web.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
            <img
              onClick={() => navigate("/mobile_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/Case-Covers.webp"
              className="w-full h-36 md:h-44 lg:h-40 object-cover rounded-lg"
            />
          </div>
          <div className="w-full md:w-1/2 flex flex-col p-2">
            <img
              onClick={() => navigate("/laptop_all")}
              src="https://img-prd-pim.poorvika.com/pageimg/mobiles-accessories-mob.webp"
              className="w-full h-48 md:h-90 lg:h-86 object-cover rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Phone_page;
