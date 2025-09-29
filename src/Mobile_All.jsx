// // import React, { useRef, useState, useEffect } from "react";
// // import { ChevronLeft, ChevronRight } from "lucide-react"; 

// // import { FaChevronLeft, FaChevronRight } from "react-icons/fa"; 
// // import { useNavigate } from "react-router-dom";

// // export default function Mobile_All() {
// //   const products = [
// //     {
// //       id: 1,
// //       name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
// //       price: "₹1,49,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png",
// //       path: "./mobile_page",
// //     },
// //        {
// //       id: 1,
// //       name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
// //       price: "₹1,49,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png",
// //     //   path: "./mobile_page",
// //     },
// //        {
// //       id: 1,
// //       name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
// //       price: "₹1,49,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png",
// //     //   path: "./mobile_page",
// //     },
// //     {
// //       id: 2,
// //       name: "Samsung Galaxy Z Fold7 5G ( Blue Shadow, 12GB-512GB )",
// //       color: "Carbon Black,8GB-512GB",
// //       price: "₹1,86,999",
// //     //   path: "./mobile_page",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-fold-7-5g-blue-shadow-512gb-12gb-ram-Front-Back-Fold-View.png",
// //     },
// //     {
// //       id: 3,
// //       name: "Samsung Galaxy Z Flip7 5G ( Coral Red, 12GB-512GB )",
// //       color: "Natural Silver,8GB-512GB",
// //       price: "₹1,21,990",
// //     //   path: "./mobile_page",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-5g-coral-red-12gb-512gb-Full-View.png",
// //     },


// //   {
// //     id: 4,
// //     name: "Apple iPhone 17 ( Black, 512GB )",
// //     color: "Mecha Gray,16GB-512GB",
// //     price: "₹1,02,990",
// //     //  path: "./mobile_page",
// //     // off: "28% OFF",
// //   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
// //   {
// //     id: 5,
// //     name: "Vivo Y400 5G ( Olive Green, 8GB-256GB )",
// //     color: "Mica Silver,8GB-512GB",
// //     price: "₹23,999",
// //     //  path: "./mobile_page",
// //     // off: "11% OFF",
// //   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-y400-5g-olive-green-8gb-256gb-Front-Back-View.png"  },
// //   {
// //     id: 6,
// //     name: "Realme 15 Pro 5G ( Flowing Silver, 12GB-256GB )",
// //     color: "Arctic Grey,8GB-512GB",
// //     price: "₹35,999",
// //     //  path: "./mobile_page",
// //     // off: "15% OFF",
// //   img: "https://img-prd-pim.poorvika.com/product/Realme-15-pro-5g-flowing-silver-12gb-256gb-Front-Back-View.webp"  },
// //   {
// //     id: 7,
// //     name: "Realme 15 5G ( Flowing Silver, 12GB-256GB )",
// //     color: "Cool Silver,16GB-512GB",
// //     price: "₹29,999",
// //     //  path: "./mobile_page",
// //     // off: "36% OFF",
// //   img: "https://img-prd-pim.poorvika.com/product/Realme-15-5g-flowing-silver-12gb-256gb-Front-Back-View.webp"  },
// //   {
// //     id: 8,
// //     name: "Samsung Galaxy Z Flip7 FE 5G ( White, 8GB-256GB )",
// //     color: "Platinum Silver,16GB-512GB ",
// //     price: "₹95,999",
// //     //  path: "./mobile_page",
// //     // off: "2% OFF",
// //   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-fe-5g-white-8gb-256gb-Full-View-Image.png"  },
// //   {
// //     id: 9,
// //     name: "Vivo V60 5G ( Auspicious Gold, 16GB-512GB )",
// //     color: "Luna Grey,24GB-512GB",
// //     price: "₹45,999",
// //     //  path: "./mobile_page",
// //     // off: "10% OFF",
// //   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-v60-5g-auspicious-gold-16gb-512gb-Front-Back-View.png"  },
// //   {
// //     id: 10,
// //     name: "Tecno Pova 7 5G ( Geek Black, 8GB-256GB )",
// //     color: "Cool Silver,8GB-512GB",
// //     price: "₹15,999",
// //     //  path: "./mobile_page",
// //     // off: "20% OFF",
// //   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Tecno-pova-7-5g-geek-black-8gb-256gb-Front-Back-View.png"  },
// // ];
// //   const product1 = [
// //     {
// //       id: 1,
// //       name: "Apple iPhone Air ( Cloud White, 1TB )",
// //       price: "₹1,49,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-cloud-white-1tb-Front-Back-View.png",
// //       path: "./mobile_page",
// //     },
// //      {
// //       id: 2,
// //       name: "Apple iPhone Air ( Cloud White, 1TB )",
// //       price: "₹1,19,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-cloud-white-1tb-Front-Back-View.png",
// //       path: "./mobile_page",
// //     },
// //        {
// //       id: 3,
// //       name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
// //       price: "₹1,39,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-cloud-white-1tb-Front-Back-View.png",
// //     //   path: "./mobile_page",
// //     },
// //        {
// //       id: 4,
// //       name: "Apple iPhone Air ( Light Gold, 1TB )",
// //       price: "₹1,59,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-light-gold-1tb-Front-Back-View.png",
// //     //   path: "./mobile_page",
// //     },
// //     {
// //       id: 5,
// //      name: "Apple iPhone Air ( Light Gold, 1TB )",
// //       price: "₹1,29,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-light-gold-1tb-Front-Back-View.png",
// //     },
// //     {
// //       id: 6,
// //       name: "Samsung Galaxy Z Flip7 5G ( Coral Red, 12GB-512GB )",
// //       color: "Natural Silver,8GB-512GB",
// //       price: "₹1,21,990",
// //     //   path: "./mobile_page",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-5g-coral-red-12gb-512gb-Full-View.png",
// //     },


// //   {
// //     id: 7,
// //     name: "Apple iPhone 17 ( Black, 512GB )",
// //     color: "Mecha Gray,16GB-512GB",
// //     price: "₹1,02,990",
// //     //  path: "./mobile_page",
// //     // off: "28% OFF",
// //   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
// //   {
// //     id: 8,
// //     name: "Vivo Y400 5G ( Olive Green, 8GB-256GB )",
// //     color: "Mica Silver,8GB-512GB",
// //     price: "₹23,999",
// //     //  path: "./mobile_page",
// //     // off: "11% OFF",
// //   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-y400-5g-olive-green-8gb-256gb-Front-Back-View.png"  },
// //   ]

// //     const product2 = [
// //     {
// //       id: 1,
// //       name: "Apple iPhone 17 ( Black, 256GB )",
// //       price: "₹ 82,900",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-black-256gb-Front-Back-View.png",
// //       path: "./mobile_page",
// //     },
// //      {
// //       id: 2,
// //     name: "Apple iPhone 17 ( Black, 256GB )",
// //       price: "₹ 82,900",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-black-256gb-Front-Back-View.png",
// //       path: "./mobile_page",
// //     },
// //        {
// //       id: 3,
// //       name: "Apple iPhone 17 ( Lavender, 256GB )",
// //       price: "₹82,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-lavender-256gb-Front-Back-View.png",
// //     //   path: "./mobile_page",
// //     },
// //        {
// //       id: 4,
// //      name: "Apple iPhone 17 ( Lavender, 256GB )",
// //       price: "₹82,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-lavender-256gb-Front-Back-View.png",
// //     //   path: "./mobile_page",
// //     },
// //     {
// //       id: 5,
// //      name: "Apple iPhone 17 ( Mist Blue, 256GB )",
// //       price: "₹1,29,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-mist-blue-256gb-Front-Back-View.png",
// //     },
// //     {
// //       id: 6,
// //        name: "Apple iPhone 17 ( Mist Blue, 256GB )",
// //       price: "₹1,29,990",
// //       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-mist-blue-256gb-Front-Back-View.png",
// //     },


// //   {
// //     id: 7,
// //     name: "Apple iPhone 17 ( Black, 512GB )",
// //     color: "Mecha Gray,16GB-512GB",
// //     price: "₹1,02,990",
// //     //  path: "./mobile_page",
// //     // off: "28% OFF",
// //   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
// //   {
// //    name: "Apple iPhone 17 ( Black, 512GB )",
// //     color: "Mecha Gray,16GB-512GB",
// //     price: "₹1,02,990",
// //     //  path: "./mobile_page",
// //     // off: "28% OFF",
// //   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
// //   { },
// //   ]
// //     // ...rest products
  

// //   const navigate = useNavigate();
// //   const scrollRef = useRef(null);
  

// //   const scroll = (dir) => {
// //     if (scrollRef.current) {
// //       scrollRef.current.scrollBy({
// //         left: dir === "left" ? -400 : 400,
// //         behavior: "smooth",
// //       });
// //     }
// //   };

// //   const images = [
// //     "https://img-prd-pim.poorvika.com/pageimg/iPhone17-Available-Now-WB-View.webp",
// //     "https://img-prd-pim.poorvika.com/pageimg/iPhone17-Pro-Available-Now-WB-View.webp",
// //     "https://img-prd-pim.poorvika.com/pageimg/iPhone-Air-Available-Now-WB-View.webp",
// //   ];

// //   const [current, setCurrent] = useState(0);

// //   const prevSlide = () => {
// //     setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
// //   };

// //   const nextSlide = () => {
// //     setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
// //   };

// //   // Auto slide
// //   useEffect(() => {
// //     const interval = setInterval(nextSlide, 3000);
// //     return () => clearInterval(interval);
// //   }, [current]);

// //   return (
// //     <>
    
// //       <div className="relative w-full overflow-hidden">
// //         <img
// //           src={images[current]}
// //           alt="slider"
// //           className="w-full px-20 h-fit sm:h-[350px] md:h-[400px] lg:h-[290px] transition-all duration-700"
// //         />

// //         {/* Left Arrow */}
// //         <button
// //           onClick={prevSlide}
// //           className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-white p-5 py-9 shadow"
// //         >
// //           <FaChevronLeft className="text-2xl sm:text-lg md:text-xl" />
// //         </button>

// //         {/* Right Arrow */}
// //         <button
// //           onClick={nextSlide}
// //           className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-white p-5 py-9 shadow"
// //         >
// //           <FaChevronRight className="text-2xl sm:text-lg md:text-xl" />
// //         </button>

// //         {/* Dots */}
// //         <div className="flex justify-center mt-3 space-x-2">
// //           {images.map((_, index) => (
// //             <button
// //               key={index}
// //               onClick={() => setCurrent(index)}
// //               className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${
// //                 current === index ? "bg-black" : "bg-gray-400"
// //               }`}
// //             ></button>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Mobile Section */}
// //       <div className="relative w-full">
// //         <div className="flex w-screen justify-between items-center p-5 mb-3">
// //           <h2 className="text-xl font-bold text-gray-800">5G Mobile</h2>
// //           <div className="flex gap-2">
// //             <button
// //               onClick={() => navigate("/laptop_all")}
// //               className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline"
// //             >
// //               See All
// //             </button>
// //             <button
// //               onClick={() => scroll("left")}
// //               className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
// //             >
// //               <ChevronLeft />
// //             </button>
// //             <button
// //               onClick={() => scroll("right")}
// //               className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
// //             >
// //               <ChevronRight />
// //             </button>
// //           </div>
// //         </div>

// //         {/* Cards */}
// //         <div ref={scrollRef} className="flex overflow-x-hidden gap-4 scroll-smooth">
// //           {products.map((p, i) => (
// //             <div
// //               key={p.id}
// //               className={`min-w-[250px] max-w-[259px] rounded-xl px-10 shadow-md flex flex-col transition-transform transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer
// //                 ${
// //                   i % 3 === 0
// //                     ? "bg-gradient-to-br from-blue-50 to-blue-100"
// //                     : i % 3 === 1
// //                     ? "bg-gradient-to-br from-pink-50 to-pink-100"
// //                     : "bg-gradient-to-br from-green-50 to-green-100"
// //                 }`}
// //               onClick={() => p.path && navigate(p.path)}
// //             >
// //               <img
// //                 src={p.img}
// //                 alt={p.name}
// //                 className="h-36 object-contain mb-3 transition-transform duration-500 ease-in-out hover:scale-110 hover:rotate-3"
// //               />
// //               <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
// //                 {p.name}
// //               </h3>
// //               <p className="text-gray-500 text-xs">{p.color}</p>
// //               <div className="flex justify-between items-center mt-3">
// //                 <span className="text-[#ff7708] font-bold">{p.price}</span>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* simple page */}
// //       <div className="h-full w-full p-9">
// //         <img src="https://img-prd-pim.poorvika.com/pageimg/iPhone-Air-Available-now-Web.webp" alt="" />
// //       </div>

// //       {/* Mobile Section */}
// //       <div className="relative w-full">
// //         <div className="flex w-screen justify-between items-center p-5 mb-3">
// //           <h2 className="text-xl font-bold text-gray-800">Apple iPhone Air</h2>
// //           <div className="flex gap-2">
// //             <button
// //               onClick={() => navigate("/laptop_all")}
// //               className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline"
// //             >
// //               See All
// //             </button>
// //             <button
// //               onClick={() => scroll("left")}
// //               className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
// //             >
// //               <ChevronLeft />
// //             </button>
// //             <button
// //               onClick={() => scroll("right")}
// //               className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
// //             >
// //               <ChevronRight />
// //             </button>
// //           </div>
// //         </div>

// //         {/* Cards */}
// //         <div ref={scrollRef} className="flex overflow-x-hidden gap-4 scroll-smooth">
// //           {product1.map((p, i) => (
// //             <div
// //               key={p.id}
// //               className={`min-w-[250px] max-w-[259px] rounded-xl px-10 shadow-md flex flex-col transition-transform transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer
// //                 ${
// //                   i % 3 === 0
// //                     ? "bg-gradient-to-br from-blue-50 to-blue-100"
// //                     : i % 3 === 1
// //                     ? "bg-gradient-to-br from-pink-50 to-pink-100"
// //                     : "bg-gradient-to-br from-green-50 to-green-100"
// //                 }`}
// //               onClick={() => p.path && navigate(p.path)}
// //             >
// //               <img
// //                 src={p.img}
// //                 alt={p.name}
// //                 className="h-36 object-contain mb-3 transition-transform duration-500 ease-in-out hover:scale-110 hover:rotate-3"
// //               />
// //               <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
// //                 {p.name}
// //               </h3>
// //               <p className="text-gray-500 text-xs">{p.color}</p>
// //               <div className="flex justify-between items-center mt-3">
// //                 <span className="text-[#ff7708] font-bold">{p.price}</span>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //        {/* simple page */}
// //       <div className="h-full w-full p-9">
// //         <img src="https://img-prd-pim.poorvika.com/pageimg/iPhone-17-Magichromatic-Available-Now-Web.webp" alt="" />
// //       </div>


// //       {/* Apple iPhone 17 */}
// //       <div className="relative w-full">
// //         <div className="flex w-screen justify-between items-center p-5 mb-3">
// //           <h2 className="text-xl font-bold text-gray-800">Apple iPhone Air</h2>
// //           <div className="flex gap-2">
// //             <button
// //               onClick={() => navigate("/laptop_all")}
// //               className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline"
// //             >
// //               See All
// //             </button>
// //             <button
// //               onClick={() => scroll("left")}
// //               className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
// //             >
// //               <ChevronLeft />
// //             </button>
// //             <button
// //               onClick={() => scroll("right")}
// //               className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
// //             >
// //               <ChevronRight />
// //             </button>
// //           </div>
// //         </div>

// //         {/* Cards */}
// //         <div ref={scrollRef} className="flex overflow-x-hidden gap-4 scroll-smooth">
// //           {product2.map((p, i) => (
// //             <div
// //               key={p.id}
// //               className={`min-w-[250px] max-w-[259px] rounded-xl px-10 shadow-md flex flex-col transition-transform transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer
// //                 ${
// //                   i % 3 === 0
// //                     ? "bg-gradient-to-br from-blue-50 to-blue-100"
// //                     : i % 3 === 1
// //                     ? "bg-gradient-to-br from-pink-50 to-pink-100"
// //                     : "bg-gradient-to-br from-green-50 to-green-100"
// //                 }`}
// //               onClick={() => p.path && navigate(p.path)}
// //             >
// //               <img
// //                 src={p.img}
// //                 alt={p.name}
// //                 className="h-36 object-contain mb-3 transition-transform duration-500 ease-in-out hover:scale-110 hover:rotate-3"
// //               />
// //               <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
// //                 {p.name}
// //               </h3>
// //               <p className="text-gray-500 text-xs">{p.color}</p>
// //               <div className="flex justify-between items-center mt-3">
// //                 <span className="text-[#ff7708] font-bold">{p.price}</span>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>


// //        {/* apple */}
// //       <div className="h-full w-full p-9">
// //         <img src="https://img-prd-pim.poorvika.com/pageimg/iPhone-17-PRO-Pre-book-1.webp" alt=""
// //         className=" h-[450px] w-screen"
        
// //          />
// //          <div className=" h-full w-full flex">
// //          {/* left */}
// //             <div className=" h-full w-[50%] p-10 text-gray-700">
// //             <h1 className="  text-2xl">Meet the iphone air - the thinnest iPhone ever, packed with pro-level power inside! More durable than any previous iPhone. Featuring the best display yet with Ceramic Shield 2 on the front! Feel the speed with the powerful A19 Pro chip! Snap stunning shots with the advanced 48MP Fusion camera system! And stay perfectly in frame with the new Center Stage front camera!</h1>
// //             </div>
// //               {/* right */}
// //                        <div className=" h-full w-[50%] p-10">
// //                      <img src="https://img-prd-pim.poorvika.com/pageimg/iphone-air-at-poorvika-w.webp" alt="" 
// //                            className="h-53 w-screen"
// //                      />
// //             </div>
// //          </div>
// //            <div className=" h-full w-full flex flex-col  items-center">
// // <h2 className="text-3xl text-center font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
// //   iPhone 17
// // </h2>
// //          {/* left */}
// //             <div className=" h-full w-[100%] p-10 text-gray-700">
// //             <h1 className="  text-2xl">Get ready for more! The Apple iPhone 17 is even more delightful and more durable than ever! Enjoy our best display with ProMotion up to 120Hz and the new Ceramic Shield 2 on the front! Power through your day with advanced performance and capture stunning shots with the 48MP Dual Fusion camera system. Plus, the new Center Stage front camera keeps you perfectly framed every time!</h1>
// //             </div>
// //               {/* right */}
// //                        <div className=" h-full w-[100%] p-10">
// //                      <img src="https://img-prd-pim.poorvika.com/pageimg/iphone-air-at-poorvika-w.webp" alt="" 
// //                            className="h-53 w-screen"
// //                      />
// //             </div>
// //          </div>
// //             <div className=" h-full w-full flex">
        
            
// //                        <div className=" h-full w-[120%] p-10">
// //                      <img src="https://img-prd-pim.poorvika.com/pageimg/Compare-which-iPhone-is-right-for-you-compare-now-W.webp" alt="" 
// //                            className="h-53 w-screen"
// //                      />
// //             </div>
// //          </div>
// //       </div>
           

       
      
// //     </>
// //   );
// // }



// import React, { useRef, useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react"; 

// import { FaChevronLeft, FaChevronRight } from "react-icons/fa"; 
// import { useNavigate } from "react-router-dom";

// export default function Mobile_All() {
//   const products = [
//     {
//       id: 1,
//       name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
//       price: "₹1,49,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png",
//       path: "./mobile_page",
//     },
//        {
//       id: 1,
//       name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
//       price: "₹1,49,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png",
//     //   path: "./mobile_page",
//     },
//        {
//       id: 1,
//       name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
//       price: "₹1,49,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png",
//     //   path: "./mobile_page",
//     },
//     {
//       id: 2,
//       name: "Samsung Galaxy Z Fold7 5G ( Blue Shadow, 12GB-512GB )",
//       color: "Carbon Black,8GB-512GB",
//       price: "₹1,86,999",
//     //   path: "./mobile_page",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-fold-7-5g-blue-shadow-512gb-12gb-ram-Front-Back-Fold-View.png",
//     },
//     {
//       id: 3,
//       name: "Samsung Galaxy Z Flip7 5G ( Coral Red, 12GB-512GB )",
//       color: "Natural Silver,8GB-512GB",
//       price: "₹1,21,990",
//     //   path: "./mobile_page",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-5g-coral-red-12gb-512gb-Full-View.png",
//     },


//   {
//     id: 4,
//     name: "Apple iPhone 17 ( Black, 512GB )",
//     color: "Mecha Gray,16GB-512GB",
//     price: "₹1,02,990",
//     //  path: "./mobile_page",
//     // off: "28% OFF",
//   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
//   {
//     id: 5,
//     name: "Vivo Y400 5G ( Olive Green, 8GB-256GB )",
//     color: "Mica Silver,8GB-512GB",
//     price: "₹23,999",
//     //  path: "./mobile_page",
//     // off: "11% OFF",
//   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-y400-5g-olive-green-8gb-256gb-Front-Back-View.png"  },
//   {
//     id: 6,
//     name: "Realme 15 Pro 5G ( Flowing Silver, 12GB-256GB )",
//     color: "Arctic Grey,8GB-512GB",
//     price: "₹35,999",
//     //  path: "./mobile_page",
//     // off: "15% OFF",
//   img: "https://img-prd-pim.poorvika.com/product/Realme-15-pro-5g-flowing-silver-12gb-256gb-Front-Back-View.webp"  },
//   {
//     id: 7,
//     name: "Realme 15 5G ( Flowing Silver, 12GB-256GB )",
//     color: "Cool Silver,16GB-512GB",
//     price: "₹29,999",
//     //  path: "./mobile_page",
//     // off: "36% OFF",
//   img: "https://img-prd-pim.poorvika.com/product/Realme-15-5g-flowing-silver-12gb-256gb-Front-Back-View.webp"  },
//   {
//     id: 8,
//     name: "Samsung Galaxy Z Flip7 FE 5G ( White, 8GB-256GB )",
//     color: "Platinum Silver,16GB-512GB ",
//     price: "₹95,999",
//     //  path: "./mobile_page",
//     // off: "2% OFF",
//   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-fe-5g-white-8gb-256gb-Full-View-Image.png"  },
//   {
//     id: 9,
//     name: "Vivo V60 5G ( Auspicious Gold, 16GB-512GB )",
//     color: "Luna Grey,24GB-512GB",
//     price: "₹45,999",
//     //  path: "./mobile_page",
//     // off: "10% OFF",
//   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-v60-5g-auspicious-gold-16gb-512gb-Front-Back-View.png"  },
//   {
//     id: 10,
//     name: "Tecno Pova 7 5G ( Geek Black, 8GB-256GB )",
//     color: "Cool Silver,8GB-512GB",
//     price: "₹15,999",
//     //  path: "./mobile_page",
//     // off: "20% OFF",
//   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Tecno-pova-7-5g-geek-black-8gb-256gb-Front-Back-View.png"  },
// ];
//   const product1 = [
//     {
//       id: 1,
//       name: "Apple iPhone Air ( Cloud White, 1TB )",
//       price: "₹1,49,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-cloud-white-1tb-Front-Back-View.png",
//       path: "./mobile_page",
//     },
//      {
//       id: 2,
//       name: "Apple iPhone Air ( Cloud White, 1TB )",
//       price: "₹1,19,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-cloud-white-1tb-Front-Back-View.png",
//       path: "./mobile_page",
//     },
//        {
//       id: 3,
//       name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
//       price: "₹1,39,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-cloud-white-1tb-Front-Back-View.png",
//     //   path: "./mobile_page",
//     },
//        {
//       id: 4,
//       name: "Apple iPhone Air ( Light Gold, 1TB )",
//       price: "₹1,59,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-light-gold-1tb-Front-Back-View.png",
//     //   path: "./mobile_page",
//     },
//     {
//       id: 5,
//      name: "Apple iPhone Air ( Light Gold, 1TB )",
//       price: "₹1,29,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-light-gold-1tb-Front-Back-View.png",
//     },
//     {
//       id: 6,
//       name: "Samsung Galaxy Z Flip7 5G ( Coral Red, 12GB-512GB )",
//       color: "Natural Silver,8GB-512GB",
//       price: "₹1,21,990",
//     //   path: "./mobile_page",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-5g-coral-red-12gb-512gb-Full-View.png",
//     },


//   {
//     id: 7,
//     name: "Apple iPhone 17 ( Black, 512GB )",
//     color: "Mecha Gray,16GB-512GB",
//     price: "₹1,02,990",
//     //  path: "./mobile_page",
//     // off: "28% OFF",
//   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
//   {
//     id: 8,
//     name: "Vivo Y400 5G ( Olive Green, 8GB-256GB )",
//     color: "Mica Silver,8GB-512GB",
//     price: "₹23,999",
//     //  path: "./mobile_page",
//     // off: "11% OFF",
//   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-y400-5g-olive-green-8gb-256gb-Front-Back-View.png"  },
//   ]

//     const product2 = [
//     {
//       id: 1,
//       name: "Apple iPhone 17 ( Black, 256GB )",
//       price: "₹ 82,900",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-black-256gb-Front-Back-View.png",
//       path: "./mobile_page",
//     },
//      {
//       id: 2,
//     name: "Apple iPhone 17 ( Black, 256GB )",
//       price: "₹ 82,900",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-black-256gb-Front-Back-View.png",
//       path: "./mobile_page",
//     },
//        {
//       id: 3,
//       name: "Apple iPhone 17 ( Lavender, 256GB )",
//       price: "₹82,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-lavender-256gb-Front-Back-View.png",
//     //   path: "./mobile_page",
//     },
//        {
//       id: 4,
//      name: "Apple iPhone 17 ( Lavender, 256GB )",
//       price: "₹82,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-lavender-256gb-Front-Back-View.png",
//     //   path: "./mobile_page",
//     },
//     {
//       id: 5,
//      name: "Apple iPhone 17 ( Mist Blue, 256GB )",
//       price: "₹1,29,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-mist-blue-256gb-Front-Back-View.png",
//     },
//     {
//       id: 6,
//        name: "Apple iPhone 17 ( Mist Blue, 256GB )",
//       price: "₹1,29,990",
//       img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-mist-blue-256gb-Front-Back-View.png",
//     },


//   {
//     id: 7,
//     name: "Apple iPhone 17 ( Black, 512GB )",
//     color: "Mecha Gray,16GB-512GB",
//     price: "₹1,02,990",
//     //  path: "./mobile_page",
//     // off: "28% OFF",
//   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
//   {
//    name: "Apple iPhone 17 ( Black, 512GB )",
//     color: "Mecha Gray,16GB-512GB",
//     price: "₹1,02,990",
//     //  path: "./mobile_page",
//     // off: "28% OFF",
//   img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
//   { },
//   ]
//     // ...rest products
  

//   const navigate = useNavigate();
//   const scrollRef = useRef(null);
  

//   const scroll = (dir) => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({
//         left: dir === "left" ? -400 : 400,
//         behavior: "smooth",
//       });
//     }
//   };

//   const images = [
//     "https://img-prd-pim.poorvika.com/pageimg/iPhone17-Available-Now-WB-View.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/iPhone17-Pro-Available-Now-WB-View.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/iPhone-Air-Available-Now-WB-View.webp",
//   ];

//   const [current, setCurrent] = useState(0);

//   const prevSlide = () => {
//     setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
//   };

//   const nextSlide = () => {
//     setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
//   };

//   // Auto slide
//   useEffect(() => {
//     const interval = setInterval(nextSlide, 3000);
//     return () => clearInterval(interval);
//   }, [current]);

//   return (
//     <>
    
//       <div className="relative w-full overflow-hidden  ">
//         <img
//           src={images[current]}
//           alt="slider"
//           className="w-full px-20 h-fit sm:h-[350px] md:h-[400px] lg:h-[290px] transition-all duration-700"
//         />

//         {/* Left Arrow */}
//         <button
//           onClick={prevSlide}
//           className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-white p-5 py-9 shadow"
//         >
//           <FaChevronLeft className="text-2xl sm:text-lg md:text-xl" />
//         </button>

//         {/* Right Arrow */}
//         <button
//           onClick={nextSlide}
//           className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-white p-5 py-9 shadow"
//         >
//           <FaChevronRight className="text-2xl sm:text-lg md:text-xl" />
//         </button>

//         {/* Dots */}
//         <div className="flex justify-center mt-3 space-x-2">
//           {images.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrent(index)}
//               className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${
//                 current === index ? "bg-black" : "bg-gray-400"
//               }`}
//             ></button>
//           ))}
//         </div>
//       </div>

//       {/* Mobile Section */}
//       <div className="relative w-full">
//         <div className="flex w-screen justify-between items-center p-5 mb-3  sm:mb-6">
//           <h2 className="text-xl font-bold text-gray-800">5G Mobile</h2>
//           <div className="flex gap-2">
//             <button
//               onClick={() => navigate("/laptop_all")}
//               className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline"
//             >
//               See All
//             </button>
//             <button
//               onClick={() => scroll("left")}
//               className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
//             >
//               <ChevronLeft />
//             </button>
//             <button
//               onClick={() => scroll("right")}
//               className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
//             >
//               <ChevronRight />
//             </button>
//           </div>
//         </div>

//         {/* Cards */}
//         <div ref={scrollRef} className="flex overflow-x-auto gap-4 scroll-smooth">
//           {products.map((p, i) => (
//             <div
//               key={p.id}
//               className={`min-w-[250px] max-w-[259px] rounded-xl px-10 shadow-md flex flex-col transition-transform transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer
//                 ${
//                   i % 3 === 0
//                     ? "bg-gradient-to-br from-blue-50 to-blue-100"
//                     : i % 3 === 1
//                     ? "bg-gradient-to-br from-pink-50 to-pink-100"
//                     : "bg-gradient-to-br from-green-50 to-green-100"
//                 }`}
//               onClick={() => p.path && navigate(p.path)}
//             >
//               <img
//                 src={p.img}
//                 alt={p.name}
//                 className="h-36 object-contain mb-3 transition-transform duration-500 ease-in-out hover:scale-110 hover:rotate-3"
//               />
//               <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
//                 {p.name}
//               </h3>
//               <p className="text-gray-500 text-xs">{p.color}</p>
//               <div className="flex justify-between items-center mt-3">
//                 <span className="text-[#ff7708] font-bold">{p.price}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* simple page */}
//       <div className="h-full w-full p-9">
//         <img src="https://img-prd-pim.poorvika.com/pageimg/iPhone-Air-Available-now-Web.webp" alt="" />
//       </div>

//       {/* Mobile Section */}
//     <div className="relative w-full">
//   {/* Header */}
//   <div className="flex flex-col sm:flex-row w-full justify-between items-start sm:items-center p-5 mb-3 gap-3">
//     <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Apple iPhone Air</h2>
//     <div className="flex gap-2 items-center">
//       <button
//         onClick={() => navigate("/laptop_all")}
//         className="text-blue-600 text-sm sm:text-base font-semibold hover:underline"
//       >
//         See All
//       </button>
//       <button
//         onClick={() => scroll("left")}
//         className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
//       >
//         <ChevronLeft />
//       </button>
//       <button
//         onClick={() => scroll("right")}
//         className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
//       >
//         <ChevronRight />
//       </button>
//     </div>
//   </div>

//   {/* Cards */}
//   <div
//     ref={scrollRef}
//     className="flex overflow-x-auto gap-4 scroll-smooth pb-4"
//   >
//     {product1.map((p, i) => (
//       <div
//         key={p.id}
//         className={`flex-shrink-0 w-60 sm:w-64 md:w-72 lg:w-80 rounded-xl px-4 py-5 shadow-md flex flex-col transition-transform transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer
//           ${
//             i % 3 === 0
//               ? "bg-gradient-to-br from-blue-50 to-blue-100"
//               : i % 3 === 1
//               ? "bg-gradient-to-br from-pink-50 to-pink-100"
//               : "bg-gradient-to-br from-green-50 to-green-100"
//           }`}
//         onClick={() => p.path && navigate(p.path)}
//       >
//         <img
//           src={p.img}
//           alt={p.name}
//           className="h-36 sm:h-40 md:h-44 lg:h-48 object-contain mb-3 transition-transform duration-500 ease-in-out hover:scale-110 hover:rotate-3"
//         />
//         <h3 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-2">
//           {p.name}
//         </h3>
//         <p className="text-gray-500 text-xs sm:text-sm">{p.color}</p>
//         <div className="flex justify-between items-center mt-3">
//           <span className="text-[#ff7708] font-bold">{p.price}</span>
//         </div>
//       </div>
//     ))}
//   </div>
// </div>

//        {/* simple page */}
//      <div className="h-full w-full p-4 flex justify-center items-center">
//   <img
//     src="https://img-prd-pim.poorvika.com/pageimg/iPhone-17-Magichromatic-Available-Now-Web.webp"
//     alt="iPhone 17"
//     className=""
//   />
// </div>



//       {/* Apple iPhone 17 */}
//       <div className="relative w-full">
//         <div className="flex w-screen sm:flex-row justify-between  sm:items-center items-center p-5 mb-3">
//           <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Apple iPhone Air</h2>
//           <div className="flex gap-2  sm:text-base items-center">
//             <button
//               onClick={() => navigate("/laptop_all")}
//               className="text-blue-600 sm:text-base text-xs  md:text-base font-semibold hover:underline"
//             >
//               See All
//             </button>
//             <button
//               onClick={() => scroll("left")}
//               className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
//             >
//               <ChevronLeft />
//             </button>
//             <button
//               onClick={() => scroll("right")}
//               className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
//             >
//               <ChevronRight />
//             </button>
//           </div>
//         </div>

//         {/* Cards */}
//         <div ref={scrollRef} className="flex overflow-x-auto gap-4 scroll-smooth">
//           {product2.map((p, i) => (
//             <div
//               key={p.id}
//               className={`min-w-[250px] max-w-[259px] sm:w-64 md:w-72 lg:w-80 rounded-xl px-10 shadow-md flex flex-col transition-transform transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer
//                 ${
//                   i % 3 === 0
//                     ? "bg-gradient-to-br from-blue-50 to-blue-100"
//                     : i % 3 === 1
//                     ? "bg-gradient-to-br from-pink-50 to-pink-100"
//                     : "bg-gradient-to-br from-green-50 to-green-100"
//                 }`}
//               onClick={() => p.path && navigate(p.path)}
//             >
//               <img
//                 src={p.img}
//                 alt={p.name}
//                 className="h-36 object-contain mb-3 sm:h-40 md:h-44 lg:h-48 transition-transform duration-500 ease-in-out hover:scale-110 hover:rotate-3"
//               />
//               <h3 className="text-sm font-semibold sm:text-base  text-gray-800 line-clamp-2">
//                 {p.name}
//               </h3>
//               <p className="text-gray-500 sm:text-sm text-xs">{p.color}</p>
//               <div className="flex justify-between items-center mt-3">
//                 <span className="text-[#ff7708] font-bold">{p.price}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>


//        {/* apple */}
//    <div className="w-full p-4 md:p-9 space-y-10">

//   {/* Hero Image */}
//   <img
//     src="https://img-prd-pim.poorvika.com/pageimg/iPhone-17-PRO-Pre-book-1.webp"
//     alt="iPhone 17 Pro"
//     className="w-full h-auto rounded-lg"
//   />

//   {/* First Section */}
//   <div className="flex flex-col md:flex-row gap-6">
//     {/* Left */}
//     <div className="md:w-1/2 text-gray-700">
//       <h1 className="text-lg md:text-2xl">
//         Meet the iPhone Air - the thinnest iPhone ever, packed with pro-level power inside! More durable than any previous iPhone. Featuring the best display yet with Ceramic Shield 2 on the front! Feel the speed with the powerful A19 Pro chip! Snap stunning shots with the advanced 48MP Fusion camera system! And stay perfectly in frame with the new Center Stage front camera!
//       </h1>
//     </div>
//     {/* Right */}
//     <div className="md:w-1/2">
//       <img
//         src="https://img-prd-pim.poorvika.com/pageimg/iphone-air-at-poorvika-w.webp"
//         alt="iPhone Air"
//         className="w-full h-auto rounded-lg"
//       />
//     </div>
//   </div>

//   {/* Second Section */}
//   <div className="flex flex-col items-center gap-6">
//     <h2 className="text-3xl text-center font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
//       iPhone 17
//     </h2>
//     <div className="flex flex-col md:flex-row gap-6">
//       {/* Left */}
//       <div className="md:w-1/2 text-gray-700">
//         <h1 className="text-lg md:text-2xl">
//           Get ready for more! The Apple iPhone 17 is even more delightful and more durable than ever! Enjoy our best display with ProMotion up to 120Hz and the new Ceramic Shield 2 on the front! Power through your day with advanced performance and capture stunning shots with the 48MP Dual Fusion camera system. Plus, the new Center Stage front camera keeps you perfectly framed every time!
//         </h1>
//       </div>
//       {/* Right */}
//       <div className="md:w-1/2">
//         <img
//           src="https://img-prd-pim.poorvika.com/pageimg/iphone-air-at-poorvika-w.webp"
//           alt="iPhone 17"
//           className="w-full h-auto rounded-lg"
//         />
//       </div>
//     </div>
//   </div>

//   {/* Comparison Section */}
//   <div className="flex justify-center">
//     <img
//       src="https://img-prd-pim.poorvika.com/pageimg/Compare-which-iPhone-is-right-for-you-compare-now-W.webp"
//       alt="Compare iPhones"
//       className="w-full md:w-[120%] h-auto rounded-lg"
//     />
//   </div>

// </div>


       
      
//     </>
//   );
// }


import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; 
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"; 
import { useNavigate } from "react-router-dom";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";

export default function Mobile_All() {
  const navigate = useNavigate();

   const products = [
    {
      id: 1,
      name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
      price: "₹1,49,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png",
      path: "./mobile_page",
    },
       {
      id: 1,
      name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
      price: "₹1,49,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png",
      path: "./mobile_page",
    },
       {
      id: 1,
      name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
      price: "₹1,49,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png",
      path: "./mobile_page",
    },
    {
      id: 2,
      name: "Samsung Galaxy Z Fold7 5G ( Blue Shadow, 12GB-512GB )",
      color: "Carbon Black,8GB-512GB",
      price: "₹1,86,999",
      path: "./mobile_page",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-fold-7-5g-blue-shadow-512gb-12gb-ram-Front-Back-Fold-View.png",
    },
    {
      id: 3,
      name: "Samsung Galaxy Z Flip7 5G ( Coral Red, 12GB-512GB )",
      color: "Natural Silver,8GB-512GB",
      price: "₹1,21,990",
      path: "./mobile_page",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-5g-coral-red-12gb-512gb-Full-View.png",
    },


  {
    id: 4,
    name: "Apple iPhone 17 ( Black, 512GB )",
    color: "Mecha Gray,16GB-512GB",
    price: "₹1,02,990",
     path: "./mobile_page",
    // off: "28% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
  {
    id: 5,
    name: "Vivo Y400 5G ( Olive Green, 8GB-256GB )",
    color: "Mica Silver,8GB-512GB",
    price: "₹23,999",
     path: "./mobile_page",
    // off: "11% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-y400-5g-olive-green-8gb-256gb-Front-Back-View.png"  },
  {
    id: 6,
    name: "Realme 15 Pro 5G ( Flowing Silver, 12GB-256GB )",
    color: "Arctic Grey,8GB-512GB",
    price: "₹35,999",
     path: "./mobile_page",
    // off: "15% OFF",
  img: "https://img-prd-pim.poorvika.com/product/Realme-15-pro-5g-flowing-silver-12gb-256gb-Front-Back-View.webp"  },
  {
    id: 7,
    name: "Realme 15 5G ( Flowing Silver, 12GB-256GB )",
    color: "Cool Silver,16GB-512GB",
    price: "₹29,999",
     path: "./mobile_page",
    // off: "36% OFF",
  img: "https://img-prd-pim.poorvika.com/product/Realme-15-5g-flowing-silver-12gb-256gb-Front-Back-View.webp"  },
  {
    id: 8,
    name: "Samsung Galaxy Z Flip7 FE 5G ( White, 8GB-256GB )",
    color: "Platinum Silver,16GB-512GB ",
    price: "₹95,999",
     path: "./mobile_page",
    // off: "2% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-fe-5g-white-8gb-256gb-Full-View-Image.png"  },
  {
    id: 9,
    name: "Vivo V60 5G ( Auspicious Gold, 16GB-512GB )",
    color: "Luna Grey,24GB-512GB",
    price: "₹45,999",
     path: "./mobile_page",
    // off: "10% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-v60-5g-auspicious-gold-16gb-512gb-Front-Back-View.png"  },
  {
    id: 10,
    name: "Tecno Pova 7 5G ( Geek Black, 8GB-256GB )",
    color: "Cool Silver,8GB-512GB",
    price: "₹15,999",
     path: "./mobile_page",
    // off: "20% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Tecno-pova-7-5g-geek-black-8gb-256gb-Front-Back-View.png"  },
];
  const product1 = [
    {
      id: 1,
      name: "Apple iPhone Air ( Cloud White, 1TB )",
      price: "₹1,49,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-cloud-white-1tb-Front-Back-View.png",
      path: "./mobile_page",
    },
     {
      id: 2,
      name: "Apple iPhone Air ( Cloud White, 1TB )",
      price: "₹1,19,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-cloud-white-1tb-Front-Back-View.png",
      path: "./mobile_page",
    },
       {
      id: 3,
      name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
      price: "₹1,39,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-cloud-white-1tb-Front-Back-View.png",
    //   path: "./mobile_page",
    },
       {
      id: 4,
      name: "Apple iPhone Air ( Light Gold, 1TB )",
      price: "₹1,59,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-light-gold-1tb-Front-Back-View.png",
    //   path: "./mobile_page",
    },
    {
      id: 5,
     name: "Apple iPhone Air ( Light Gold, 1TB )",
      price: "₹1,29,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=168,height=168,quality=75/product/Apple-iphone-air-light-gold-1tb-Front-Back-View.png",
    },
    {
      id: 6,
      name: "Samsung Galaxy Z Flip7 5G ( Coral Red, 12GB-512GB )",
      color: "Natural Silver,8GB-512GB",
      price: "₹1,21,990",
    //   path: "./mobile_page",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-5g-coral-red-12gb-512gb-Full-View.png",
    },


  {
    id: 7,
    name: "Apple iPhone 17 ( Black, 512GB )",
    color: "Mecha Gray,16GB-512GB",
    price: "₹1,02,990",
    //  path: "./mobile_page",
    // off: "28% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
  {
    id: 8,
    name: "Vivo Y400 5G ( Olive Green, 8GB-256GB )",
    color: "Mica Silver,8GB-512GB",
    price: "₹23,999",
    //  path: "./mobile_page",
    // off: "11% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-y400-5g-olive-green-8gb-256gb-Front-Back-View.png"  },
  ]

    const product2 = [
    {
      id: 1,
      name: "Apple iPhone 17 ( Black, 256GB )",
      price: "₹ 82,900",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-black-256gb-Front-Back-View.png",
      path: "./mobile_page",
    },
     {
      id: 2,
    name: "Apple iPhone 17 ( Black, 256GB )",
      price: "₹ 82,900",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-black-256gb-Front-Back-View.png",
      path: "./mobile_page",
    },
       {
      id: 3,
      name: "Apple iPhone 17 ( Lavender, 256GB )",
      price: "₹82,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-lavender-256gb-Front-Back-View.png",
    //   path: "./mobile_page",
    },
       {
      id: 4,
     name: "Apple iPhone 17 ( Lavender, 256GB )",
      price: "₹82,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-lavender-256gb-Front-Back-View.png",
    //   path: "./mobile_page",
    },
    {
      id: 5,
     name: "Apple iPhone 17 ( Mist Blue, 256GB )",
      price: "₹1,29,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-mist-blue-256gb-Front-Back-View.png",
    },
    {
      id: 6,
       name: "Apple iPhone 17 ( Mist Blue, 256GB )",
      price: "₹1,29,990",
      img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=240,height=240,quality=75/product/Apple-iphone-17-mist-blue-256gb-Front-Back-View.png",
    },


  {
    id: 7,
    name: "Apple iPhone 17 ( Black, 512GB )",
    color: "Mecha Gray,16GB-512GB",
    price: "₹1,02,990",
    //  path: "./mobile_page",
    // off: "28% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
  {
   name: "Apple iPhone 17 ( Black, 512GB )",
    color: "Mecha Gray,16GB-512GB",
    price: "₹1,02,990",
    //  path: "./mobile_page",
    // off: "28% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
  { },
  ]
  // Separate refs for each section
  const scrollRef1 = useRef(null);
  const scrollRef2 = useRef(null);
  const scrollRef3 = useRef(null);

  const scroll = (ref, dir) => {
    if (ref.current) {
      ref.current.scrollBy({
        left: dir === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  // Image slider
  const images = [
    "https://img-prd-pim.poorvika.com/pageimg/iPhone17-Available-Now-WB-View.webp",
    "https://img-prd-pim.poorvika.com/pageimg/iPhone17-Pro-Available-Now-WB-View.webp",
    "https://img-prd-pim.poorvika.com/pageimg/iPhone-Air-Available-Now-WB-View.webp",
  ];
  const [current, setCurrent] = useState(0);

  const prevSlide = () => setCurrent(current === 0 ? images.length - 1 : current - 1);
  const nextSlide = () => setCurrent(current === images.length - 1 ? 0 : current + 1);

  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [current]);

  // Card Component (reusable)
  const ProductCard = ({ p, i }) => (
    <div
      key={i}
      className={`flex-shrink-0 w-40 sm:w-48 md:w-60 lg:w-72 rounded-xl p-4 shadow-md flex flex-col transition-transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer
        ${i % 3 === 0 ? "bg-gradient-to-br from-blue-50 to-blue-100"
        : i % 3 === 1 ? "bg-gradient-to-br from-pink-50 to-pink-100"
        : "bg-gradient-to-br from-green-50 to-green-100"}`}
      onClick={() => p.path && navigate(p.path)}
    >
      <img
        src={p.img}
        alt={p.name}
        className="h-28 sm:h-36 md:h-44 lg:h-52 object-contain mb-3 transition-transform duration-500 hover:scale-110 hover:rotate-3"
      />
      <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-800 line-clamp-2">
        {p.name}
      </h3>
      <p className="text-gray-500 text-[10px] sm:text-xs md:text-sm">{p.color}</p>
      <span className="text-[#ff7708] font-bold mt-2">{p.price}</span>
    </div>
  );

  return (
    <div className="w-full">
      {/* Slider */}
      <div className="relative w-full overflow-hidden">
        <img src={images[current]} alt="slider"
          className="w-full h-40 sm:h-56 md:h-72 lg:h-80  p-1 object-cover transition-all duration-700"
        />
        <button onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-amber-600 hover:bg-white p-2 sm:p-3 rounded-full shadow">
          <FaChevronLeft />
        </button>
        <button onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-amber-600 hover:bg-white p-2 sm:p-3 rounded-full shadow">
          <FaChevronRight />
        </button>
        <div className="flex justify-center mt-2 space-x-2">
          {images.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${current === i ? "bg-black" : "bg-gray-400"}`} />
          ))}
        </div>
      </div>

      {/* Section 1 */}
      <div className="p-5">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">5G Mobile</h2>
          <div className="flex gap-2">
            <button onClick={() => navigate("/laptop_all")}
              className="text-blue-600 text-xs sm:text-sm md:text-base hover:underline">See All</button>
            <button onClick={() => scroll(scrollRef1, "left")} className="p-2 bg-gray-200 rounded-full"><ChevronLeft /></button>
            <button onClick={() => scroll(scrollRef1, "right")} className="p-2 bg-gray-200 rounded-full"><ChevronRight /></button>
          </div>
        </div>
        <div ref={scrollRef1} className="flex overflow-x-auto gap-3 scroll-smooth pb-3">
          {products.map((p, i) => <ProductCard key={i} p={p} i={i} 

            
          />)}
        </div>
      </div>
  {/* simple page */}
      <div className="h-full w-full p-9">
         <img src="https://img-prd-pim.poorvika.com/pageimg/iPhone-Air-Available-now-Web.webp" alt="" />
       </div>
      {/* Section 2 */}
      <div className="p-5">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800"> iPhone Air</h2>
          <div className="flex gap-2">
            <button onClick={() => navigate("/laptop_all")}
              className="text-blue-600 text-xs sm:text-sm sm:gap-6 md:text-base hover:underline">See All</button>
            <button onClick={() => scroll(scrollRef2, "left")} className="p-2 bg-gray-200 rounded-full"><ChevronLeft /></button>
            <button onClick={() => scroll(scrollRef2, "right")} className="p-2 bg-gray-200 rounded-full"><ChevronRight /></button>
          </div>
        </div>
        <div ref={scrollRef2} className="flex overflow-x-auto gap-3 scroll-smooth pb-3">
          {product1.map((p, i) => <ProductCard key={i} p={p} i={i} />)}
        </div>
      </div>
 {/* simple page */}
     <div className="h-full w-full p-4 flex justify-center items-center">
  <img
    src="https://img-prd-pim.poorvika.com/pageimg/iPhone-17-Magichromatic-Available-Now-Web.webp"
    alt="iPhone 17"
    className=""
  />
</div>
      {/* Section 3 */}
      <div className="p-5">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800"> iPhone 17</h2>
          <div className="flex gap-2">
            <button onClick={() => navigate("/laptop_all")}
              className="text-blue-600 text-xs sm:text-sm md:text-base hover:underline sm:px-5">See All</button>
            <button onClick={() => scroll(scrollRef3, "left")} className="p-2 bg-gray-200 rounded-full"><ChevronLeft /></button>
            <button onClick={() => scroll(scrollRef3, "right")} className="p-2 bg-gray-200 rounded-full"><ChevronRight /></button>
          </div>
        </div>
        <div ref={scrollRef3} className="flex overflow-x-auto gap-3 scroll-smooth pb-3">
          {product2.map((p, i) => <ProductCard key={i} p={p} i={i} />)}
        </div>
      </div>
      <div className="w-full p-4 md:p-9 space-y-10">

  {/* Hero Image */}
  <img
    src="https://img-prd-pim.poorvika.com/pageimg/iPhone-17-PRO-Pre-book-1.webp"
    alt="iPhone 17 Pro"
    className="w-full h-auto rounded-lg"
  />

  {/* First Section */}
  <div className="flex flex-col md:flex-row gap-6">
    {/* Left */}
    <div className="md:w-1/2 text-gray-700">
      <h1 className="text-lg md:text-2xl">
        Meet the iPhone Air - the thinnest iPhone ever, packed with pro-level power inside! More durable than any previous iPhone. Featuring the best display yet with Ceramic Shield 2 on the front! Feel the speed with the powerful A19 Pro chip! Snap stunning shots with the advanced 48MP Fusion camera system! And stay perfectly in frame with the new Center Stage front camera!
      </h1>
    </div>
    {/* Right */}
    <div className="md:w-1/2">
      <img
        src="https://img-prd-pim.poorvika.com/pageimg/iphone-air-at-poorvika-w.webp"
        alt="iPhone Air"
        className="w-full h-auto rounded-lg"
      />
    </div>
  </div>

  {/* Second Section */}
  <div className="flex flex-col items-center gap-6">
    <h2 className="text-3xl text-center font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
      iPhone 17
    </h2>
    <div className="flex flex-col md:flex-row gap-6">
      {/* Left */}
      <div className="md:w-1/2 text-gray-700">
        <h1 className="text-lg md:text-2xl">
          Get ready for more! The Apple iPhone 17 is even more delightful and more durable than ever! Enjoy our best display with ProMotion up to 120Hz and the new Ceramic Shield 2 on the front! Power through your day with advanced performance and capture stunning shots with the 48MP Dual Fusion camera system. Plus, the new Center Stage front camera keeps you perfectly framed every time!
        </h1>
      </div>
      {/* Right */}
      <div className="md:w-1/2">
        <img
          src="https://img-prd-pim.poorvika.com/pageimg/iphone-air-at-poorvika-w.webp"
          alt="iPhone 17"
          className="w-full h-auto rounded-lg"
        />
      </div>
    </div>
  </div>

  {/* Comparison Section */}
  <div className="flex justify-center">
    <img
      src="https://img-prd-pim.poorvika.com/pageimg/Compare-which-iPhone-is-right-for-you-compare-now-W.webp"
      alt="Compare iPhones"
      className="w-full md:w-[120%] h-auto rounded-lg"
    />
  </div>

    </div>


    <footer className="bg-white font-bold text-black px-4 sm:px-6 md:px-12 py-6 border-t">
          {/* Top Social Icons */}
          <div className="flex justify-center flex-wrap border-b pb-4 gap-3 sm:gap-4 text-xs sm:text-sm">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-2 sm:px-4 py-2 hover:opacity-80"
            >
              <FaWhatsapp className="mr-2 text-green-500 text-lg" /> WhatsApp Us
            </a>
            <a
              href="tel:+919876543210"
              className="flex items-center px-2 sm:px-4 py-2 hover:opacity-80"
            >
              <FaPhoneAlt className="mr-2 text-blue-500 text-lg" /> Talk To Us
            </a>
            {/* <a ... /> */}
            {/* <a ... /> */}
            {/* <a ... /> */}
            <a
              href="https://www.youtube.com/poorvika"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-2 sm:px-4 py-2 hover:opacity-80"
            >
              <FaYoutube className="mr-2 text-red-600 text-lg" /> @Poorvika
            </a>
            <a
              href="https://www.linkedin.com/in/avinash-dubey-13a688224/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-2 sm:px-4 py-2 hover:opacity-80"
            >
              <FaLinkedin className="mr-2 text-blue-600 text-lg" /> @Poorvika
            </a>
          </div>
    
          {/* Main Footer Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-9 mt-6 text-sm">
            <div>
              <h3 className="font-bold mb-2 text-base">Contact Information</h3>
              <p className="text-gray-700 font-normal text-sm sm:text-base">
                <strong>Head Office</strong> <br />
                Poorvika Mobiles Pvt Ltd <br />
                Admin Office No.30, Arcot Road, <br />
                Kodambakkam, Chennai-600 024.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-2 text-base">Support</h3>
              <ul className="space-y-1 text-gray-700 font-normal">
                <li><a href="#" className="hover:underline">Contact Us</a></li>
                <li><a href="#" className="hover:underline">Site Map</a></li>
                <li><a href="#" className="hover:underline">One Assist</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2 text-base">Policies</h3>
              <ul className="space-y-1 text-gray-700 font-normal">
                <li><a href="#" className="hover:underline">T & C</a></li>
                <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                <li><a href="#" className="hover:underline">CSR & Whistle Blower Policy</a></li>
                <li><a href="#" className="hover:underline">Return, Replacement & Refund</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2 text-base">Opportunities</h3>
              <a href="#" className="hover:underline text-gray-700 font-normal">Careers</a>
            </div>
            <div>
              <h3 className="font-bold mb-2 text-base">Know More</h3>
              <ul className="space-y-1 text-gray-700 font-normal">
                <li><a href="#" className="hover:underline">About Us</a></li>
                <li><a href="#" className="hover:underline">Our Stores</a></li>
                <li><a href="#" className="hover:underline">Service Centres</a></li>
              </ul>
            </div>
          </div>
    
          {/* About Section */}
          <div className="mt-8 text-xs sm:text-sm leading-relaxed text-gray-700 font-normal">
            <h3 className="font-bold text-base">About Us:</h3>
            <p className="mt-2">
              Poorvika leads India as the Largest Tech and Appliance Omnichannel
              Retailer, using innovative strategies that provide wider access to
              latest Premium Technology. Our services span across 470+ Showrooms in
              India, covering Tamil Nadu, Karnataka, Pondicherry, and Maharashtra,
              including an ever-growing legacy of Poorvika Appliances Showrooms in
              Tamil Nadu. Poorvika sells a wide category of Gadgets and Appliances,
              both Online and Offline ranging from the Best Smartphones, ACs,
              Refrigerators, Washing Machines, Laptops, All-in-one PCs, Customized
              PCs, Gaming Gears, Smart Devices, Smart TVs, Peripherals to many
              remarkable Accessories and Household Needs. Through www.poorvika.com,
              Poorvika's popular E-Commerce portal, Customers across India place
              their orders in just a click and gets them delivered Safely...
            </p>
          </div>
    
          {/* Bottom Section */}
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
            <div className="flex gap-3">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe9fXKmLVufZYVfBEouJOFaCdExjozEbFrkQ&s"
                alt="Google Play"
                className="h-20 sm:h-30 lg:h-30"
              />
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJpGdTsZwZpjg4U08tTUqXZI2C7Jcp6NxjZRibju1uN7bBnXTpnHIsJ0Q&s"
                alt="App Store"
                className="h-20 sm:h-30 lg:h-30"
              />
            </div>
            <p className="mt-4 md:mt-0 flex items-center text-center">
              <FaRegCopyright className="mr-1" /> 2025 Poorvika Mobiles Pvt Ltd
            </p>
          </div>
          <div className="flex flex-col items-center p-4">
      <p className="font-semibold mb-3 text-center text-sm sm:text-base">
        Our EMI Partners
      </p>
      
      <div className="flex flex-wrap justify-center gap-4">
        <img
          src="https://img.poorvika.com/cdn-cgi/image/width=772,height=454,quality=50/common/bajaj.png"
          alt="Bajaj Finserv"
          className="h-6 sm:h-8 object-contain"
        />
        <img
          src="https://img.poorvika.com/cdn-cgi/image/width=772,height=454,quality=50/common/foot-hdfc.png"
          alt="HDFC Bank"
          className="h-6 sm:h-8 object-contain"
        />
        <img
          src="https://img.poorvika.com/cdn-cgi/image/width=772,height=454,quality=50/common/home-credit.png"
          alt="Home Credit"
          className="h-6 sm:h-8 object-contain"
        />
      </div>
    </div>
        </footer>
    </div>
  );
}
















