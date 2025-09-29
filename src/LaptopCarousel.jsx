
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";



const products = [
  {
    id: 1,
    name: "ASUS TUF Gaming A15 AMD Ryzen 7",
    color: "Graphite Black,16GB-512GB",
    price: "₹57,990",
      path: "./mobile_page",
    off: "26% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=200,quality=75/product/Asus-tuf-gaming-a15-amd-ryzen-7-7435hs-windows-11-home-laptop-fa566nfr-hn045ws-graphite-black-16gb-512gb-Back-View.png"
  },
  {
    id: 2,
    name: "Dell Inspiron 3535 AMD Ryzen R5",
    color: "Carbon Black,8GB-512GB",
    price: "₹37,990",
      path: "./mobile_page",
    off: "23% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=200,quality=75/product/dell-inspiron-3535-amd-ryzen-r5-7520u-windows-11-home-laptop-oin353510021rinb1m-carbon-black-8gb-512gb-right-view.png"
  },
  {
    id: 3,
    name: "HP Intel Core i3 12th Gen",
    color: "Natural Silver,8GB-512GB",
    price: "₹37,990",
    off: "17% OFF",
      path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=200,quality=75/product/Hp-intel-core-i3-12th-gen-windows-11-home-laptop-15-fd0061tu-natural-silver-8gb-512gb-Front-Left-View.png"
  },
  {
    id: 4,
    name: "ASUS TUF Gaming F16 Intel Core",
    color: "Mecha Gray,16GB-512GB",
    price: "₹69,990",
    off: "28% OFF",
      path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=200,quality=75/product/Asus-tuf-gaming-f16-intel-core-210h-windows-11-home-laptop-fx607vb-rl087ws-mecha-gray-16gb-512gb-Toughness.png"
  },
  {
    id: 5,
    name: "HP Victus Gaming AMD Ryzen 5",
    color: "Mica Silver,8GB-512GB",
    price: "₹55,990",
    off: "11% OFF",
      path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=200,quality=75/product/hp-victus-gaming-amd-ryzen-5-5600h-windows-11-home-laptop-15-fb0185ax-m7h6n0mica-silver-8gb-512gb-right-view.png"
  },
  {
    id: 6,
    name: "Lenovo IdeaPad 3",
    color: "Arctic Grey,8GB-512GB",
    price: "₹35,990",
    off: "15% OFF",
      path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=200,quality=75/product/Lenovo-ideapad-3-intel-core-i3-12th-gen-windows-11-home-laptop-82rj00dbin-arctic-grey-8gb-512gb-Front-Left-View.png"
  },
  {
    id: 7,
    name: "ASUS Vivobook S14 Flip",
    color: "Cool Silver,16GB-512GB",
    price: "₹57,990",
      path: "./mobile_page",
    off: "36% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=200,quality=75/product/asus-vivobook-s14-flip-intel-core-i5-13th-gen-windows-11-home-2-in-1-laptop-tp3402vao-lz612ws-cool-silver-16gb-512gb-View-01.png"
  },
  {
    id: 8,
    name: "Dell Inspiron 3530 Intel Core i5",
    color: "Platinum Silver,16GB-512GB ",
    price: "₹56,990",
      path: "./mobile_page",
    off: "2% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=200,quality=75/product/dell-inspiron-3530-intel-core-i5-13th-gen-windows-11-home-laptop-oin353034011rins1mo-platinum-silver-16gb-512gb-Top-View.png"
  },
  {
    id: 9,
    name: "Lenovo LOQ AMD Ryzen 5",
    color: "Luna Grey,24GB-512GB",
    price: "₹66,990",
      path: "./mobile_page",
    off: "10% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=200,quality=75/product/Lenovo-loq-amd-ryzen-5-7235hs-windows-11-home-gaming-laptop-83jc00gcin-luna-grey-24gb-512gb-Top-View.png"
  },
  {
    id: 10,
    name: "ASUS VivoBook 15 Intel Core i3",
    color: "Cool Silver,8GB-512GB",
    price: "₹59,990",
      path: "./mobile_page",
    off: "20% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=200,quality=75/product/ASUS-VivoBook-15-Intel-Core-i3-13th-Gen-Windows-11-Home-Laptop-X1504VA-NJ320WS-Cool-Silver-8GB-512GB-bottom-view.png"
  },
];

export default function LaptopCarousel() {
  const scrollRef = useRef(null);
    const navigate = useNavigate();


  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full">
      {/* Title + Arrows */}
      <div className="flex justify-between items-center p-10 md:px-8 mb-3">
        <h2 className="text-lg md:text-xl font-bold text-gray-800">
          🔥 Trending Laptops
        </h2>
        
        <div className="flex gap-2">
            <button
             onClick={() => navigate("/laptop_all")}

             className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline">
            See All
          </button>
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-3 md:gap-4 px-4 md:px-8 scroll-smooth scrollbar-hide"
      >
        {products.map((p, i) => (
          <div
            key={p.id}
            className={`flex-shrink-0 w-[180px] sm:w-[200px] md:w-[240px] lg:w-[260px] rounded-xl p-3 shadow-md flex flex-col transition-transform transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer
              ${
                i % 3 === 0
                  ? "bg-gradient-to-br from-blue-50 to-blue-100"
                  : i % 3 === 1
                  ? "bg-gradient-to-br from-pink-50 to-pink-100"
                  : "bg-gradient-to-br from-green-50 to-green-100"
                  
              }`}
                 onClick={() => p.path && navigate(p.path)}

          >
            <img
              src={p.img}
              alt={p.name}
              className="h-28 sm:h-32 md:h-36 object-contain mb-3 transition-transform duration-500 ease-in-out hover:scale-110 hover:rotate-3"
            />
            <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-800 line-clamp-2">
              {p.name}
            </h3>
            <p className="text-gray-500 text-[10px] sm:text-xs">{p.color}</p>
            <div className="flex justify-between items-center mt-2">
              <span className="text-red-600 font-bold text-sm md:text-base">
                {p.price}
              </span>
              <span className="text-[10px] sm:text-xs bg-black text-white px-2 py-1 rounded">
                {p.off}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
