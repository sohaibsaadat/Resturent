import React from "react";
import { facebook, group11, group12, instagram, logo, twitter } from "../assets/assets";
import { Copyright } from "lucide-react";

const Footer = () => {
  return (
    <div id="contact" className="w-full">
<div
      style={{ backgroundImage: `url(${group12})` }}
      className="  border-gray-400 border-b  py-15 bg-no-repeat bg-contain flex lg:flex-row flex-col justify-center gap-15 items-center bg-center "
    >
      <div className="flex gap-10 md:items-start items-center flex-col">
        <img className="w-40" src={logo} alt="" />
        <div className="max-w-90">
          <p className="md:text-start text-center text-gray-400 text-md">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga,
            sapiente hic! Animi <span className="underline cursor-pointer">Learn More</span>
          </p>
        </div>

        <div className="flex lg:items-start items-center gap-6 flex-col">
          <h1 className="font-bold">OPENING HOURS</h1>
          <div className="flex lg:flex-row flex-col gap-10">
            <ul>
              <li className="text-gray-500 text-sm">Monday-Friday</li>
              <li className="text-gray-500 text-sm">8:00 am to 9:00 pm</li>
            </ul>
            <ul>
              <li className="text-gray-500 text-sm">Saturday</li>
              <li className="text-gray-500 text-sm">8:00 am to 9:00 pm</li>
            </ul>
            <ul>
              <li className="text-gray-500 text-sm">Sunday</li>
              <li className="text-gray-500 text-sm">CLOSED</li>
            </ul>
          </div>
        </div>
      </div>

    <div className="flex md:flex-row flex-col gap-10">
  <div>
        <h1 className="font-bold">NAVIGATION</h1>
         <ul className=" flex cursor-pointer flex-col gap-5">
              <li className="text-gray-500 hover:text-orange-600 text-sm">Menu</li>
              <li className="text-gray-500 hover:text-orange-600 text-sm">About Us</li>
              <li className="text-gray-500 hover:text-orange-600 text-sm">Contact Us</li>
              <li className="text-gray-500 hover:text-orange-600 text-sm">Special Dishes</li>
            </ul>
      </div>
      <div>
        <h1 className="font-bold">NAVIGATION</h1>
         <ul className=" flex flex-col cursor-pointer gap-5">
              <li className="text-gray-500 hover:text-orange-600 text-sm">Fish &  Viggles</li>
              <li className="text-gray-500 hover:text-orange-600 text-sm">Tofu Chili</li>
              <li className="text-gray-500 hover:text-orange-600 text-sm">Egg & Cocumber</li>
              <li className="text-gray-500 hover:text-orange-600 text-sm">Lumpia w/Suace</li>
            </ul>
      </div>
      <div className="flex h- flex-col gap-5">
        <h1 className="font-bold">SOCIAL MEDIA</h1>
         <ul className=" cursor-pointer flex items-center w-35 gap-5">
              <li className="text-gray-500 hover:text-orange-600 text-sm"><img src={instagram} alt="" /></li>
              <li className="text-gray-500 hover:text-orange-600 text-sm"><img src={facebook} alt="" /></li>
              <li className="text-gray-500 hover:text-orange-600 text-sm"><img src={twitter} alt="" /></li>
             
            </ul>
      </div>

    </div>

    </div>
    <div className="lg:px-25 px-5 py-1 items-center flex lg:flex-row flex-col justify-center">
 <Copyright/>       
 <p className=" w-full text-md">
            This Website Is Developed By Sohaib Saadat 
          </p>  
    </div>
            </div>
    
  );
};

export default Footer;
