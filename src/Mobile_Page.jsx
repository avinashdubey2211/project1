


import React, { useState, useRef } from "react";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { MdCancel } from "react-icons/md";
import { FaCheck } from "react-icons/fa"
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaRegCopyright } from "react-icons/fa";




const products = [
  {
    id: 1,
    name: "Samsung Galaxy S25 Edge 5G ( Titanium Jetblack, 12GB-512GB )",
    price: "₹1,21,,990",
    
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/samsung-galaxy-s25-edge-5g-titanium-Jet-Black-512gb-12gb-ram-front-back-view.png",
    path: "./mobile_page"
  },
  {
    id: 2,
    name: "Vivo X Fold5 5G ( Titanium Grey, 16GB-512GB )",
    color: "Carbon Black,8GB-512GB",
    price: "₹1,49,999",
  
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Vivo-x-fold5-5g-titanium-grey-16gb-512gb-Front-Back-Fold-View.png"
  },
  {
    id: 3,
    name: "Apple iPhone Air ( Light Gold, 1TB )",
    color: "Natural Silver,8GB-512GB",
    price: "₹1,54,900",
    // off: "17% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Apple-iphone-air-light-gold-1tb-Front-Back-View.png"
  },
  {
    id: 4,
    name: "Apple iPhone 17 Pro ( Silver, 512GB )",
    color: "Mecha Gray,16GB-512GB",
    price: "₹1,54,900",
    // off: "28% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Apple-iphone-17-pro-silver-512gb-Front-Back-View.png"  },
  {
    id: 5,
    name: "Samsung Galaxy Z Flip7 5G ( Jet Black, 12GB-512GB )",
    color: "Mica Silver,8GB-512GB",
    price: "₹ 1,21,999",
    // off: "11% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Samsung-galaxy-z-flip7-5g-jet-black-12gb-512gb-Full-View.png"  },
  {
    id: 6,
    name: "Samsung Galaxy Z Fold 6 5G ( Navy, 12GB-256GB )",
    color: "Arctic Grey,8GB-512GB",
    price: "₹1,64,999",
    // off: "15% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/samsung-galaxy-z-fold-6-5g-Navy-256gb-12gb-ram-front-view.png"  },
  {
    id: 7,
    name: "Apple iPhone 17 Pro Max ( Silver, 256GB )",
    color: "Cool Silver,16GB-512GB",
    price: "₹1,49,900",
    // off: "36% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Apple-iPhone-17-Pro-Max-Silver-256GB-front-back-vieww.png"  },
  {
    id: 8,
    name: "Apple iPhone 16 Pro Max ( Natural Titanium,256GB )",
    color: "Platinum Silver,16GB-512GB ",
    price: "₹1,29,900",
    // off: "2% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Apple-iphone-16-pro-max-natural-titanium-256gb-Front-Back-View.png"  },
  {
    id: 9,
    name: "Google Pixel 10 Pro XL 5G ( Jade, 16GB-256GB )",
    color: "Luna Grey,24GB-512GB",
    price: "₹1,24,999",
    // off: "10% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Google-pixel-10-pro-xl-5g-jade-16gb-256gb-Front-Back-View.png"  },
  {
    id: 10,
    name: "Samsung Galaxy S25 Ultra 5G ( Titanium Silverblue, 12GB-512GB )",
    color: "Cool Silver,8GB-512GB",
    price: "₹1,41,999",
    // off: "20% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/samsung-galaxy-s25-ultra-5g-titanium-silverblue-512gb-12gb-ram-front-back-view.png"  },
];
const allProducts = [
  // 5G Mobiles
{
    id: 1,
    name: "Samsung Galaxy S25 Edge 5G ( Titanium Jetblack, 12GB-512GB )",
    price: "₹1,21,,990",
    
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/samsung-galaxy-s25-edge-5g-titanium-Jet-Black-512gb-12gb-ram-front-back-view.png",
    path: "./mobile_page"
  },
  {
    id: 2,
    name: "Vivo X Fold5 5G ( Titanium Grey, 16GB-512GB )",
    color: "Carbon Black,8GB-512GB",
    price: "₹1,49,999",
  
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Vivo-x-fold5-5g-titanium-grey-16gb-512gb-Front-Back-Fold-View.png"
  },
  {
    id: 3,
    name: "Apple iPhone Air ( Light Gold, 1TB )",
    color: "Natural Silver,8GB-512GB",
    price: "₹1,54,900",
    // off: "17% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Apple-iphone-air-light-gold-1tb-Front-Back-View.png"
  },
  {
    id: 4,
    name: "Apple iPhone 17 Pro ( Silver, 512GB )",
    color: "Mecha Gray,16GB-512GB",
    price: "₹1,54,900",
    // off: "28% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Apple-iphone-17-pro-silver-512gb-Front-Back-View.png"  },
  {
    id: 5,
    name: "Samsung Galaxy Z Flip7 5G ( Jet Black, 12GB-512GB )",
    color: "Mica Silver,8GB-512GB",
    price: "₹ 1,21,999",
    // off: "11% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Samsung-galaxy-z-flip7-5g-jet-black-12gb-512gb-Full-View.png"  },
  {
    id: 6,
    name: "Samsung Galaxy Z Fold 6 5G ( Navy, 12GB-256GB )",
    color: "Arctic Grey,8GB-512GB",
    price: "₹1,64,999",
    // off: "15% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/samsung-galaxy-z-fold-6-5g-Navy-256gb-12gb-ram-front-view.png"  },
  {
    id: 7,
    name: "Apple iPhone 17 Pro Max ( Silver, 256GB )",
    color: "Cool Silver,16GB-512GB",
    price: "₹1,49,900",
    // off: "36% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Apple-iPhone-17-Pro-Max-Silver-256GB-front-back-vieww.png"  },
  {
    id: 8,
    name: "Apple iPhone 16 Pro Max ( Natural Titanium,256GB )",
    color: "Platinum Silver,16GB-512GB ",
    price: "₹1,29,900",
    // off: "2% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Apple-iphone-16-pro-max-natural-titanium-256gb-Front-Back-View.png"  },
  {
    id: 9,
    name: "Google Pixel 10 Pro XL 5G ( Jade, 16GB-256GB )",
    color: "Luna Grey,24GB-512GB",
    price: "₹1,24,999",
    // off: "10% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Google-pixel-10-pro-xl-5g-jade-16gb-256gb-Front-Back-View.png"  },
  {
    id: 10,
    name: "Samsung Galaxy S25 Ultra 5G ( Titanium Silverblue, 12GB-512GB )",
    color: "Cool Silver,8GB-512GB",
    price: "₹1,41,999",
    // off: "20% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/samsung-galaxy-s25-ultra-5g-titanium-silverblue-512gb-12gb-ram-front-back-view.png"  },
   {
    id: 11,
    name: "Apple iPhone 17 Pro Max ( Cosmic Orange, 256GB )",
    price: "₹1,49,,990",
    
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png",
    path: "./mobile_page"
  },
  {
    id: 12,
    name: "Samsung Galaxy Z Fold7 5G ( Blue Shadow, 12GB-512GB )",
    color: "Carbon Black,8GB-512GB",
    price: "₹1,86,999",
  
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-fold-7-5g-blue-shadow-512gb-12gb-ram-Front-Back-Fold-View.png"
  },
  {
    id: 13,
    name: "Samsung Galaxy Z Flip7 5G ( Coral Red, 12GB-512GB )",
    color: "Natural Silver,8GB-512GB",
    price: "₹1.21,990",
    // off: "17% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-5g-coral-red-12gb-512gb-Full-View.png"
  },
  {
    id: 14,
    name: "Apple iPhone 17 ( Black, 512GB )",
    color: "Mecha Gray,16GB-512GB",
    price: "₹1,02,990",
    // off: "28% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Apple-iphone-17-black-512gb-Front-Back-View.png"  },
  {
    id: 15,
    name: "Vivo Y400 5G ( Olive Green, 8GB-256GB )",
    color: "Mica Silver,8GB-512GB",
    price: "₹23,999",
    // off: "11% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-y400-5g-olive-green-8gb-256gb-Front-Back-View.png"  },
  {
    id: 16,
    name: "Realme 15 Pro 5G ( Flowing Silver, 12GB-256GB )",
    color: "Arctic Grey,8GB-512GB",
    price: "₹35,999",
    // off: "15% OFF",
  img: "https://img-prd-pim.poorvika.com/product/Realme-15-pro-5g-flowing-silver-12gb-256gb-Front-Back-View.webp"  },
  {
    id: 17,
    name: "Realme 15 5G ( Flowing Silver, 12GB-256GB )",
    color: "Cool Silver,16GB-512GB",
    price: "₹29,999",
    // off: "36% OFF",
  img: "https://img-prd-pim.poorvika.com/product/Realme-15-5g-flowing-silver-12gb-256gb-Front-Back-View.webp"  },
  {
    id: 18,
    name: "Samsung Galaxy Z Flip7 FE 5G ( White, 8GB-256GB )",
    color: "Platinum Silver,16GB-512GB ",
    price: "₹95,999",
    // off: "2% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-fe-5g-white-8gb-256gb-Full-View-Image.png"  },
  {
    id: 2,
    name: "Vivo V60 5G ( Auspicious Gold, 16GB-512GB )",
    color: "Luna Grey,24GB-512GB",
    price: "₹45,999",
    // off: "10% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-v60-5g-auspicious-gold-16gb-512gb-Front-Back-View.png"  },
  {
    id: 20,
    name: "Tecno Pova 7 5G ( Geek Black, 8GB-256GB )",
    color: "Cool Silver,8GB-512GB",
    price: "₹15,999",
    // off: "20% OFF",
  img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Tecno-pova-7-5g-geek-black-8gb-256gb-Front-Back-View.png"  },
  // Home Appliances
   {
    id: 1,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-10-0kg-fully-automatic-top-load-washing-machine-wa80f10s2ctl-deep-charcoal-Front-View.png",
    badge: "Save ₹7,000",
    badgeColor: "bg-sky-500",
    title: "Samsung 10.0Kg Fully Automatic T...",
    desc: "( Deep Charcoal )",
    price: "₹ 27,990",
  },
  {
    id: 2,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/venus-splash-pro-smart-storage-water-heater-15-l-graphite-silver-Front-View.png",
    badge: "Save ₹3,765",
    badgeColor: "bg-blue-500",
    title: "Venus Splash Pro Smart Storage W...",
    desc: "( 15 L, Graphite Silver )",
    price: "₹ 11,990",
  },
  {
    id: 3,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-256-L-Frost-Free-Double-Door-2-Star-Refrigerator-RT30C3732S8HL-Elegant-Inox-1.png",
    badge: "Save ₹10,792",
    badgeColor: "bg-purple-500",
    title: "Samsung 256 L Frost Free Double ...",
    desc: "( Elegant Inox )",
    price: "₹ 31,198",
  },
  {
    id: 4,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-14-place-settings-with-truesteam-dishwasher-silver-dfb532fp-front-closed.png",
    badge: "Save ₹19,009",
    badgeColor: "bg-pink-500",
    title: "LG 14 Place Settings With TrueStea...",
    desc: "( Silver )",
    price: "₹ 52,990",
  },
  {
    id: 5,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/LG-1-5-ton-3-star-ai-convertible-6-in-1-wi-fi-dual-inverter-split-ac-usnq19kwxe-anlg-1-5-ton-3-star-Front-Open-View.png",
    badge: "Save ₹41,000",
    badgeColor: "bg-rose-500",
    title: "LG 1.5 Ton 3 Star AI Convertible 6-...",
    desc: "( 1.5Ton, 3 Star )",
    price: "₹ 43,990",
  },
  {
    id: 6,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/kuhl-inspira-p2-bldc-motor-with-remote-400-mm-pedestal-fan-white-Front-view.png",
    badge: "Save ₹500",
    badgeColor: "bg-green-500",
    title: "Kuhl Inspira Stand Fan...",
    desc: "( White )",
    price: "₹ 4,999",
  },
  { 
    id: 7, 
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/samsung-7-0kg-fully-automatic-top-load-washing-machine-wa70bg4441bytl-lavender-gray-front-view.png", 
    badge: "Save ₹2,000", 
    badgeColor: "bg-sky-500",
    title: "Samsung 7.0Kg Top Load Washing Machine",
    desc: "( Lavender Gray )",
    price: "₹ 9,999" 
  },
  { 
    id: 8, 
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/blue-star-215-l-single-door-4-star-standard-deep-freezer-cf4-230neyw-whiteFront-view.png",
    badge: "Save ₹1,000",
    badgeColor: "bg-blue-500",
    title: "Blue Star 215L Single Door Deep Freezer",
    desc: "( White )",
    price: "₹ 5,499" 
  },
  { 
    id: 9, 
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-8-0kg-fully-automatic-top-load-washing-machine-t80vbmb1z-middle-black-front-view.png", 
    badge: "Save ₹3,000",
    badgeColor: "bg-purple-500", 
    title: "LG 8.0Kg Top Load Washing Machine", 
    desc: "( Middle Black )",
    price: "₹ 12,990" 
  },
  { 
    id: 10, 
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-1-5-ton-3-star-ai-convertible-6-in-1-dual-inverter-split-ac-us-q18lnxe-amlg-front-view.png",
    badge: "Save ₹4,500",
    badgeColor: "bg-pink-500",
    title: "LG 1.5 Ton 3 Star Split AC",
    desc: "( Grey )",
    price: "₹ 15,499" 
  }
];
const ToggleButton = ({ on, setOn }) => (
  <button
    onClick={() => setOn(!on)}
    className={`w-10 h-5 flex items-center rounded-full p-1 transition ${
      on ? "bg-green-500" : "bg-gray-300"
    }`}
  >
    <div
      className={`bg-white w-4 h-4 rounded-full shadow transform transition ${
        on ? "translate-x-5" : ""
      }`}
    />
  </button>
);
const Mobile_Page = () => {
    const [showMore, setShowMore] = useState(false);
    //   const [open, setOpen] = useState(false);
       const [showGeneral, setShowGeneral] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);
  const [showDisplay, setShowDisplay] = useState(true);

     
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };
  return (
    <>
  <div className="max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">

  {/* Left Side - Product Gallery */}
  <div className="w-full lg:h-[80vh] border border-gray-400 flex flex-col items-center">
    <img
      src="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=350,height=350,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png"
      alt="iPhone 17 Pro Max"
      className="w-full max-w-xs lg:max-w-full rounded-lg object-contain"
    />
    <div className="flex gap-3 mt-4 justify-center flex-wrap">
      {[1, 2, 3].map((i) => (
        <img
          key={i}
          src="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=100,height=100,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png"
          alt="Thumb"
          className="w-16 h-16 sm:w-20 sm:h-20 border rounded cursor-pointer hover:border-orange-500"
        />
      ))}
    </div>
  </div>

  {/* Middle - Main Details */}
  <div className="lg:col-span-1 max-w-2xl mx-auto">
    {/* Product Title */}
    <h1 className="text-lg sm:text-xl font-semibold">
      Apple iPhone 17 Pro Max (Cosmic Orange, 256GB)
    </h1>
    <h3 className="text-xs sm:text-sm text-[#61d0fc]">From Apple Store</h3>
    <p className="text-sm font-medium mt-1 flex flex-wrap gap-2">
      <span className="text-green-600">In Stock</span>
      <span className="text-xs text-gray-400">(Product Code: 51122)</span>
    </p>
    <p className="text-sm">Hurry few only left!</p>

    {/* Price */}
    <div className="mt-3 flex items-center gap-3 flex-wrap">
      <span className="text-lg sm:text-[20px] font-bold text-orange-600">₹1,49,900</span>
      <span className="line-through text-gray-500">₹1,60,900</span>
    </div>

    {/* Pre-book Button */}
    <button className="mt-4 bg-[#1ea837] text-white px-3 py-1 sm:px-4 sm:py-2 font-bold text-sm sm:text-[14px] shadow hover:bg-green-700">
      Pre-Book: ₹5,000
    </button>

    {/* Effective Price Box */}
    <div className="mt-5 border border-orange-500 rounded-lg overflow-hidden shadow-sm text-xs sm:text-sm">
      <div className="bg-[#fff7f0] flex items-center font-semibold px-3 py-2 border-b border-orange-500">
        <MdCancel className="text-xl sm:text-2xl text-orange-400" />
        <span className="ml-2">Effective Price :</span>
        <span className="ml-auto text-green-500">₹1,45,900</span>
      </div>
      <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-orange-500">
        <div className="flex-1 px-3 py-2 text-center">
          <p className="font-medium">Actual Price</p>
          <p className="line-through">₹1,49,900</p>
        </div>
        <div className="flex-1 px-3 py-2 text-center">
          <p className="font-medium">Total Discounts</p>
          <p>₹4,000</p>
        </div>
        <div className="flex-1 px-3 py-2 text-center font-medium text-xs">
          <p className="text-orange-500 flex justify-center">Effective Price</p>
          <p className="text-green-700">₹1,45,900</p>
        </div>
      </div>
    </div>

    {/* EMI Info */}
    <div className="mt-4 bg-gray-50 border border-gray-300 rounded-lg p-3 text-sm">
      <p>
        <span className="font-medium">Standard EMI</span> starts from{" "}
        <span className="font-semibold">₹4,248/month</span> for HDFC Bank Debit
        Card{" "}
        <button className="text-blue-600 font-medium hover:underline">
          View Plans
        </button>
      </p>
    </div>

    {/* Offers, Storage, Delivery, Specs */}
    <div className="mt-5 space-y-5">
      {/* Storage */}
      <div>
        <h3 className="font-semibold mb-2 text-lg border-b pb-2">Storage</h3>
        <div className="flex gap-2 sm:gap-4 flex-wrap">
          {["256GB", "512GB", "1TB", "2TB"].map((size) => (
            <p
              key={size}
              className="border border-gray-400 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 hover:border-orange-500 transition text-xs sm:text-sm"
            >
              {size}
            </p>
          ))}
        </div>
      </div>
    </div>
  </div>

  {/* Right - Frequently Bought Together */}
  <div className="w-full lg:w-[350px] border border-gray-300 rounded-lg shadow-md p-5 bg-white h-fit mt-6 lg:mt-0">
    <h3 className="font-semibold text-[15px] mb-3 border-b pb-2">
      Frequently Bought Together
    </h3>
    {/* Items */}
    <div className="space-y-3">
      {[{
        name: "Apple AirPods Pro 2",
        price: "₹23,900",
        oldPrice: "₹24,900",
        img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=300,height=150,quality=75/product/apple-airpods-pro-2nd-gen-with-magsafe-usb-c-charging-case-white-front-view.png"
      },{
        name: "Apple USB-C Power Adapter",
        price: "₹1,900",
        oldPrice: "",
        img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=300,height=150,quality=75/product/apple-usb-c-power-adapter-20w-white-muvr3hn-a-top-view.png"
      }].map((item,i)=>(
        <div key={i} className="flex items-center gap-3 border-b pb-3">
          <input type="checkbox" className="cursor-pointer" />
          <img src={item.img} alt={item.name} className="w-12 h-12 rounded"/>
          <div className="text-xs sm:text-sm">
            <p className="font-medium">{item.name}</p>
            {item.oldPrice && <p className="line-through text-gray-500">{item.oldPrice}</p>}
            <p className="text-orange-600 font-semibold">{item.price}</p>
          </div>
        </div>
      ))}
    </div>
    {/* Warranty */}
    <div className="mt-4">
      <h4 className="font-semibold text-base mb-2 text-orange-600">Want to protect your product?</h4>
      <label className="flex items-center gap-2 cursor-pointer text-sm mt-2">
        <input type="radio" name="warranty" className="cursor-pointer"/>
        <span>1 Year Extended Warranty Protection ₹6,799</span>
      </label>
    </div>

    {/* Pre-order button */}
    <button className="mt-6 w-full bg-green-600 text-white px-6 py-3 rounded-lg font-medium shadow hover:bg-green-700">
      Pre Order
    </button>
  </div>
</div>
<div className="w-full px-2 sm:px-6 lg:px-17 py-4">
  <div className="overflow-x-auto scrollbar-hide">
    <div className="flex gap-4 sm:gap-6 lg:gap-16 bg-[#fef2e6] py-3 px-4 rounded-lg shadow-sm min-w-max">
      {[
        "Overview",
        "Detail Spaces",
        "Video",
        "Rating & Reviews",
        "Related Product",
        "Compare",
        "Recently viewed",
      ].map((item, i) => (
        <p
          key={i}
          className="cursor-pointer text-sm sm:text-base lg:text-[16px] text-gray-700 hover:text-orange-500 transition-colors whitespace-nowrap"
        >
          {item}
        </p>
      ))}
    </div>
  </div>
</div>


   <div className="w-full bg-gray-400 px-4 sm:px-10 py-2 sm:py-4">
  <h1 className="text-start text-xl sm:text-2xl font-bold">
    Overview
  </h1>
</div>
<div className="w-full px-4 sm:px-20 py-4">
  <div className="h-full w-full sm-w-screen p-5">
    <img
      src="https://img-prd-pim.poorvika.com/pageimg/Apple-iPhone-17-Pro-Max-web-view.webp"
      alt="iPhone 17 Pro Max"
      className="w-full h-full object-contain"
    />
  </div>
</div>


<div className="w-full bg-gray-400 px-4 sm:px-10 py-2 sm:py-4">
  <h1 className="text-start text-xl sm:text-2xl font-bold">
    Detailed Specifications
  </h1>
</div>

 <div className="w-full border rounded-lg overflow-hidden p-4 sm:p-5">
  {/* ===== GENERAL ===== */}
  <div className="border-b flex flex-col sm:flex-row">
    <h3 className="sm:w-40 px-3 py-2 font-semibold border-r bg-gray-200">
      GENERAL
    </h3>
    <div className="overflow-x-auto w-full">
      <table className="w-full text-sm min-w-[300px] sm:min-w-full">
        <tbody>
          <tr className="border-b">
            <td className="sm:w-1/3 px-3 py-2 font-medium">Network Type</td>
            <td className="px-3 py-2">2G/3G/4G/5G/VoLTE supported</td>
          </tr>
          <tr>
            <td className="px-3 py-2 font-medium bg-gray-200">SIM Type</td>
            <td className="px-3 py-2 bg-gray-200">Dual SIM (nano-SIM and eSIM)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  {/* ===== DIMENSIONS ===== */}
  <div className="border-b flex flex-col sm:flex-row">
    <h3 className="sm:w-40 bg-gray-200 px-3 py-2 font-semibold border-r">
      DIMENSIONS
    </h3>
    <div className="overflow-x-auto w-full">
      <table className="w-full text-sm min-w-[300px] sm:min-w-full">
        <tbody>
          <tr className="border-b">
            <td className="sm:w-1/3 px-3 py-2 font-medium">Size</td>
            <td className="px-3 py-2">78 x 163.4 x 8.75 mm</td>
          </tr>
          <tr>
            <td className="px-3 py-2 font-medium bg-gray-200">Weight</td>
            <td className="px-3 py-2 bg-gray-200">231 g</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  {/* ===== DISPLAY ===== */}
  <div className="border-b flex flex-col sm:flex-row">
    <h3 className="sm:w-40 bg-gray-200 px-3 py-2 font-semibold border-r">
      DISPLAY
    </h3>
    <div className="overflow-x-auto w-full">
      <table className="w-full text-sm min-w-[300px] sm:min-w-full">
        <tbody>
          <tr className="border-b">
            <td className="sm:w-1/3 px-3 py-2 font-medium">Display Size</td>
            <td className="px-3 py-2">6.9 inch (17.42 cm)</td>
          </tr>
          <tr className="border-b">
            <td className="px-3 py-2 font-medium bg-gray-200">Type</td>
            <td className="px-3 py-2 bg-gray-200">Super Retina XDR</td>
          </tr>
          <tr className="border-b">
            <td className="px-3 py-2 font-medium">Refresh Rate</td>
            <td className="px-3 py-2">120Hz</td>
          </tr>
          <tr>
            <td className="px-3 py-2 font-medium bg-gray-200">Resolution</td>
            <td className="px-3 py-2 bg-gray-200">2868x1320 px at 460ppi</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  {/* ===== SHOW MORE BUTTON ===== */}
  <div className="flex justify-end p-2 sm:p-4">
    <button
      onClick={() => setShowMore(!showMore)}
      className="flex items-center gap-2 text-red-600 font-semibold"
    >
      {showMore ? "Show Less" : "Read More"}
      {showMore ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
    </button>
  </div>
</div>

    
    <div className="w-full">
  {/* Section Header */}
  <h1 className="text-center text-xl sm:text-2xl font-bold py-3 sm:py-4 text-white bg-gray-400">
    Videos
  </h1>

  {/* Video Container */}
  <div className="w-full h-40 sm:h-56 md:h-64 flex items-center justify-center bg-gray-100">
    <p className="text-center text-sm sm:text-base text-gray-600">
      Video not available for this product
    </p>
  </div>
</div>





    <div className="w-full px-4 sm:px-10 py-4">
  {/* Header */}
  <h1 className="text-center text-xl sm:text-2xl font-bold py-3 sm:py-4 text-white bg-gray-400">
    Ratings & Reviews
  </h1>

  {/* Content */}
  <div className="flex flex-col items-center justify-center gap-4 sm:gap-6 py-6">
    <h2 className="text-gray-700 text-sm sm:text-lg text-center">
      Video not available for this product
    </h2>
    <button
      className="px-4 sm:px-6 py-2 sm:py-3 bg-amber-500 text-white font-semibold rounded-xl shadow-md 
                 hover:bg-amber-600 hover:shadow-lg transition duration-300"
    >
      Write Review
    </button>
  </div>

  {/* Related Products */}
  <div className="w-full mt-8">
    {/* Title + Arrows */}
    <div className="flex w-full justify-between items-center p-2 sm:p-5 mb-3">
      <h2 className="text-lg sm:text-xl font-bold text-gray-800">
        Related Products
      </h2>
      <div className="flex gap-2">
        <button
          onClick={() => scroll("left")}
          className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => scroll("right")}
          className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
        >
          <ChevronRight />
        </button>
      </div>
    </div>

    {/* Cards */}
    <div
      ref={scrollRef}
      className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth py-2"
    >
      {products.map((p, i) => (
        <div
          key={p.id}
          className={`min-w-[200px] sm:min-w-[250px] max-w-[250px] rounded-xl p-3 sm:p-4 shadow-md flex flex-col transition-transform transform hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-2xl cursor-pointer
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
            className="h-28 sm:h-36 object-contain mb-2 sm:mb-3 transition-transform duration-500 ease-in-out hover:scale-105 sm:hover:scale-110 hover:rotate-2"
          />
          <h3 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-2">
            {p.name}
          </h3>
          <p className="text-gray-500 text-xs sm:text-sm">{p.color}</p>
          <div className="flex justify-between items-center mt-2 sm:mt-3">
            <span className="text-[#ff7708] font-bold">{p.price}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

{/* all product  */}
<div className="w-full bg-gray-100 rounded-xl shadow-lg p-4 sm:p-5">
  {/* Header with arrows */}
  <div className="flex justify-between items-center mb-4 sm:mb-5">
    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">
      Recently Viewed
    </h2>
    <div className="flex items-center gap-2">
      <button
        onClick={() => scroll("left")}
        className="p-2 rounded-full border bg-white hover:bg-gray-100 shadow"
      >
        <ChevronLeft size={18} className="sm:size-20" />
      </button>
      <button
        onClick={() => scroll("right")}
        className="p-2 rounded-full border bg-white hover:bg-gray-100 shadow"
      >
        <ChevronRight size={18} className="sm:size-20" />
      </button>
    </div>
  </div>

  {/* Scrollable Cards */}
  <div
    ref={scrollRef}
    className="flex gap-3 sm:gap-5 overflow-x-auto scrollbar-hide scroll-smooth py-2"
  >
    {allProducts.map((p) => (
      <div
        key={p.id}
        className="min-w-[150px] sm:min-w-[180px] md:min-w-[200px] bg-white rounded-lg shadow hover:shadow-lg transition p-3 flex-shrink-0"
      >
        {/* Image + Badge */}
        <div className="relative flex justify-center">
          <img
            src={p.img}
            alt={p.name}
            className="h-24 sm:h-28 md:h-32 object-contain mb-2"
          />
          {p.badge && (
            <span className="absolute top-1 left-1 bg-orange-500 text-white text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full">
              {p.badge}
            </span>
          )}
        </div>
        {/* Title */}
        <h3 className="text-xs sm:text-sm font-semibold line-clamp-2">
          {p.name}
        </h3>
        {p.desc && (
          <p className="text-[9px] sm:text-xs text-gray-500 line-clamp-1">
            {p.desc}
          </p>
        )}
        {/* Price + Discount */}
        <div className="flex justify-between items-center mt-1 sm:mt-2">
          <p className="text-orange-600 font-bold text-xs sm:text-sm">{p.price}</p>
          {p.discount && (
            <span className="text-[8px] sm:text-[10px] bg-green-600 text-white px-1.5 sm:px-2 py-0.5 rounded">
              {p.discount}
            </span>
          )}
        </div>
      </div>
    ))}
  </div>
</div>

<div className="bg-white p-4 sm:p-5">
  {/* Heading */}
  <h2 className="text-lg sm:text-xl font-bold mb-4">Compare with similar items</h2>

  {/* Main Wrapper */}
  <div className="overflow-x-auto">
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 min-w-[600px] md:min-w-0">
      
      {/* Left Column */}
      <div className="flex items-center justify-center sm:justify-start bg-gray-50 p-3 rounded-md">
        <p className="text-sm sm:text-base font-bold text-gray-700">
          Compare Features
        </p>
      </div>

      {/* Product 1 - Viewing */}
      <div className="shadow-sm p-3 bg-white relative rounded-md">
        <img
          src="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=150,height=150,quality=75/product/Apple-iPhone-17-Pro-Max-Cosmic-Orange-256GB-front-back-view.png"
          alt="iPhone 17 Pro Max"
          className="w-full h-40 sm:h-48 object-contain mb-2"
        />
        <p className="text-sm text-orange-600 font-bold">You are viewing :</p>
        <p className="text-sm font-medium text-gray-800">
          Apple iPhone 17 Pro Max ( Cosmic Orange, 512GB )
        </p>
        <p className="text-md font-bold mt-2">₹ 1,49,900</p>
      </div>

      {/* Product 2 */}
      <div className="shadow-sm p-3 bg-white relative rounded-md">
        <button className="absolute right-2 top-2 text-gray-500 hover:text-black">
          ✕
        </button>
        <img
          src="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=175,height=175,quality=75/product/samsung-galaxy-s25-edge-5g-titanium-Jet-Black-512gb-12gb-ram-front-back-view.png"
          alt="Samsung S25 Edge"
          className="w-full h-40 sm:h-48 object-contain mb-2"
        />
        <p className="text-sm font-medium text-gray-800">
          Samsung Galaxy S25 Edge 5G ( Titanium Jetblack, 12GB-512GB )
        </p>
        <p className="text-md font-bold mt-2">₹ 1,21,999</p>
      </div>

      {/* Product 3 */}
      <div className="shadow-sm p-3 bg-white relative rounded-md">
        <button className="absolute right-2 top-2 text-gray-500 hover:text-black">
          ✕
        </button>
        <img
          src="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=175,height=175,quality=75/product/Vivo-x-fold5-5g-titanium-grey-16gb-512gb-Front-Back-Fold-View.png"
          alt="Vivo X Fold5"
          className="w-full h-40 sm:h-48 object-contain mb-2"
        />
        <p className="text-sm font-medium text-gray-800">
          Vivo X Fold5 5G ( Titanium Grey, 16GB-512GB )
        </p>
        <p className="text-md font-bold mt-2">₹ 1,49,999</p>
        <div className="text-sm text-gray-500">
          <span className="line-through mr-2">₹ 1,59,999</span>
          <span className="text-green-600 font-bold">6% OFF</span>
        </div>
      </div>

      {/* Product 4 */}
      <div className="shadow-sm p-3 bg-white relative rounded-md">
        <button className="absolute right-2 top-2 text-gray-500 hover:text-black">
          ✕
        </button>
        <img
          src="https://img-prd-pim.poorvika.com/cdn-cgi/image/width=175,height=175,quality=75/product/Apple-iphone-air-light-gold-1tb-Front-Back-View.png"
          alt="iPhone Air"
          className="w-full h-40 sm:h-48 object-contain mb-2"
        />
        <p className="text-sm font-medium text-gray-800">
          Apple iPhone Air ( Light Gold, 1TB )
        </p>
        <p className="text-md font-bold mt-2">₹ 1,59,900</p>
      </div>
    </div>
  </div>
</div>


<div className="max-w-[1180px] mx-auto border rounded text-sm overflow-x-auto">
  {/* DIMENSIONS */}
  <div className="min-w-full">
    {/* Heading */}
    <div className="flex items-center justify-between bg-gray-100 p-2 border-b">
      <div className="flex items-center gap-2 font-semibold">
        <ToggleButton on={showDimensions} setOn={setShowDimensions} />
        DIMENSIONS
      </div>
    </div>

    {/* Content */}
    {showDimensions && (
      <div className="border-t">
        {/* Row 1 */}
        <div className="grid grid-cols-[150px_repeat(4,minmax(120px,1fr))] border-b">
          <div className="bg-gray-50 p-2 font-medium border-r">Width x Height x Depth</div>
          <div className="p-2 border-r">78 x 163.4 x 8.75 mm</div>
          <div className="p-2 border-r">74.7 x 156.2 x 5.64 mm</div>
          <div className="p-2 border-r">77.6 x 163 x 8.25 mm</div>
          <div className="p-2">78 x 163.4 x 8.75 mm</div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-[150px_repeat(4,minmax(120px,1fr))]">
          <div className="bg-gray-50 p-2 font-medium border-r">Weight</div>
          <div className="p-2 border-r">231 g</div>
          <div className="p-2 border-r">165 g</div>
          <div className="p-2 border-r">227 g</div>
          <div className="p-2">231 g</div>
        </div>
      </div>
    )}
  </div>

  {/* DISPLAY */}
  <div className="min-w-full">
    {/* Heading */}
    <div className="flex items-center justify-between bg-gray-100 p-2 border-b">
      <div className="flex items-center gap-2 font-semibold">
        <ToggleButton on={showDisplay} setOn={setShowDisplay} />
        DISPLAY
      </div>
    </div>

    {/* Content */}
    {showDisplay && (
      <div className="border-t">
        {/* Row 1 */}
        <div className="grid grid-cols-[150px_repeat(4,minmax(120px,1fr))] border-b">
          <div className="bg-gray-50 p-2 font-medium border-r">Display Size</div>
          <div className="p-2 border-r">17.42 cm (6.9 inch)</div>
          <div className="p-2 border-r">16.63 cm (6.5 inch)</div>
          <div className="p-2 border-r">17.43 cm (6.9 inch)</div>
          <div className="p-2">17.42 cm (6.9 inch)</div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-[150px_repeat(4,minmax(120px,1fr))] border-b">
          <div className="bg-gray-50 p-2 font-medium border-r">Display Type</div>
          <div className="p-2 border-r">Super Retina XDR display</div>
          <div className="p-2 border-r">Super Retina XDR display Footnote 2</div>
          <div className="p-2 border-r">Super Retina XDR OLED display</div>
          <div className="p-2">Super Retina XDR display</div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-[150px_repeat(4,minmax(120px,1fr))] border-b">
          <div className="bg-gray-50 p-2 font-medium border-r">Refresh Rate</div>
          <div className="p-2 border-r">up to 120Hz</div>
          <div className="p-2 border-r">Up to 120Hz</div>
          <div className="p-2 border-r">
            ProMotion technology with adaptive refresh rates up to 120Hz
          </div>
          <div className="p-2">up to 120Hz</div>
        </div>

        {/* Row 4 */}
        <div className="grid grid-cols-[150px_repeat(4,minmax(120px,1fr))]">
          <div className="bg-gray-50 p-2 font-medium border-r">Resolution</div>
          <div className="p-2 border-r">2868x1320-pixel resolution at 460 ppi</div>
          <div className="p-2 border-r">N/A</div>
          <div className="p-2 border-r">2868x1320-pixel resolution at 460 ppi</div>
          <div className="p-2">2868x1320-pixel resolution at 460 ppi</div>
        </div>
      </div>
    )}
  </div>
</div>


    {/* fooder */}
  <footer className="bg-white font-bold text-black px-4 md:px-12 py-6 border-t">
  {/* Top Social Icons */}
  <div className="flex flex-wrap justify-center gap-4 border-b pb-4">
    <a
      href="https://wa.me/+917317018945"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center px-3 py-2 hover:opacity-80 text-sm"
    >
      <FaWhatsapp className="mr-2 text-green-500 text-2xl md:text-3xl" /> WhatsApp Us
    </a>
    <a
      href="tel:+917317018945"
      className="flex items-center px-3 py-2 hover:opacity-80 text-sm"
    >
      <FaPhoneAlt className="mr-2 text-blue-500 text-2xl md:text-3xl" /> Talk To Us
    </a>
    <a
      href="https://www.youtube.com/watch?v=VGFpV3Qj4as"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center px-3 py-2 hover:opacity-80 text-sm"
    >
      <FaYoutube className="mr-2 text-red-600 text-2xl md:text-3xl" /> @Poorvika
    </a>
    <a
      href="https://www.linkedin.com/in/avinash-dubey-13a688224/"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center px-3 py-2 hover:opacity-80 text-sm"
    >
      <FaLinkedin className="mr-2 text-blue-600 text-2xl md:text-3xl" /> @Avinash
    </a>
  </div>

  {/* Main Footer Section */}
  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-9 mt-6 text-sm">
    <div>
      <h3 className="font-bold mb-2">Contact Information</h3>
      <p>
        <strong>Head Office</strong> <br />
        Poorvika Mobiles Pvt Ltd <br />
        Admin Office No.30, Arcot Road, <br />
        Kodambakkam, Chennai- 600 024.
      </p>
    </div>
    <div>
      <h3 className="font-bold mb-2">Support</h3>
      <ul className="space-y-1">
        <li><a href="#" className="hover:underline">Contact Us</a></li>
        <li><a href="#" className="hover:underline">Site Map</a></li>
        <li><a href="#" className="hover:underline">One Assist</a></li>
      </ul>
    </div>
    <div>
      <h3 className="font-bold mb-2">Policies</h3>
      <ul className="space-y-1">
        <li><a href="#" className="hover:underline">T & C</a></li>
        <li><a href="#" className="hover:underline">Privacy Policy</a></li>
        <li><a href="#" className="hover:underline">CSR & Whistle Blower Policy</a></li>
        <li><a href="#" className="hover:underline">Return, Replacement & Refund</a></li>
      </ul>
    </div>
    <div>
      <h3 className="font-bold mb-2">Opportunities</h3>
      <a href="#" className="hover:underline">Careers</a>
    </div>
    <div>
      <h3 className="font-bold mb-2">Know More</h3>
      <ul className="space-y-1">
        <li><a href="#" className="hover:underline">About Us</a></li>
        <li><a href="#" className="hover:underline">Our Stores</a></li>
        <li><a href="#" className="hover:underline">Service Centres</a></li>
      </ul>
    </div>
  </div>

  {/* About Section */}
  <div className="mt-6 text-sm leading-relaxed text-gray-700">
    <h3 className="font-bold">About Us:</h3>
    <p className="mt-2 font-medium">
      Poorvika leads India as the Largest Tech and Appliance Omnichannel Retailer, 
      with 470+ showrooms, offering latest gadgets and appliances across India. 
      Our e-commerce portal www.poorvika.com ensures safe and convenient delivery 
      options. Serving 40M+ customers, we offer top brands like Apple, Samsung, 
      LG, Oppo, Lenovo, and more.
    </p>
  </div>

  {/* Bottom Section */}
  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center text-xs">
    {/* App Download */}
    <div className="flex justify-center md:justify-start space-x-2">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe9fXKmLVufZYVfBEouJOFaCdExjozEbFrkQ&s"
        alt="Google Play"
        className="h-16 md:h-2"
      />
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJpGdTsZwZpjg4U08tTUqXZI2C7Jcp6NxjZRibju1uN7bBnXTpnHIsJ0Q&s"
        alt="App Store"
        className="h-16 md:h-2"
      />
    </div>

    {/* EMI Partners */}
    <div className="flex flex-col items-center">
      <p className="font-semibold mb-1">Our EMI Partners</p>
      <div className="flex flex-wrap justify-center gap-2 md:gap-3">
        <img
          src="https://img.poorvika.com/cdn-cgi/image/width=772,height=454,quality=50/common/bajaj.png"
          alt="Bajaj Finserv"
          className="h-8"
        />
        <img
          src="https://img.poorvika.com/cdn-cgi/image/width=772,height=454,quality=50/common/foot-hdfc.png"
          alt="HDFC Bank"
          className="h-8"
        />
        <img
          src="https://img.poorvika.com/cdn-cgi/image/width=772,height=454,quality=50/common/home-credit.png"
          alt="Home Credit"
          className="h-8"
        />
      </div>
    </div>
  </div>

  {/* Copyright */}
  <div className="text-center text-xs mt-4 flex justify-center items-center gap-1">
    <FaRegCopyright /> 2025 Poorvika Mobiles Pvt Ltd | All Rights Reserved
  </div>
</footer>

    </>
  );
};

export default Mobile_Page;
