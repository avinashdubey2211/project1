
// // import React, { useState } from "react";

// // export default function Header() {
// //   const [openMenu, setOpenMenu] = useState(null);

// //   const toggleMenu = (menu) => {
// //     setOpenMenu(openMenu === menu ? null : menu);
// //   };

// //   // Reusable Mega Menu
// // const MegaMenu = ({ menuKey, col1, col2, col3, col4, img }) =>
// //   openMenu === menuKey && (
// //     <div
//       // className="
//       //   fixed top-[60%] left-1/2 
//       //   transform -translate-x-1/2 -translate-y-1/2
//       //   w-[80vw] max-w-5xl min-h-[70vh]
//       //   bg-white shadow-xl border border-gray-200 p-8 rounded-lg
//       //   grid grid-cols-5 gap-10 z-50
//       // "
// //     >
// //         {/* Column 1 */}
// //         <div>
// //           <h3 className="text-orange-500 font-bold text-base mb-4">{col1.title}</h3>
// //           <ul className="space-y-2 text-gray-700 text-sm leading-relaxed">
// //             {col1.items.map((item, i) => (
// //               <li key={i} className="hover:text-orange-500 cursor-pointer">{item}</li>
// //             ))}
// //           </ul>
// //         </div>

// //         {/* Column 2 */}
// //         <div>
// //           <h3 className="text-orange-500 font-bold text-base mb-4">{col2.title}</h3>
// //           <ul className="space-y-2 text-gray-700 text-sm leading-relaxed">
// //             {col2.items.map((item, i) => (
// //               <li key={i} className="hover:text-orange-500 cursor-pointer">{item}</li>
// //             ))}
// //           </ul>
// //         </div>

// //         {/* Column 3 */}
// //         <div>
// //           <h3 className="text-orange-500 font-bold text-base mb-4">{col3.title}</h3>
// //           <ul className="space-y-2 text-gray-700 text-sm leading-relaxed">
// //             {col3.items.map((item, i) => (
// //               <li key={i} className="hover:text-orange-500 cursor-pointer">{item}</li>
// //             ))}
// //           </ul>
// //         </div>

// //         {/* Column 4 */}
// //         <div>
// //           <h3 className="text-orange-500 font-bold text-base mb-4">{col4.title}</h3>
// //           <ul className="space-y-2 text-gray-700 text-sm leading-relaxed">
// //             {col4.items.map((item, i) => (
// //               <li key={i} className="hover:text-orange-500 cursor-pointer">{item}</li>
// //             ))}
// //           </ul>
// //         </div>

// //         <div className="flex justify-center items-center">
// //           <img src={img} alt="Ad Banner" className="h-[250px] object-contain" />
// //         </div>
// //       </div>
// //     );

// //   return (
// //     <div className="border-t-4 border-red-500 bg-white shadow-sm sticky top-0 z-50">
// //       <nav className="flex justify-center space-x-12 py-3 font-semibold text-sm lg:text-base relative">

// //         {/* Mobiles & Accessories */}
// //         <div className="text-center hover:text-orange-500 cursor-pointer " onClick={() => toggleMenu("mobiles")}>
// //           <p>Mobiles &</p>
// //           <p>Accessories</p>
// //           <MegaMenu
// //             menuKey="mobiles"
// //             col1={{ title: "Mobiles", items: ["Galaxy AI Phones", "iPhones", "Smart Phones", "Basic Phones"] }}
// //             col2={{ title: "Mobile Brands", items: ["Apple", "Samsung", "OnePlus", "Google", "Nokia", "Vivo", "Oppo", "Redmi", "Xiaomi", "Realme", "Carvaan"] }}
// //             col3={{ title: "Mobile Accessories", items: ["Chargers", "Adapters", "Car Chargers", "Wireless Chargers", "Cables & Connectors", "Headphones", "Bluetooth Speakers"] }}
// //             col4={{ title: "Accessories Brands", items: ["Apple", "Samsung", "Boat", "Bose", "Marshall", "Sony", "Noise", "Realme"] }}
// //             img="https://img-prd-pim.poorvika.com/navigation/Google-Pixel-10-Pro-5G.webp"
// //           />
// //         </div>

// //         {/* Computers & Tablets */}
// //         <div className="text-center hover:text-orange-500 cursor-pointer " onClick={() => toggleMenu("computers")}>
// //           <p>Computers &</p>
// //           <p>Tablets</p>
// //           <MegaMenu
// //             menuKey="computers"
// //             col1={{ title: "Laptops", items: ["Gaming Laptops", "Business Laptops", "2-in-1 Laptops", "Chromebooks"] }}
// //             col2={{ title: "Tablets", items: ["iPad", "Samsung Tab", "Lenovo Tab", "Budget Tablets"] }}
// //             col3={{ title: "Computer Accessories", items: ["Keyboards", "Mice", "Monitors", "Printers"] }}
// //             col4={{ title: "Top Brands", items: ["Apple", "Dell", "HP", "Lenovo", "Asus"] }}
// //             img="https://img-prd-pim.poorvika.com/navigation/Apple-Macbook-Air-M3.webp"
// //           />
// //         </div>

// //         {/* TV & Audio */}
// //         <div className="text-center hover:text-orange-500 cursor-pointer " onClick={() => toggleMenu("tv")}>
// //           <p>TV &</p>
// //           <p>Audio</p>
// //           <MegaMenu
// //             menuKey="tv"
// //             col1={{ title: "Televisions", items: ["Smart TVs", "LED TVs", "OLED TVs", "QLED TVs"] }}
// //             col2={{ title: "Audio", items: ["Soundbars", "Home Theaters", "Bluetooth Speakers", "Headphones"] }}
// //             col3={{ title: "Brands", items: ["Sony", "Samsung", "LG", "Boat", "JBL"] }}
// //             col4={{ title: "Streaming Devices", items: ["Fire TV Stick", "Chromecast", "Apple TV"] }}
// //             img="https://img-prd-pim.poorvika.com/navigation/Sony-Bravia-TV.webp"
// //           />
// //         </div>

// //         {/* Kitchen Appliances */}
// //         <div className="text-center hover:text-orange-500 cursor-pointer relative" onClick={() => toggleMenu("kitchen")}>
// //           <p>Kitchen</p>
// //           <p>Appliances</p>
// //           <MegaMenu
// //             menuKey="kitchen"
// //             col1={{ title: "Cooking", items: ["Microwave Ovens", "Induction Cooktops", "Air Fryers"] }}
// //             col2={{ title: "Small Appliances", items: ["Mixers", "Grinders", "Juicers", "Toasters"] }}
// //             col3={{ title: "Brands", items: ["Philips", "Prestige", "Bajaj", "Morphy Richards"] }}
// //             col4={{ title: "Premium Range", items: ["Smart Ovens", "Smart Mixers"] }}
// //             img="https://img-prd-pim.poorvika.com/navigation/Philips-Airfryer.webp"
// //           />
// //         </div>

// //         {/* Home Appliances */}
// //         <div className="text-center hover:text-orange-500 cursor-pointer relative" onClick={() => toggleMenu("home")}>
// //           <p>Home</p>
// //           <p>Appliances</p>
// //           <MegaMenu
// //             menuKey="home"
// //             col1={{ title: "Large Appliances", items: ["Refrigerators", "Washing Machines", "Air Conditioners"] }}
// //             col2={{ title: "Cleaning", items: ["Vacuum Cleaners", "Dishwashers"] }}
// //             col3={{ title: "Brands", items: ["LG", "Samsung", "Whirlpool", "IFB"] }}
// //             col4={{ title: "Premium Range", items: ["Smart ACs", "Smart Refrigerators"] }}
// //             img="https://img-prd-pim.poorvika.com/navigation/Samsung-Refrigerator.webp"
// //           />
// //         </div>

// //         {/* Smart Technology */}
// //         <div className="text-center hover:text-orange-500 cursor-pointer relative" onClick={() => toggleMenu("smart")}>
// //           <p>Smart</p>
// //           <p>Technology</p>
// //           <MegaMenu
// //             menuKey="smart"
// //             col1={{ title: "Wearables", items: ["Smartwatches", "Fitness Bands"] }}
// //             col2={{ title: "Smart Home", items: ["Smart Bulbs", "Smart Plugs", "CCTV"] }}
// //             col3={{ title: "Voice Assistants", items: ["Alexa", "Google Home"] }}
// //             col4={{ title: "Other Devices", items: ["VR Headsets", "Smart Glasses"] }}
// //             img="https://img-prd-pim.poorvika.com/navigation/Boat-Wave-Astra-3-Smartwatch.jpg"
// //           />
// //         </div>

// //         {/* Personal & Health Care */}
// //         <div className="text-center hover:text-orange-500 cursor-pointer relative" onClick={() => toggleMenu("personal")}>
// //           <p>Personal & Health</p>
// //           <p>Care</p>
// //           <MegaMenu
// //             menuKey="personal"
// //             col1={{ title: "Personal Care", items: ["Trimmers", "Shavers", "Hair Dryers"] }}
// //             col2={{ title: "Health Devices", items: ["BP Monitors", "Oximeters", "Thermometers"] }}
// //             col3={{ title: "Brands", items: ["Philips", "Braun", "Panasonic"] }}
// //             col4={{ title: "Fitness", items: ["Massagers", "Weighing Scales"] }}
// //             img="https://img-prd-pim.poorvika.com/navigation/Philips-Trimmer.webp"
// //           />
// //         </div>
// //       </nav>



// //     </div>
// //   );
// // }
// import React, { useState } from "react";
// import { FaBars, FaTimes } from "react-icons/fa";

// export default function Header() {
//   const [openMenu, setOpenMenu] = useState(null);
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const toggleMenu = (menu) => {
//     setOpenMenu(openMenu === menu ? null : menu);
//   };

//   // 🔹 Desktop Mega Menu
//   const MegaMenu = ({ menuKey, col1, col2, col3, col4, img }) =>
//     openMenu === menuKey && (
//       <div
//         className="
         
//         fixed top-[60%] left-1/2 
//         transform -translate-x-1/2 -translate-y-1/2
//         w-[80vw] max-w-5xl min-h-[60vh]
//         bg-white shadow-xl border border-gray-200 p-8 rounded-lg
//         grid grid-cols-5 gap-10 z-50
//       "
//       >
//         {[col1, col2, col3, col4].map((col, idx) => (
//           <div key={idx}>
//             <h3 className="text-orange-500 font-bold text-base mb-4">
//               {col.title}
//             </h3>
//             <ul className="space-y-2 text-gray-700 text-sm leading-relaxed">
//               {col.items.map((item, i) => (
//                 <li
//                   key={i}
//                   className="hover:text-orange-500 cursor-pointer"
//                 >
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))}

//         {/* Image */}
//         <div className="flex justify-center items-center">
//           <img src={img} alt="Ad Banner" className="h-[200px] object-contain" />
//         </div>
//       </div>
//     );

//   // 🔹 Mobile Drawer Sub Menu
//   const MobileMenu = ({ menuKey, title, items }) => (
//     <div>
//       <div
//         className="flex justify-between items-center text-gray-700 font-semibold cursor-pointer hover:text-orange-500 py-2"
//         onClick={() => toggleMenu(menuKey)}
//       >
//         {title}
//         <span>{openMenu === menuKey ? "−" : "+"}</span>
//       </div>
//       {openMenu === menuKey && (
//         <ul className="pl-4 space-y-2 text-sm text-gray-600">
//           {items.map((item, i) => (
//             <li key={i} className="hover:text-orange-500 cursor-pointer">
//               {item}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );

//   return (
//     <div className="border-t-4 border-red-500 bg-white shadow-sm  z-50">
//       {/* 🔹 Desktop Nav */}
//       <nav className="hidden md:flex justify-center space-x-12 py-3 font-semibold text-sm lg:text-base relative">
//         {/* Mobiles & Accessories */}
//         <div
//           className="text-center hover:text-orange-500 cursor-pointer relative"
//           onClick={() => toggleMenu("mobiles")}
//         >
//           <p>Mobiles &</p>
//           <p>Accessories</p>
//           <MegaMenu
//             menuKey="mobiles"
//             col1={{
//               title: "Mobiles",
//               items: ["Galaxy AI Phones", "iPhones", "Smart Phones", "Basic Phones"],
//             }}
//             col2={{
//               title: "Mobile Brands",
//               items: ["Apple", "Samsung", "OnePlus", "Google", "Nokia", "Vivo", "Oppo", "Redmi", "Xiaomi", "Realme", "Carvaan"],
//             }}
//             col3={{
//               title: "Mobile Accessories",
//               items: ["Chargers", "Adapters", "Car Chargers", "Wireless Chargers", "Cables & Connectors", "Headphones", "Bluetooth Speakers"],
//             }}
//             col4={{
//               title: "Accessories Brands",
//               items: ["Apple", "Samsung", "Boat", "Bose", "Marshall", "Sony", "Noise", "Realme"],
//             }}
//             img="https://img-prd-pim.poorvika.com/navigation/Google-Pixel-10-Pro-5G.webp"
//           />
//         </div>

//         {/* Computers & Tablets */}
//         <div
//           className="text-center hover:text-orange-500 cursor-pointer relative"
//           onClick={() => toggleMenu("computers")}
//         >
//           <p>Computers &</p>
//           <p>Tablets</p>
//           <MegaMenu
//             menuKey="computers"
//             col1={{ title: "Laptops", items: ["Gaming Laptops", "Business Laptops", "2-in-1 Laptops", "Chromebooks"] }}
//             col2={{ title: "Tablets", items: ["iPad", "Samsung Tab", "Lenovo Tab", "Budget Tablets"] }}
//             col3={{ title: "Computer Accessories", items: ["Keyboards", "Mice", "Monitors", "Printers"] }}
//             col4={{ title: "Top Brands", items: ["Apple", "Dell", "HP", "Lenovo", "Asus"] }}
//             img="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=140,height=140,quality=75/product/hp-victus-gaming-amd-ryzen-5-5600h-windows-11-home-laptop-15-fb0185ax-m7h6n0mica-silver-8gb-512gb-right-view.png"
//           />
//         </div>

//         {/* TV & Audio */}
//         <div
//           className="text-center hover:text-orange-500 cursor-pointer relative"
//           onClick={() => toggleMenu("tv")}
//         >
//           <p>TV &</p>
//           <p>Audio</p>
//           <MegaMenu
//             menuKey="tv"
//             col1={{ title: "Televisions", items: ["Smart TVs", "LED TVs", "OLED TVs", "QLED TVs"] }}
//             col2={{ title: "Audio", items: ["Soundbars", "Home Theaters", "Bluetooth Speakers", "Headphones"] }}
//             col3={{ title: "Brands", items: ["Sony", "Samsung", "LG", "Boat", "JBL"] }}
//             col4={{ title: "Streaming Devices", items: ["Fire TV Stick", "Chromecast", "Apple TV"] }}
//             img="https://img-prd-pim.poorvika.com/pageimg/Experience-the-latest-in-sound-innovation.webp"
//           />
//         </div>

//         {/* Kitchen Appliances */}
//         <div
//           className="text-center hover:text-orange-500 cursor-pointer relative"
//           onClick={() => toggleMenu("kitchen")}
//         >
//           <p>Kitchen</p>
//           <p>Appliances</p>
//           <MegaMenu
//             menuKey="kitchen"
//             col1={{ title: "Cooking", items: ["Microwave Ovens", "Induction Cooktops", "Air Fryers"] }}
//             col2={{ title: "Small Appliances", items: ["Mixers", "Grinders", "Juicers", "Toasters"] }}
//             col3={{ title: "Brands", items: ["Philips", "Prestige", "Bajaj", "Morphy Richards"] }}
//             col4={{ title: "Premium Range", items: ["Smart Ovens", "Smart Mixers"] }}
//             img="https://img-prd-pim.poorvika.com/pageimg/Kitchen-appliances-new-60-off-web.webp" className="h-36 w-full"
//           />
//         </div>

//         {/* Home Appliances */}
//         <div
//           className="text-center hover:text-orange-500 cursor-pointer relative"
//           onClick={() => toggleMenu("home")}
//         >
//           <p>Home</p>
//           <p>Appliances</p>
//           <MegaMenu
//             menuKey="home"
//             col1={{ title: "Large Appliances", items: ["Refrigerators", "Washing Machines", "Air Conditioners"] }}
//             col2={{ title: "Cleaning", items: ["Vacuum Cleaners", "Dishwashers"] }}
//             col3={{ title: "Brands", items: ["LG", "Samsung", "Whirlpool", "IFB"] }}
//             col4={{ title: "Premium Range", items: ["Smart ACs", "Smart Refrigerators"] }}
//             img="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-14-place-settings-with-truesteam-dishwasher-silver-dfb532fp-front-closed.png"
//           />
//         </div>

//         {/* Smart Technology */}
//         <div
//           className="text-center hover:text-orange-500 cursor-pointer relative"
//           onClick={() => toggleMenu("smart")}
//         >
//           <p>Smart</p>
//           <p>Technology</p>
//           <MegaMenu
//             menuKey="smart"
//             col1={{ title: "Wearables", items: ["Smartwatches", "Fitness Bands"] }}
//             col2={{ title: "Smart Home", items: ["Smart Bulbs", "Smart Plugs", "CCTV"] }}
//             col3={{ title: "Voice Assistants", items: ["Alexa", "Google Home"] }}
//             col4={{ title: "Other Devices", items: ["VR Headsets", "Smart Glasses"] }}
//             img="https://img-prd-pim.poorvika.com/navigation/Boat-Wave-Astra-3-Smartwatch.jpg"
            
//           />
//         </div>

//         {/* Personal & Health Care */}
//         <div
//           className="text-center hover:text-orange-500 cursor-pointer relative"
//           onClick={() => toggleMenu("personal")}
//         >
//           <p>Personal & Health</p>
//           <p>Care</p>
//           <MegaMenu
//             menuKey="personal"
//             col1={{ title: "Personal Care", items: ["Trimmers", "Shavers", "Hair Dryers"] }}
//             col2={{ title: "Health Devices", items: ["BP Monitors", "Oximeters", "Thermometers"] }}
//             col3={{ title: "Brands", items: ["Philips", "Braun", "Panasonic"] }}
//             col4={{ title: "Fitness", items: ["Massagers", "Weighing Scales"] }}
//             img="https://img-prd-pim.poorvika.com/navigation/Dyson-airwrap-available-at-poorvika.jpg"
//           />
//         </div>
//       </nav>

//       {/* 🔹 Mobile Nav Header */}
//       <div className="md:hidden flex justify-between items-center px-4 py-3">
//         <h2 className="font-bold text-lg">Menu</h2>
//         <button onClick={() => setMobileOpen(!mobileOpen)}>
//           {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
//         </button>
//       </div>

//       {/* 🔹 Mobile Drawer */}
//       {mobileOpen && (
//         <div className="md:hidden bg-white shadow-lg p-4 space-y-4">
//           <MobileMenu
//             menuKey="mobiles"
//             title="Mobiles & Accessories"
//             items={["Galaxy AI Phones", "iPhones", "Smart Phones", "Chargers", "Adapters", "Bluetooth Speakers"]}
//           />
//           <MobileMenu
//             menuKey="computers"
//             title="Computers & Tablets"
//             items={["Laptops", "Desktops", "Tablets", "Monitors"]}
//           />
//           <MobileMenu
//             menuKey="tv"
//             title="TV & Audio"
//             items={["Smart TVs", "LED TVs", "Home Theaters", "Soundbars"]}
//           />
//           <MobileMenu
//             menuKey="kitchen"
//             title="Kitchen Appliances"
//             items={["Microwave Ovens", "Induction Cooktops", "Mixers", "Air Fryers"]}
//           />
//           <MobileMenu
//             menuKey="home"
//             title="Home Appliances"
//             items={["Refrigerators", "Washing Machines", "Air Conditioners"]}
//           />
//           <MobileMenu
//             menuKey="smart"
//             title="Smart Technology"
//             items={["Smartwatches", "Fitness Bands", "Smart Home Devices"]}
//           />
//           <MobileMenu
//             menuKey="personal"
//             title="Personal & Health Care"
//             items={["Trimmers", "Shavers", "Hair Dryers", "BP Monitors"]}
//           />
//         </div>
//       )}
//     </div>
//   );
// }



import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  // 🔹 Desktop Mega Menu
  const MegaMenu = ({ menuKey, col1, col2, col3, col4, img }) =>
    openMenu === menuKey && (
      <div
        className="
          fixed top-[60%] left-1/2 
          transform -translate-x-1/2 -translate-y-1/2 
          w-[90vw] md:w-[80vw] lg:w-[80vw] max-w-5xl min-h-[60vh]
          bg-white shadow-xl border border-gray-200 p-6 md:p-8 rounded-lg
          grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-16 z-50
        "
      >
        {[col1, col2, col3, col4].map((col, idx) => (
          <div key={idx} className="md:col-span-1">
            <h3 className="text-orange-500 font-bold text-sm md:text-base mb-3 md:mb-4">
              {col.title}
            </h3>
            <ul className="space-y-1 md:space-y-2 text-gray-700 text-xs md:text-sm leading-relaxed">
              {col.items.map((item, i) => (
                <li
                  key={i}
                  className="hover:text-orange-500 cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Image */}
        <div className="flex justify-center items-center md:col-span-1 mt-4 md:mt-0">
          <img src={img} alt="Ad Banner" className="h-[150px] md:h-[200px] object-contain" />
        </div>
      </div>
    );

  // 🔹 Mobile Drawer Sub Menu
  const MobileMenu = ({ menuKey, title, items }) => (
    <div>
      <div
        className="flex justify-between items-center text-gray-700 font-semibold cursor-pointer hover:text-orange-500 py-2"
        onClick={() => toggleMenu(menuKey)}
      >
        {title}
        <span>{openMenu === menuKey ? "−" : "+"}</span>
      </div>
      {openMenu === menuKey && (
        <ul className="pl-4 space-y-2 text-sm text-gray-600">
          {items.map((item, i) => (
            <li key={i} className="hover:text-orange-500 cursor-pointer">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <div className="border-t-4 border-red-500 bg-white shadow-sm z-50">
      {/* 🔹 Desktop & Tablet Nav */}
      <nav className="hidden md:flex justify-center md:space-x-6 lg:space-x-12 py-3 font-semibold text-sm md:text-sm lg:text-base relative">
        {/* Mobiles & Accessories */}
        <div
          className="text-center hover:text-orange-500 cursor-pointer relative"
          onClick={() => toggleMenu("mobiles")}
        >
          <p className="md:text-sm lg:text-base">Mobiles &</p>
          <p className="md:text-sm lg:text-base">Accessories</p>
          <MegaMenu
            menuKey="mobiles"
            col1={{
              title: "Mobiles",
              items: ["Galaxy AI Phones", "iPhones", "Smart Phones", "Basic Phones"],
            }}
            col2={{
              title: "Mobile Brands",
              items: ["Apple", "Samsung", "OnePlus", "Google", "Nokia", "Vivo", "Oppo", "Redmi", "Xiaomi", "Realme", "Carvaan"],
            }}
            col3={{
              title: "Mobile Accessories",
              items: ["Chargers", "Adapters", "Car Chargers", "Wireless Chargers", "Cables & Connectors", "Headphones", "Bluetooth Speakers"],
            }}
            col4={{
              title: "Accessories Brands",
              items: ["Apple", "Samsung", "Boat", "Bose", "Marshall", "Sony", "Noise", "Realme"],
            }}
            img="https://img-prd-pim.poorvika.com/navigation/Google-Pixel-10-Pro-5G.webp"
          />
        </div>

        {/* Computers & Tablets */}
        <div
          className="text-center hover:text-orange-500 cursor-pointer relative"
          onClick={() => toggleMenu("computers")}
        >
          <p className="md:text-sm lg:text-base">Computers &</p>
          <p className="md:text-sm lg:text-base">Tablets</p>
          <MegaMenu
            menuKey="computers"
            col1={{ title: "Laptops", items: ["Gaming Laptops", "Business Laptops", "2-in-1 Laptops", "Chromebooks"] }}
            col2={{ title: "Tablets", items: ["iPad", "Samsung Tab", "Lenovo Tab", "Budget Tablets"] }}
            col3={{ title: "Computer Accessories", items: ["Keyboards", "Mice", "Monitors", "Printers"] }}
            col4={{ title: "Top Brands", items: ["Apple", "Dell", "HP", "Lenovo", "Asus"] }}
            img="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=140,height=140,quality=75/product/hp-victus-gaming-amd-ryzen-5-5600h-windows-11-home-laptop-15-fb0185ax-m7h6n0mica-silver-8gb-512gb-right-view.png"
          />
        </div>

        {/* TV & Audio */}
        <div
          className="text-center hover:text-orange-500 cursor-pointer relative"
          onClick={() => toggleMenu("tv")}
        >
          <p className="md:text-sm lg:text-base">TV &</p>
          <p className="md:text-sm lg:text-base">Audio</p>
          <MegaMenu
            menuKey="tv"
            col1={{ title: "Televisions", items: ["Smart TVs", "LED TVs", "OLED TVs", "QLED TVs"] }}
            col2={{ title: "Audio", items: ["Soundbars", "Home Theaters", "Bluetooth Speakers", "Headphones"] }}
            col3={{ title: "Brands", items: ["Sony", "Samsung", "LG", "Boat", "JBL"] }}
            col4={{ title: "Streaming Devices", items: ["Fire TV Stick", "Chromecast", "Apple TV"] }}
            img="https://img-prd-pim.poorvika.com/pageimg/Experience-the-latest-in-sound-innovation.webp"
          />
        </div>

        {/* Kitchen Appliances */}
        <div
          className="text-center hover:text-orange-500 cursor-pointer relative"
          onClick={() => toggleMenu("kitchen")}
        >
          <p className="md:text-sm lg:text-base">Kitchen</p>
          <p className="md:text-sm lg:text-base">Appliances</p>
          <MegaMenu
            menuKey="kitchen"
            col1={{ title: "Cooking", items: ["Microwave Ovens", "Induction Cooktops", "Air Fryers"] }}
            col2={{ title: "Small Appliances", items: ["Mixers", "Grinders", "Juicers", "Toasters"] }}
            col3={{ title: "Brands", items: ["Philips", "Prestige", "Bajaj", "Morphy Richards"] }}
            col4={{ title: "Premium Range", items: ["Smart Ovens", "Smart Mixers"] }}
            img="https://img-prd-pim.poorvika.com/pageimg/Kitchen-appliances-new-60-off-web.webp"
          />
        </div>

        {/* Home Appliances */}
        <div
          className="text-center hover:text-orange-500 cursor-pointer relative"
          onClick={() => toggleMenu("home")}
        >
          <p className="md:text-sm lg:text-base">Home</p>
          <p className="md:text-sm lg:text-base">Appliances</p>
          <MegaMenu
            menuKey="home"
            col1={{ title: "Large Appliances", items: ["Refrigerators", "Washing Machines", "Air Conditioners"] }}
            col2={{ title: "Cleaning", items: ["Vacuum Cleaners", "Dishwashers"] }}
            col3={{ title: "Brands", items: ["LG", "Samsung", "Whirlpool", "IFB"] }}
            col4={{ title: "Premium Range", items: ["Smart ACs", "Smart Refrigerators"] }}
            img="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-14-place-settings-with-truesteam-dishwasher-silver-dfb532fp-front-closed.png"
          />
        </div>

        {/* Smart Technology */}
        <div
          className="text-center hover:text-orange-500 cursor-pointer relative"
          onClick={() => toggleMenu("smart")}
        >
          <p className="md:text-sm lg:text-base">Smart</p>
          <p className="md:text-sm lg:text-base">Technology</p>
          <MegaMenu
            menuKey="smart"
            col1={{ title: "Wearables", items: ["Smartwatches", "Fitness Bands"] }}
            col2={{ title: "Smart Home", items: ["Smart Bulbs", "Smart Plugs", "CCTV"] }}
            col3={{ title: "Voice Assistants", items: ["Alexa", "Google Home"] }}
            col4={{ title: "Other Devices", items: ["VR Headsets", "Smart Glasses"] }}
            img="https://img-prd-pim.poorvika.com/navigation/Boat-Wave-Astra-3-Smartwatch.jpg"
          />
        </div>

        {/* Personal & Health Care */}
        <div
          className="text-center hover:text-orange-500 cursor-pointer relative"
          onClick={() => toggleMenu("personal")}
        >
          <p className="md:text-sm lg:text-base">Personal & Health</p>
          <p className="md:text-sm lg:text-base">Care</p>
          <MegaMenu
            menuKey="personal"
            col1={{ title: "Personal Care", items: ["Trimmers", "Shavers", "Hair Dryers"] }}
            col2={{ title: "Health Devices", items: ["BP Monitors", "Oximeters", "Thermometers"] }}
            col3={{ title: "Brands", items: ["Philips", "Braun", "Panasonic"] }}
            col4={{ title: "Fitness", items: ["Massagers", "Weighing Scales"] }}
            img="https://img-prd-pim.poorvika.com/navigation/Dyson-airwrap-available-at-poorvika.jpg"
          />
        </div>
      </nav>

      {/* 🔹 Mobile Nav Header */}
      <div className="md:hidden flex justify-between items-center px-4 py-3">
        <h2 className="font-bold text-lg">Menu</h2>
        <button onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* 🔹 Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-lg p-4 space-y-4">
          <MobileMenu
            menuKey="mobiles"
            title="Mobiles & Accessories"
            items={["Galaxy AI Phones", "iPhones", "Smart Phones", "Chargers", "Adapters", "Bluetooth Speakers"]}
          />
          <MobileMenu
            menuKey="computers"
            title="Computers & Tablets"
            items={["Laptops", "Desktops", "Tablets", "Monitors"]}
          />
          <MobileMenu
            menuKey="tv"
            title="TV & Audio"
            items={["Smart TVs", "LED TVs", "Home Theaters", "Soundbars"]}
          />
          <MobileMenu
            menuKey="kitchen"
            title="Kitchen Appliances"
            items={["Microwave Ovens", "Induction Cooktops", "Mixers", "Air Fryers"]}
          />
          <MobileMenu
            menuKey="home"
            title="Home Appliances"
            items={["Refrigerators", "Washing Machines", "Air Conditioners"]}
          />
          <MobileMenu
            menuKey="smart"
            title="Smart Technology"
            items={["Smartwatches", "Fitness Bands", "Smart Home Devices"]}
          />
          <MobileMenu
            menuKey="personal"
            title="Personal & Health Care"
            items={["Trimmers", "Shavers", "Hair Dryers", "BP Monitors"]}
          />
        </div>
      )}
    </div>
  );
}
