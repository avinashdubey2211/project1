

// import { useState, useEffect } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// export default function Slider() {
//   const images = [
//   "https://img-prd-pim.poorvika.com/pageimg/Sony-PlayStation-5-Slim-1900x400.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Samsung-diwali-offer-at-poorvika-web-Banners.webp",

//       "https://img-prd-pim.poorvika.com/pageimg/Kitchen-appliances-Turn-Everyday-cooking-into-a-masterpiece-up-to-off-W.webp",

//         "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=1900,height=400,quality=75/pageimg/Apple-watch-ultra-3-personal-best-pre-order-now-available-from-19-september-web-v.jpg",
//        "https://img-prd-pim.poorvika.com/pageimg/Apple-watch-Series-11-pre-order-now-available-from-19-september-web-view.webp",
//        "https://img-prd-pim.poorvika.com/pageimg/Apple-watch-SE-3-pre-order-now-available-from-19-september-web.webp",
//   ];

//   const [current, setCurrent] = useState(0);

//   const prevSlide = () => {
//     setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
//   };

//   const nextSlide = () => {
//     setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
//   };

//   // Auto slide every 3s
//   useEffect(() => {
//     const interval = setInterval(nextSlide, 3000);
//     return () => clearInterval(interval);
//   }, [current]);

//   return (
//     <div className="relative w-full overflow-hidden">
//       {/* Image */}
//       <img
//         src={images[current]}
//         alt="slider"
//         className="w-full h-fit sm:h-[350px] md:h-[400px] lg:h-[290px]  transition-all duration-700"
//       />

//       {/* Left Arrow */}
//       <button
//         onClick={prevSlide}
//         className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-amber-700 hover:bg-white p-2 py-7 shadow"
//       >
//         <FaChevronLeft className="text-2xl sm:text-lg md:text-xl" />
//       </button>

//       {/* Right Arrow */}
//       <button
//         onClick={nextSlide}
//         className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-white p-2 py-7 shadow"
//       >
//         <FaChevronRight className="text-2xl sm:text-lg md:text-xl" />
//       </button>

//       {/* Dots */}
//       <div className="flex justify-center mt-3 space-x-2">
//         {images.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrent(index)}
//             className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${
//               current === index ? "bg-black" : "bg-gray-400"
//             }`}
//           ></button>
//         ))}
//       </div>
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Slider() {
  const images = [
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Sony-PlayStation-5-Slim-1900x400.webp",
      path: "./mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Samsung-diwali-offer-at-poorvika-web-Banners.webp",
      path: "./mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Kitchen-appliances-Turn-Everyday-cooking-into-a-masterpiece-up-to-off-W.webp",
      path: "./mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=1900,height=400,quality=75/pageimg/Apple-watch-ultra-3-personal-best-pre-order-now-available-from-19-september-web-v.jpg",
      path: "./mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Apple-watch-Series-11-pre-order-now-available-from-19-september-web-view.webp",
      path: "./mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Apple-watch-SE-3-pre-order-now-available-from-19-september-web.webp",
      path: "./mobile_all"
    }
  ];

  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const length = images.length;

  // Previous slide
  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? length - 1 : prev - 1));
  };

  // Next slide
  const nextSlide = () => {
    setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
  };

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [current]);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Image */}
      <img
        src={images[current].url}
        alt="slider"
        className="w-full h-fit sm:h-[350px] md:h-[400px] lg:h-[290px] transition-all duration-700 cursor-pointer"
        onClick={() => images[current].path && navigate(images[current].path)}
      />

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-amber-700 hover:bg-white p-2 py-7 shadow"
      >
        <FaChevronLeft className="text-2xl sm:text-lg md:text-xl" />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-white p-2 py-7 shadow"
      >
        <FaChevronRight className="text-2xl sm:text-lg md:text-xl" />
      </button>

      {/* Dots */}
      <div className="flex justify-center mt-3 space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors cursor-pointer ${
              current === index ? "bg-black" : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
