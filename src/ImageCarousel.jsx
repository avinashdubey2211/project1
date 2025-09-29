
// import { useState, useEffect } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// export default function Slider() {
//   const images = [
//     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/redmi-15-m.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Flip-7-FE-Galaxy-AI-own-now-at-2500-month-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/i-phone-Air-772-X-454-copy.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Google-Pixel-Ask-more-of-your-phone-available-now-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-A17-5G-FInd-anything-instantly-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Trusted-By-Millions-Powered-By-Lenovo-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Apple-iphone-17-pro-coming-soon-web.webp"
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
//         className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-white p-2 py-7 shadow"
//       >
//         <FaChevronLeft className="text-2xl sm:text-lg md:text-xl   " />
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
      url: "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-M.webp",
      path: "/mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/redmi-15-m.webp",
      path: "/mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-M.webp",
      path: "/mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Flip-7-FE-Galaxy-AI-own-now-at-2500-month-M.webp",
      path: "/mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/i-phone-Air-772-X-454-copy.webp",
      path: "/mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Google-Pixel-Ask-more-of-your-phone-available-now-M.webp",
      path: "/mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-A17-5G-FInd-anything-instantly-M.webp",
      path: "/mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Trusted-By-Millions-Powered-By-Lenovo-M.webp",
      path: "/mobile_all"
    },
    {
      url: "https://img-prd-pim.poorvika.com/pageimg/Apple-iphone-17-pro-coming-soon-web.webp",
      path: "/mobile_all"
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
        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-white p-2 py-7 shadow"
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
