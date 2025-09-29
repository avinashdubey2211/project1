
// // import React, { useState } from "react";
// // import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
// // import { MdLocationOn } from "react-icons/md";
// // import { Dialog } from "@mui/material";
// // import SignModal from "./Sign";
// // import Header from "./Header";
// // import { useNavigate } from "react-router-dom";

// // const Navbar = () => {
// //   const [showPincodeModal, setShowPincodeModal] = useState(false);
// //   const [showLocateModal, setShowLocateModal] = useState(false);
// //   const [showCartModal, setShowCartModal] = useState(false);
// //   const [signOpen, setSignOpen] = useState(false);
// //   const [pincode, setPincode] = useState("");

// //   const navigate=useNavigate()

// //   return (
// //     <>
// //       {/* Navbar */}

// //       <div className=" sticky top-0  z-50">

     
// //       <div className=" bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 md:px-6 py-2 flex items-center justify-between">
        
// //         {/* Left Logo */}
// //         <div className="flex items-center space-x-2 md:space-x-4">
// //           <img
// //             src="https://img.poorvika.com/common/Poorvika-english-logo.svg"
// //             className="h-6 md:h-8"
// //                onClick={()=>navigate("/")}
// //             alt="Logo"
// //           />
// //         </div>

// //         {/* Search Bar */}
// //         <div className="hidden sm:flex items-center w-1/2 md:w-1/3">
// //           <input
// //             type="text"
// //             placeholder="Search for Products, Brands, Offers"
// //             className="w-full px-3 md:px-4 py-2 bg-white rounded-l-full text-black outline-none h-9 md:h-10 text-sm md:text-base"
// //           />
// //           <button className="bg-white h-9 md:h-10 w-10 md:w-12 flex items-center justify-center rounded-r-full border-l">
// //             <FaSearch className="text-black text-base md:text-lg" />
// //           </button>
// //         </div>

// //         {/* Right Section */}
// //         <div className="flex items-center space-x-4 md:space-x-8 text-xs md:text-sm">
// //           {/* Delivery */}
// //           <div
// //             className="hidden sm:flex items-center gap-1 cursor-pointer"
// //             onClick={() => setShowPincodeModal(true)}
// //           >
// //             <div className="flex flex-col leading-tight">
// //               <span>Delivery to</span>
// //               <span className="font-bold">CENTRAL DE...</span>
// //             </div>
// //             <MdLocationOn className="text-lg md:text-xl" />
// //           </div>

// //           {/* Locate Stores */}
// //           <div
// //             className="hidden sm:flex flex-col leading-tight cursor-pointer"
// //             onClick={() => setShowLocateModal(true)}
// //           >
// //             <span>Locate</span>
// //             <span className="font-bold">Stores ▼</span>
// //           </div>

// //           {/* Cart */}
// //           <div
// //             className="flex items-center gap-2 cursor-pointer"
// //             onClick={() => setShowCartModal(true)}
// //           >
// //             <div className="hidden sm:flex flex-col leading-tight">
// //               <span>0 Items</span>
// //               <span>₹ 0</span>
// //             </div>
// //             <FaShoppingCart className="text-xl md:text-2xl" />
// //           </div>

// //           {/* Account */}
// //           <div
// //             className="flex items-center gap-2 cursor-pointer"
// //             onClick={() => setSignOpen(true)}
// //           >
// //             <div className="hidden sm:flex flex-col leading-tight">
// //               <span>My Account</span>
// //               <span className="font-bold">Sign In</span>
// //             </div>
// //             <FaUser className="text-xl md:text-2xl" />
// //           </div>
// //         </div>
// //          </div>

// //          <Header/>

        
// //       </div>

// //       {/* Delivery Pincode Modal */}
// //       <Dialog
// //         open={showPincodeModal}
// //         onClose={() => setShowPincodeModal(false)}
// //         maxWidth="sm"
// //         fullWidth
// //       >
// //         <div className="bg-gray-700 text-center p-6 relative">
// //           <button
// //             onClick={() => setShowPincodeModal(false)}
// //             className="absolute top-3 right-3 text-white text-xl font-bold"
// //           >
// //             ✕
// //           </button>
// //           <img
// //             src="https://img.poorvika.com//pincode_request.jpg"
// //             alt="map"
         
// //             className="w-full mx-auto mb-4 rounded"
// //           />
// //           <h2 className="text-orange-500 font-bold text-lg mb-2">
// //             Help us to serve you better
// //           </h2>
// //           <p className="text-white text-sm mb-4">
// //             Enter your delivery pincode to check nearest stores, product
// //             availability & faster delivery options
// //           </p>
// //           <div className="flex">
// //             <input
// //               type="text"
// //               value={pincode}
// //               onChange={(e) => setPincode(e.target.value)}
// //               placeholder="Enter Pincode"
// //               className="w-full px-3 py-2 rounded-l-md outline-none"
// //             />
// //             <button className="bg-black text-white px-4 rounded-r-md">
// //               Submit
// //             </button>
// //           </div>
// //         </div>
// //       </Dialog>

// //       {/* Locate Stores Modal */}
// //       <Dialog
// //         open={showLocateModal}
// //         onClose={() => setShowLocateModal(false)}
// //         maxWidth="sm"
// //         fullWidth
// //       >
// //         <div className="bg-gray-100 text-center p-6 relative">
// //           <button
// //             onClick={() => setShowLocateModal(false)}
// //             className="absolute top-3 right-3 text-black text-xl font-bold"
// //           >
// //             ✕
// //           </button>
// //           <p className="mb-2 font-bold text-orange-600">Service Centres</p>
// //           <div className="flex items-center gap-2 mb-4">
// //             <input
// //               type="text"
// //               placeholder="Enter PIN code"
// //               className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 w-full"
// //             />
// //             <button className="bg-orange-500 text-white px-4 py-2 rounded">
// //               Check
// //             </button>
// //           </div>
// //           <p className="my-2">OR</p>
// //           <select className="border px-3 py-2 rounded mb-2 w-full">
// //             <option>Select State</option>
// //             <option>Uttar Pradesh</option>
// //             <option>Kolkata</option>
// //             <option>Bihar</option>
// //             <option>Tamil Nadu</option>
// //             <option>Maharashtra</option>
// //           </select>
// //           <select className="border px-3 py-2 rounded w-full">
// //             <option>Select City</option>
// //             <option>Lucknow</option>
// //             <option>Mumbai</option>
// //           </select>
// //         </div>
// //       </Dialog>

// //       {/* Cart Modal */}
// //       <Dialog
// //         open={showCartModal}
// //         onClose={() => setShowCartModal(false)}
// //         maxWidth="sm"
// //         fullWidth
// //       >
// //         <div className="bg-white text-center p-6 relative">
// //           <button
// //             onClick={() => setShowCartModal(false)}
// //             className="absolute top-3 right-3 text-black text-xl font-bold"
// //           >
// //             ✕
// //           </button>
// //           <h2 className="text-orange-600 font-bold text-lg mb-2">
// //             Your Shopping Cart
// //           </h2>
// //           <p className="text-gray-600">No items in your cart yet!</p>
// //         </div>
// //       </Dialog>

// //       {/* Sign In / Sign Up Modal */}
// //       <SignModal open={signOpen} handleClose={() => setSignOpen(false)} />
      
// //     </>
// //   );
// // };

// // export default Navbar;

// import React, { useState } from "react";
// import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
// import { MdLocationOn } from "react-icons/md";
// import { Dialog } from "@mui/material";
// import SignModal from "./Sign";
// import Header from "./Header";
// import { useNavigate } from "react-router-dom";

// const Navbar = () => {
//   const [showPincodeModal, setShowPincodeModal] = useState(false);
//   const [showLocateModal, setShowLocateModal] = useState(false);
//   const [showCartModal, setShowCartModal] = useState(false);
//   const [signOpen, setSignOpen] = useState(false);
//   const [pincode, setPincode] = useState("");

//   const handleClick = () => {
//     setShowCartModal(true);  
//     navigate("/card");       
//   };
//   const navigate=useNavigate()

//   return (
//     <>
//       {/* Navbar */}

//       <div className=" sticky top-0  z-50">

     
//       <div className=" bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 md:px-6 py-2 flex items-center justify-between">
        
//         {/* Left Logo */}
//         <div className="flex items-center space-x-2 md:space-x-5">
//           <img
//             src="https://img.poorvika.com/common/Poorvika-english-logo.svg"
//             className="h-6 md:h-10"
//                onClick={()=>navigate("/")}
//             alt="Logo"
//           />
//         </div>

//         {/* Search Bar */}
//         <div className="hidden sm:flex items-center w-1/2 md:w-1/3">
//           <input
//             type="text"
//             placeholder="Search for Products, Brands, Offers"
//             className="w-full px-3 md:px-4 py-2 bg-white rounded-l-full text-black outline-none h-9 md:h-10 text-sm md:text-base"
//           />
//           <button className="bg-white h-9 md:h-10 w-10 md:w-12 flex items-center justify-center rounded-r-full border-l">
//             <FaSearch className="text-black text-base md:text-lg" />
//           </button>
//         </div>

//         {/* Right Section */}
//         <div className="flex items-center space-x-4 md:space-x-8 text-xs md:text-sm">
//           {/* Delivery */}
//           <div
//             className="hidden sm:flex items-center gap-1 cursor-pointer"
//             onClick={() => setShowPincodeModal(true)}
//           >
//             <div className="flex flex-col leading-tight">
//               <span>Delivery to</span>
//               <span className="font-bold">CENTRAL DE...</span>
//             </div>
//             <MdLocationOn className="text-lg md:text-xl" />
//           </div>

//           {/* Locate Stores */}
//           <div
//             className="hidden sm:flex flex-col leading-tight cursor-pointer"
//             onClick={() => setShowLocateModal(true)}
//           >
//             <span>Locate</span>
//             <span className="font-bold">Stores ▼</span>
//           </div>

//           {/* Cart */}
//           <div
//             className="flex items-center gap-2 cursor-pointer"
//             onClick={handleClick}
//           >
//             <div className="hidden sm:flex flex-col leading-tight">
//               <span>0 Items</span>
//               <span>₹ 0</span>

//             </div>
//             <FaShoppingCart className="text-xl md:text-2xl" />
                        

//           </div>

//           {/* Account */}
//           <div
//             className="flex items-center gap-2 cursor-pointer"
//             onClick={() => setSignOpen(true)}
//           >
//             <div className="hidden sm:flex flex-col leading-tight">
//               <span>My Account</span>
//               <span className="font-bold">Sign In</span>
//             </div>
//             <FaUser className="text-xl md:text-2xl" />
//           </div>
//         </div>
//          </div>

//          <Header/>

        
//       </div>

//       {/* Delivery Pincode Modal */}
//       <Dialog
//         open={showPincodeModal}
//         onClose={() => setShowPincodeModal(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <div className="bg-gray-700 text-center p-6 relative">
//           <button
//             onClick={() => setShowPincodeModal(false)}
//             className="absolute top-3 right-3 text-white text-xl font-bold"
//           >
//             ✕
//           </button>
//           <img
//             src="https://img.poorvika.com//pincode_request.jpg"
//             alt="map"
         
//             className="w-full mx-auto mb-4 rounded"
//           />
//           <h2 className="text-orange-500 font-bold text-lg mb-2">
//             Help us to serve you better
//           </h2>
//           <p className="text-white text-sm mb-4">
//             Enter your delivery pincode to check nearest stores, product
//             availability & faster delivery options
//           </p>
//           <div className="flex">
//             <input
//               type="text"
//               value={pincode}
//               onChange={(e) => setPincode(e.target.value)}
//               placeholder="Enter Pincode"
//               className="w-full px-3 py-2 rounded-l-md outline-none"
//             />
//             <button className="bg-black text-white px-4 rounded-r-md">
//               Submit
//             </button>
//           </div>
//         </div>
//       </Dialog>

//       {/* Locate Stores Modal */}
//       <Dialog
//         open={showLocateModal}
//         onClose={() => setShowLocateModal(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <div className="bg-gray-100 text-center p-6 relative">
//           <button
//             onClick={() => setShowLocateModal(false)}
//             className="absolute top-3 right-3 text-black text-xl font-bold"
//           >
//             ✕
//           </button>
//           <p className="mb-2 font-bold text-orange-600">Service Centres</p>
//           <div className="flex items-center gap-2 mb-4">
//             <input
//               type="text"
//               placeholder="Enter PIN code"
//               className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 w-full"
//             />
//             <button className="bg-orange-500 text-white px-4 py-2 rounded">
//               Check
//             </button>
//           </div>
//           <p className="my-2">OR</p>
//           <select className="border px-3 py-2 rounded mb-2 w-full">
//             <option>Select State</option>
//             <option>Uttar Pradesh</option>
//             <option>Kolkata</option>
//             <option>Bihar</option>
//             <option>Tamil Nadu</option>
//             <option>Maharashtra</option>
//           </select>
//           <select className="border px-3 py-2 rounded w-full">
//             <option>Select City</option>
//             <option>Lucknow</option>
//             <option>Mumbai</option>
//           </select>
//         </div>
//       </Dialog>

//       {/* Cart Modal */}
//       {/* <Dialog
//         open={showCartModal}
//         onClose={() => setShowCartModal(false)}
//         maxWidth="sm"
        
//         fullWidth
//       >
//         <div className="bg-white text-center  p-6 relative">
//           <button
//             onClick={() => setShowCartModal(false)}
//             className="absolute top-3 right-3 text-black text-xl font-bold"
//           >
//             ✕
//           </button>
//           <h2 className="text-orange-600 font-bold text-lg mb-2">
//             Your Shopping Cart
//           </h2>
//           <p className="text-gray-600">No items in your cart yet!</p>
//         </div>
//       </Dialog> */}

//       {/* Sign In / Sign Up Modal */}
//       <SignModal open={signOpen} handleClose={() => setSignOpen(false)} />
      
//     </>
//   );
// };

// export default Navbar;
import React, { useState } from "react";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { Dialog } from "@mui/material";
import SignModal from "./Sign";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [showPincodeModal, setShowPincodeModal] = useState(false);
  const [showLocateModal, setShowLocateModal] = useState(false);
  const [signOpen, setSignOpen] = useState(false);
  const [pincode, setPincode] = useState("");

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/card");
  };

  return (
    <>
      {/* Navbar */}
      <div className="sticky top-0 z-50">
        <div
          className="bg-gradient-to-r from-orange-500 to-orange-600 text-white 
                     px-3 sm:px-4 md:px-6 py-2 
                     flex items-center justify-between gap-y-2 
                     flex-wrap sm:flex-nowrap"
        >
          {/* Left Logo */}
          <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-2 flex-shrink-0 order-1">
            <img
              src="https://img.poorvika.com/common/Poorvika-english-logo.svg"
              className="h-6 sm:h-8 md:h-7 lg:h-8 cursor-pointer"
              onClick={() => navigate("/")}
              alt="Logo"
            />
          </div>

          {/* Search Bar */}
          <div
            className="hidden sm:flex items-center flex-1 
                       max-w-md md:max-w-2xl lg:max-w-xl 
                       order-2 mx-3"
          >
            <input
              type="text"
              placeholder="Search for Products, Brands, Offers"
              className="w-[80%] px-3 md:px-4 py-2 
                         bg-white rounded-l-full text-black outline-none 
                         h-8 sm:h-9 md:h-9 lg:h-9 
                         text-xs sm:text-sm md:text-sm lg:text-base"
            />
            <button
              className="bg-white h-8 sm:h-9 md:h-9 lg:h-9 
                         w-8 sm:w-10 md:w-10 lg:w-12 
                         flex items-center justify-center 
                         rounded-r-full border-l"
            >
              <FaSearch className="text-black text-sm sm:text-base md:text-base lg:text-lg" />
            </button>
          </div>

          {/* Right Section */}
          <div
            className="flex items-center 
                       space-x-3 sm:space-x-4 md:space-x-5 lg:space-x-8  lg:px-5
                       text-[10px] sm:text-xs md:text-[10px] lg:text-xs md:max-w-4xl
                       font-medium flex-shrink-0 order-3"
          >
            {/* Delivery */}
            <div
              className="hidden sm:flex items-center gap-1 cursor-pointer"
              onClick={() => setShowPincodeModal(true)}
            >
              <div className="flex flex-col   md:hidden lg:flex leading-tight max-w-[120px] truncate">
                <span>Delivery to</span>
                <span className="font-bold truncate">CENTRAL DE...</span>
              </div>
              <MdLocationOn className="text-lg md:text-2xl lg:text-2xl" />
            </div>

            {/* Locate Stores */}
            <div
              className="hidden sm:flex   md:hidden lg:flex flex-col leading-tight cursor-pointer"
              onClick={() => setShowLocateModal(true)}
            >
              <span>Locate</span>
              <span className="font-bold">Stores ▼</span>
            </div>

            {/* Cart */}
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={handleClick}
            >
              <div className="hidden sm:flex  md:hidden lg:flex  flex-col leading-tight">
                <span>0 Items</span>
                <span>₹ 0</span>
              </div>
              <FaShoppingCart className="text-lg md:text-xl lg:text-2xl" />
            </div>

            {/* Account */}
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => setSignOpen(true)}
            >
              <div className="hidden sm:flex flex-col  md:hidden lg:flex  leading-tight">
                <span>My Account</span>
                <span className="font-bold">Sign In</span>
              </div>
              <FaUser className="text-lg md:text-xl lg:text-2xl" />
            </div>
          </div>
        </div>

        {/* Header under navbar */}
        <Header />
      </div>

      {/* Delivery Pincode Modal */}
      <Dialog
        open={showPincodeModal}
        onClose={() => setShowPincodeModal(false)}
        maxWidth="sm"
        fullWidth
      >
        <div className="bg-gray-700 text-center p-6 relative">
          <button
            onClick={() => setShowPincodeModal(false)}
            className="absolute top-3 right-3 text-white text-xl font-bold"
          >
            ✕
          </button>
          <img
            src="https://img.poorvika.com//pincode_request.jpg"
            alt="map"
            className="w-full mx-auto mb-4 rounded"
          />
          <h2 className="text-orange-500 font-bold text-lg mb-2">
            Help us to serve you better
          </h2>
          <p className="text-white text-sm mb-4">
            Enter your delivery pincode to check nearest stores, product
            availability & faster delivery options
          </p>
          <div className="flex">
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              placeholder="Enter Pincode"
              className="w-full px-3 py-2 rounded-l-md outline-none"
            />
            <button className="bg-black text-white px-4 rounded-r-md">
              Submit
            </button>
          </div>
        </div>
      </Dialog>

      {/* Locate Stores Modal */}
      <Dialog
        open={showLocateModal}
        onClose={() => setShowLocateModal(false)}
        maxWidth="sm"
        fullWidth
      >
        <div className="bg-gray-100 text-center p-6 relative">
          <button
            onClick={() => setShowLocateModal(false)}
            className="absolute top-3 right-3 text-black text-xl font-bold"
          >
            ✕
          </button>
          <p className="mb-2 font-bold text-orange-600">Service Centres</p>
          <div className="flex items-center gap-2 mb-4">
            <input
              type="text"
              placeholder="Enter PIN code"
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 w-full"
            />
            <button className="bg-orange-500 text-white px-4 py-2 rounded">
              Check
            </button>
          </div>
          <p className="my-2">OR</p>
          <select className="border px-3 py-2 rounded mb-2 w-full">
            <option>Select State</option>
            <option>Uttar Pradesh</option>
            <option>Kolkata</option>
            <option>Bihar</option>
            <option>Tamil Nadu</option>
            <option>Maharashtra</option>
          </select>
          <select className="border px-3 py-2 rounded w-full">
            <option>Select City</option>
            <option>Lucknow</option>
            <option>Mumbai</option>
          </select>
        </div>
      </Dialog>

      {/* Sign In / Sign Up Modal */}
      <SignModal open={signOpen} handleClose={() => setSignOpen(false)} />
    </>
  );
};

export default Navbar;
