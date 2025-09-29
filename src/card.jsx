import React from 'react'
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
const card = () => {
     const navigate = useNavigate();
 return (
    <>
    <div className="flex flex-col items-center justify-center h-full py-10 bg-gray-200 shadow-orange-400 ">
     

      {/* Main Cart Box */}
      <div className="bg-white shadow-md rounded-lg p-10  flex flex-col items-center gap-6 w-full max-w-5xl">
      
        <div className="flex justify-center items-center mb-4">
<img src="https://img.poorvika.com/common/emty-cart.jpg" alt=""
className='h-40 w-full ' />
        </div>
        <h2 className="text-gray-800 font-semibold text-lg text-center">
          Your shopping cart is empty!
        </h2>
        <button
          onClick={() => navigate("/")} 
          className="bg-orange-500 text-white px-6 py-2 rounded shadow hover:bg-orange-600 transition"
        >
          Continue Shopping
        </button>
      </div>
      

    </div>
     <footer className="bg-white font-bold  text-black px-4 sm:px-6 md:px-12 py-10 border-t">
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
    </>
  );
}

export default card