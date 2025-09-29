// import React, { useRef } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const Electronic_detail2 = () => {
//   const scrollRef = useRef(null);

//   const scroll = (dir) => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({
//         left: dir === "left" ? -500 : 500, // adjust scroll step
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <>
//       <div className="h-full w-full p-10">
//         {/* Banner */}
//         <img src="https://img-prd-pim.poorvika.com/pageimg/Think-AC-Think-Poorvika-682db2ff7713f.webp" />

//         {/* Info Section */}
//         <div className="h-full w-full bg-white">
//           <h1 className="text-2xl ">
//             <span className="text-3xl font-bold">
//               Explore the Best Air Conditioners. Check Out the Latest AC Offers
//             </span>
//             <br />
//             <br />
//             Air conditioners offer efficient cooling with quiet performance.
//             Choose 1-ton for small rooms, 1.5-ton for medium, and 2-ton for large
//             spaces. Features include inverter tech, auto-clean, smart controls,
//             and air purification. Discover Poorvika’s range of Window and Split
//             ACs with cashback deals, EMI offers, and discounts.
//           </h1>
//         </div>

//         {/* AC Types */}
//         <div className="h-full w-full bg-white flex p-20 gap-6 justify-center">
//           <img
//             src="https://img-prd-pim.poorvika.com/pageimg/split-air-conditioner.webp"
//             className="h-73 w-90"
//           />
//           <img
//             src="https://img-prd-pim.poorvika.com/pageimg/window-air-conditioner-6838627d6fb79.webp"
//             className="h-73 w-90"
//           />
//           <img
//             src="https://img-prd-pim.poorvika.com/pageimg/cassette-air-conditioner-6838627ce3e45.webp"
//             className="h-73 w-90"
//           />
//         </div>

//         {/* Brand Carousel */}
//         <div className="w-full h-full py-3">
//           <h1 className="text-center font-bold text-2xl text-gray-500">Brand</h1>

//           <div className="relative mt-6 w-[1200px] p-10">
//             {/* Left Button */}
//             <button
//               onClick={() => scroll("left")}
//               className="absolute left-0 top-1/2 -translate-y-1/2  shadow-md z-10"
//             >
//               <ChevronLeft className="text-4xl bg-amber-600 font-bold  " />
//             </button>

           
//             <div
//               ref={scrollRef}
//               className="flex overflow-x-auto gap-5 px-10 scrollbar-hide"
//               style={{ scrollBehavior: "smooth" }}
//             >
//               <img
//                 className="h-20 w-40 flex-shrink-0 object-contain"
//                 src="https://img-prd-pim.poorvika.com/pageimg/bluestar-AC.webp"
//               />
//               <img
//                 className="h-20 w-40 flex-shrink-0 object-contain"
//                 src="https://img-prd-pim.poorvika.com/pageimg/daikin-AC.webp"
//               />
//               <img
//                 className="h-20 w-40 flex-shrink-0 object-contain"
//                 src="https://img-prd-pim.poorvika.com/pageimg/General-AC.webp"
//               />
//               <img
//                 className="h-20 w-40 flex-shrink-0 object-contain"
//                 src="https://img-prd-pim.poorvika.com/pageimg/godrej-AC.webp"
//               />
//               <img
//                 className="h-20 w-40 flex-shrink-0 object-contain"
//                 src="https://img-prd-pim.poorvika.com/pageimg/haier-AC.webp"
//               />
//               <img
//                 className="h-20 w-40 flex-shrink-0 object-contain"
//                 src="https://img-prd-pim.poorvika.com/pageimg/lg-Ac.webp"
//               />
//               <img
//                 className="h-20 w-40 flex-shrink-0 object-contain"
//                 src="https://img-prd-pim.poorvika.com/pageimg/lloyd-AC.webp"
//               />
//               <img
//                 className="h-20 w-40 flex-shrink-0 object-contain"
//                 src="https://img-prd-pim.poorvika.com/pageimg/Mistsubishi-6838627c26e87.webp"
//               />
//               <img
//                 className="h-20 w-40 flex-shrink-0 object-contain"
//                 src="https://img-prd-pim.poorvika.com/pageimg/samsung-Ac.webp"
//               />
//               <img
//                 className="h-20 w-40 flex-shrink-0 object-contain"
//                 src="https://img-prd-pim.poorvika.com/pageimg/voltas-Ac.webp"
//               />
//             </div>

//             {/* Right Button */}
//             <button
//               onClick={() => scroll("right")}
//               className="absolute right-0 top-1/2 -translate-y-1/2  shadow-md z-10"
//             >
//               <ChevronRight  className="text-4xl bg-amber-600 font-bold  " />
//             </button>
//           </div>
//         </div>

//              <div className="h-full w-full  ">
//              <h1 className="text-start text-2xl px-22 font-bold text-black">Select the right Tonnage</h1>

//          <div className="h-full w-full bg-white flex px-20 py-9  gap-6 justify-center">
//           <img
//             src="https://img-prd-pim.poorvika.com/pageimg/1-ton-ac.webp"
//             className="h-73 w-90"
//           />
//           <img
//             src="https://img-prd-pim.poorvika.com/pageimg/1.5-ton.webp"
//             className="h-73 w-90"
//           />
//           <img
//             src="https://img-prd-pim.poorvika.com/pageimg/2-ton-ac.webp"
//             className="h-73 w-90"
//           />
//         </div>
//         </div>
//         <div className="h-full w-full  ">
        
//         <h1 className="text-start text-2xl px-18 font-bold text-black">Inverter Type</h1>
//         <div className="h-full w-full bg-white flex px-20 py-9 gap-6 justify-center">
//           <img
//             src="https://img-prd-pim.poorvika.com/pageimg/single-invertor.webp"
//             className="h-73 w-90"
//           />
//           <img
//             src="https://img-prd-pim.poorvika.com/pageimg/dual-invertor.webp"
//             className="h-73 w-90"
//           />
//           <img
//             src="https://img-prd-pim.poorvika.com/pageimg/triple-invertor.webp"
//             className="h-73 w-90"
//           />
//         </div>
//         </div>

//         {/* DAIKIN AC page*/}


//          {/* Brand */}
//                <div className="w-full h-full  py-15">
//               <h1 className="text-start px-20   font-bold text-2xl text-black"> For You budge</h1>
//                            <div className="flex flex-wrap justify-center gap-5 mt-6">
//           <img  className="h-40 w-fit"  src="https://img-prd-pim.poorvika.com/pageimg/below-34999.webp"/>
//           <img className="h-40 w-fit"  src="https://img-prd-pim.poorvika.com/pageimg/34999-40000.webp"/>
//           <img className="h-40 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/34999-40000.webp"/>
//           <img className="h-40 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/49999-59999.webp"/>
//           <img className="h-40 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/60000-69999.webp"/>
//           <img className="h-40 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/above70000.webp"/>
//                            </div>


//                </div>

//                {/* VOLTAS AC */}

//             <div className="h-full w-full py-0 ">
//                 <img src="https://img-prd-pim.poorvika.com/pageimg/banner-3-ac-2025.webp" 
//                   className="h-[450px] w-screen p-20" />
//             </div>
//       </div>
//     </>
//   );
// };

// export default Electronic_detail2;
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Electronic_detail2 = () => {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -500 : 500,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <div className="h-full w-full p-4 sm:p-6 md:p-10">
        {/* Banner */}
        <img
          src="https://img-prd-pim.poorvika.com/pageimg/Think-AC-Think-Poorvika-682db2ff7713f.webp"
          className="w-full h-40 sm:h-56 md:h-80 lg:h-[400px] object-cover rounded-lg"
          alt="AC Banner"
        />

        {/* Info Section */}
        <div className="h-full w-full bg-white mt-6">
          <h1 className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed px-2 sm:px-6 md:px-10">
            <span className="text-lg sm:text-2xl md:text-3xl font-bold text-black">
              Explore the Best Air Conditioners. Check Out the Latest AC Offers
            </span>
            <br />
            <br />
            Air conditioners offer efficient cooling with quiet performance.
            Choose 1-ton for small rooms, 1.5-ton for medium, and 2-ton for large
            spaces. Features include inverter tech, auto-clean, smart controls,
            and air purification. Discover Poorvika’s range of Window and Split
            ACs with cashback deals, EMI offers, and discounts.
          </h1>
        </div>

        {/* AC Types */}
        <div className="w-full bg-white grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 mt-8 px-2 sm:px-6 md:px-20">
          {[
            "split-air-conditioner.webp",
            "window-air-conditioner-6838627d6fb79.webp",
            "cassette-air-conditioner-6838627ce3e45.webp",
          ].map((img, i) => (
            <img
              key={i}
              src={`https://img-prd-pim.poorvika.com/pageimg/${img}`}
              className="w-full h-32 sm:h-44 md:h-60 object-contain"
              alt="AC Type"
            />
          ))}
        </div>

        {/* Brand Carousel */}
        <div className="w-full h-full py-6">
          <h1 className="text-center font-bold text-xl sm:text-2xl text-gray-600">
            Brand
          </h1>

          <div className="relative mt-6 w-full">
            {/* Left Button (hidden on small screens) */}
            <button
              onClick={() => scroll("left")}
              className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 shadow-md z-10 bg-white rounded-full p-2"
            >
              <ChevronLeft className="text-2xl md:text-3xl text-amber-600" />
            </button>

            {/* Scrollable Brands */}
            <div
              ref={scrollRef}
              className="flex overflow-x-auto gap-4 sm:gap-6 px-4 sm:px-10 scrollbar-hide"
              style={{ scrollBehavior: "smooth" }}
            >
              {[
                "bluestar-AC.webp",
                "daikin-AC.webp",
                "General-AC.webp",
                "godrej-AC.webp",
                "haier-AC.webp",
                "lg-Ac.webp",
                "lloyd-AC.webp",
                "Mistsubishi-6838627c26e87.webp",
                "samsung-Ac.webp",
                "voltas-Ac.webp",
              ].map((img, i) => (
                <img
                  key={i}
                  className="h-16 sm:h-20 w-32 sm:w-40 flex-shrink-0 object-contain"
                  src={`https://img-prd-pim.poorvika.com/pageimg/${img}`}
                  alt="Brand"
                />
              ))}
            </div>

            {/* Right Button (hidden on small screens) */}
            <button
              onClick={() => scroll("right")}
              className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 shadow-md z-10 bg-white rounded-full p-2"
            >
              <ChevronRight className="text-2xl md:text-3xl text-amber-600" />
            </button>
          </div>
        </div>

        {/* Tonnage Section */}
        <div className="w-full mt-10">
          <h1 className="text-lg sm:text-xl md:text-2xl px-4 sm:px-10 font-bold text-black">
            Select the right Tonnage
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 mt-6 px-4 sm:px-10">
            {["1-ton-ac.webp", "1.5-ton.webp", "2-ton-ac.webp"].map((img, i) => (
              <img
                key={i}
                src={`https://img-prd-pim.poorvika.com/pageimg/${img}`}
                className="w-full h-32 sm:h-44 md:h-60 object-contain"
                alt="Tonnage"
              />
            ))}
          </div>
        </div>

        {/* Inverter Type */}
        <div className="w-full mt-10">
          <h1 className="text-lg sm:text-xl md:text-2xl px-4 sm:px-10 font-bold text-black">
            Inverter Type
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 mt-6 px-4 sm:px-10">
            {[
              "single-invertor.webp",
              "dual-invertor.webp",
              "triple-invertor.webp",
            ].map((img, i) => (
              <img
                key={i}
                src={`https://img-prd-pim.poorvika.com/pageimg/${img}`}
                className="w-full h-32 sm:h-44 md:h-60 object-contain"
                alt="Inverter Type"
              />
            ))}
          </div>
        </div>

        {/* Budget Section */}
        <div className="w-full mt-10 py-6">
          <h1 className="text-lg sm:text-xl md:text-2xl px-4 sm:px-10 font-bold text-black">
            For Your Budget
          </h1>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-6 px-4 sm:px-10">
            {[
              "below-34999.webp",
              "34999-40000.webp",
              "34999-40000.webp",
              "49999-59999.webp",
              "60000-69999.webp",
              "above70000.webp",
            ].map((img, i) => (
              <img
                key={i}
                className="h-32 sm:h-40 w-auto object-contain"
                src={`https://img-prd-pim.poorvika.com/pageimg/${img}`}
                alt="Budget"
              />
            ))}
          </div>
        </div>

        {/* Voltas Banner */}
        <div className="w-full mt-10">
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/banner-3-ac-2025.webp"
            className="w-full h-40 sm:h-56 md:h-[400px] object-cover rounded-lg"
            alt="Voltas AC"
          />
        </div>
      </div>
    </>
  );
};

export default Electronic_detail2;
