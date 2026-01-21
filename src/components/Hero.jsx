import React from "react";
import { motion } from "framer-motion";

import {
  dish2_1,
  facebook,
  group1,
  group2,
  group3,
  instagram,
  logo,
  mask1,
  twitter,
} from "../assets/assets";
import Btn from "../utils/Btn";

const Hero = () => {
  return (
    <div id="about"  className="lg:px-35 sm:px-5 px-0  md:px-5 lg:min-h-screen flex flex-col">
      <div className="flex  md:flex-row flex-col gap-5 py-5 items-center justify-between">
        <div>
          <img src={logo} alt="" />
        </div>
        <div>
          <ul className="flex gap-5 text-xs lg:gap-5  xl:text-lg cursor-pointer">
            <a href="#about">

            <li className="hover:text-orange-500">Home</li>
            </a>
            <a href="#ourspecial">

            <li className="hover:text-orange-500">Our Special</li>
            </a>
            <a href="#chefs">

            <li className="hover:text-orange-500">Our Chefs</li>
            </a>
            <a href="#testimonials">

            <li className="hover:text-orange-500">Testimonials</li>
            </a>
            <a href="#contact">

            <li className="hover:text-orange-500">Contact</li>
            </a>
          </ul>
        </div>
        <div>
          <Btn text="Book A Table" bgClr="bg-[#EA6D27]" txtClr="text-white" />
        </div>
      </div>

      <div data-aos="fade-up" className="flex-1 bg-[url('/Maskgroup-2.png')] bg-cover sm:bg-none bg-no-repeat items-center flex ">
        <div className="flex flex-col w-full lg:gap-8 gap-2 items-center sm:items-start justify-center">
          <div className="">
            <h1 className="max-w-98 md:text-5xl text-2xl sm:text-start text-center  text-white   sm:text-black font-bold">
              We provide the best food for you
            </h1>
          </div>

          <div>
            <p className="max-w-98 text-gray-400 text-lg">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga,
              sapiente hic! Animi non vitae perspiciatis?
            </p>
          </div>
          <div className="flex md:flex-row flex-col  lg:items-start items-center gap-5">
            <Btn text="Menue" txtClr="text-white" bgClr="bg-black" />
            <Btn text="Book a table" txtClr="text-white" bgClr="bg-[#EA6D27]" />
          </div>
          <div></div>
          <div className="flex invert gap-5">
            <img className="w-8" src={facebook} alt="" />
            <img className="w-8" src={instagram} alt="" />
            <img className="w-8" src={twitter} alt="" />
          </div>
        </div>

        <div className="w-full hidden sm:flex flex-col justify-center">
          <div className="  hidden lg:flex absolute top-15 w-auto min-w-fit justify-between gap- md:gap-0  lg:gap-30">
            <img data-aos="zoom-in" className="w-50" src={group2} alt="" />
            <img className="w-50" src={group1} alt="" />
          </div>

          <div className="w-full flex justify-center items-center z-15 relative">
            <img  className="w-80" src={mask1} alt="" />
          </div>

          <div className=" hidden lg:flex absolute bottom-0 w-auto min-w-fit items-center justify-between gap-10 lg:gap-45">
            <motion.img
        src={dish2_1}
        alt="Spinning logo/image"
className="w-40 h-40 relative z-20"    
    animate={{ rotate: 360 }}                     // from current → 360°
        transition={{
          duration: 4,                                // seconds per full rotation (lower = faster)
          ease: "linear",                             // constant speed (no easing)
          repeat: Infinity,                           // loops forever
          repeatType: "loop",                         // default, but explicit is fine
        }}
      />
            <img className="w-50" src={group3} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
