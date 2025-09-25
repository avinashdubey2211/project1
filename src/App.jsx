
import Categories from './ Categories.jsx'
import './App.css'
import { BrowserRouter as Router, Routes, Route, useLocation, } from 'react-router-dom'
import BrandSlider from './BrandSlider'
import Electronic_page from './Electronic_page'
import Footer from './Footer'
import Header from './Header'
import Home_Application from './Home_Application '
import Home_Product from './Home_Product'
import ImageCarousel from './ImageCarousel'
import Kitchen_Product from './Kitchen_Product'
import Laptop_Page from './Laptop_Page'
import LaptopCarousel from './LaptopCarousel'
import Sign from './Sign'
import Navbar from './Navbar'
import Laptop from './Laptop'
import  Laptop_All from './Laptop_All'
import Personal_Care from './Personal_Care'
import Phone_page from './Phone_page'
import ProductCarousel from './ProductCarousel'
import ProductSlider from './ProductSlider'
import Smart_Product from './Smart_Product'
import Smart_Technology from './Smart_Technology'
import Television_Producd from './Television_Producd'
import Test from './Test'
import Tv_Audio from './Tv_Audio'
import VideoCarousel from './VideoCarousel'
import Categories_detail from './Categories_detail.jsx'
import Home from './Pages/Home/index.jsx'
import Tv_Page from './Tv_Page.jsx'
import Kitchan_page from './Kitchan_page.jsx'
import Home_page from './Home_page.jsx'
import Smart_Page from './Smart_Page.jsx'
import Personal_Care_Page from './Personal_Care_Page.jsx'
import Electronic_detail1 from './Electronic_detail1.jsx'
import Electronic_detail2 from './Electronic_detail2.jsx'
import Electronic_detail3 from './Electronic_detail3.jsx'
import Mobile_Page from './Mobile_Page.jsx'
import { FaWhatsapp } from "react-icons/fa";
import { useEffect } from 'react'
import Mobile_All from './Mobile_All.jsx'
import All_Order_Page from './All_Order_Page.jsx'
import Wishlist from './Wishlist.jsx'
import Address from './Address.jsx'
import Contact from './Contact.jsx'
import Account from './Account.jsx'
import  Card  from './card.jsx'







function App() {

  const location=useLocation()


  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]); 
 

  return (
  <>
  

  <Navbar/>
   
     {/* <ImageCarousel/> */}
     <Routes>  

    

<Route path='/' element={<Home/>}/>
            <Route path="/sign" element={<Sign />} />
            <Route path="/categories_detail" element={<Categories_detail/>} />  
                        
              <Route path="/laptop" element={<Laptop/>} />
                <Route path="/tv_page" element={<Tv_Page/>} />
                   <Route path="/kitchan_page" element={<Kitchan_page/>} />
                   <Route path="/home_page" element={<Home_page/>} />
                   <Route path="/smart_page" element={<Smart_Page/>} />
             <Route path="/personal_care_page" element={<Personal_Care_Page/>} />
              <Route path="/electronic_detail1" element={<Electronic_detail1/>} />
              <Route path="/electronic_detail2" element={<Electronic_detail2/>} />
                      <Route path="/electronic_detail3" element={<Electronic_detail3/>} />
                     <Route path="/mobile_page" element={<Mobile_Page/>} />
                     <Route path="/laptop_all" element={<Laptop_All/>} />
                      <Route path="/mobile_all" element={<Mobile_All/>} />
                       <Route path="/all_order_page" element={<All_Order_Page/>} />
                   <Route path="/wishlist" element={<Wishlist/>} />
                    <Route path="/address" element={<Address/>} />
                    <Route path="/contact" element={<Contact/>} />
<Route path="/account" element={<Account />} />
<Route path="/card" element={<Card />} />  










              </Routes>


       <a
      href="https://wa.me/917317018945" 
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition duration-300"
    >
      <FaWhatsapp size={30} />
    </a>
  </>
  )
}

export default App
