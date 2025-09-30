
import { useRef } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export default function Categories() {
  const navigate = useNavigate();

  const categories = [
    { img: "https://img-prd-pim.poorvika.com/pageimg/mobiles-and-accessories-cate.webp", path:"/mobile_all" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/laptops-tablets-w.webp", path: "/mobile_all" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/tv-audio.webp", path:"/mobile_all" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/kitchen-appliances-w.webp", path: "/mobile_all" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/group-129-1-65dae6756bc34.webp", path: "/mobile_all" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/group-130-65dae675cc510.webp", path: "/mobile_all" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/Personal-care-category-icon.webp", path: "/mobile_all" },
  ];

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -320 : 320,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full relative px-4">
      {/* Left Arrow */}
      <button
        onClick={() => scroll("left")}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg rounded-full p-3 z-10 hover:scale-110 transition"
      >
        <MdChevronLeft size={34} />
      </button>

      {/* Scrollable row */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto space-x-8 py-12 scrollbar-hide scroll-smooth"
      >
        {categories.map((cat, i) => (
          <div
            key={i}
            className="flex flex-col items-center min-w-[180px] md:min-w-[220px] lg:min-w-[250px] cursor-pointer"
            onClick={() => navigate(cat.path)}
          >
            <div className="w-48 h-48 md:w-52 md:h-52 lg:w-56 lg:h-56 rounded-2xl bg-gradient-to-br from-white via-orange-50 to-red-50 border border-orange-200 flex items-center justify-center overflow-hidden shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300">
              <img
                src={cat.img}
                alt={`Category ${i}`}
                className="w-32 h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 object-contain drop-shadow-md"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg rounded-full p-3 z-10 hover:scale-110 transition"
      >
        <MdChevronRight size={34} />
      </button>

      <p className="text-center text-orange-600 font-bold mt-6 text-xl tracking-wide">
        ✨ Hot deals for a cool summer ✨
      </p>
    </div>
  );
}
