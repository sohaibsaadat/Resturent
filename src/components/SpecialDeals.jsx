import React from "react";
import { dish1, dish2_1, dish2_2, dish3, dish4, dish5, group1, group10, group2, group3, group4, group5, group9 } from "../assets/assets";
import Btn from "../utils/Btn";
import { motion } from "framer-motion";


const SpecialDeals = () => {

const dealData=[
  { img:dish1,price:"12$",heading:"Lorem, ipsum dolor.", desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, sapiente hic! Animi non vitae perspiciatis?"},
  { img:dish3,price:"12$",heading:"Lorem, ipsum dolor.", desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, sapiente hic! Animi non vitae perspiciatis?"},
  { img:dish4,price:"12$",heading:"Lorem, ipsum dolor.", desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, sapiente hic! Animi non vitae perspiciatis?"},
  { img:dish5,price:"12$",heading:"Lorem, ipsum dolor.", desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, sapiente hic! Animi non vitae perspiciatis?"}
]

  return (
    <div id="ourspecial" className="bg-[#f3f3f4] lg:px-25 px-5 flex flex-col gap-10 ">
      {/* Heading */}
      <div className="items-center text-center flex w-full justify-center pt-15">
        <img className="lg:flex hidden  w-55" src={group1} alt="" />
        <div className="flex lg:items-start items-center gap-5 flex-col">
          <h1 className="  text-5xl font-bold">Our Special Dishes</h1>
          <p className="max-w-120 lg:text-start text-center text-gray-400 text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga,
            sapiente hic! Animi non vitae perspiciatis?
          </p>
        </div>
        <img className= "lg:flex hidden w-35 relative right-12" src={group3} alt="" />
      </div>
      {/* Deals */}
      <div>
        <div className=" flex md:flex-row flex-col lg:gap-5 lg:items-start items-center  gap-5 justify-center">
          {
            dealData.map((deal,index)=>(
 <div
  className="flex cursor-pointer border-gray-400 border relative z-15 bg-[#f3f3f4] rounded-tl-4xl hover:-translate-y-2.5 hover:shadow-2xl transition-all duration-300  rounded-br-4xl w-fit p-5 flex-col justify-center items-center" 
         key={index}    >
            <div data-aos="fade-up"  className="flex justify-center ">
              <img  className="w-40" src={deal.img} alt="" />
              <p className="bg-black h-fit relative right-8 top-5 p-3 rounded-full w-fit text-white">{deal.price}</p>
            </div>
            <div data-aos="fade-up" className="w-fit flex flex-col  justify-center items-center">
              <h1 className="font-bold text-lg">
               {deal.heading}
              </h1>
 <p className="max-w-50 text-center text-gray-400 text-sm">
              {deal.desc}
            </p>            </div>
          </div>
            ))
          }
         
        </div>

        <div className="flex z-10 px-10 relative bottom-20 justify-between">
          <img className="lg:flex hidden rotate-150" src={group5} alt="" />
                    <img className="lg:flex hidden w-75 relative top-20" src={group2} alt="" />

          <img className="lg:flex hidden rotate-90" src={group9} alt="" />
        </div>
        <div className="flex relative bottom-35 justify-center">
          </div>
      </div>

<div>
 
  <div className="flex lg:flex-row flex-col w-fit justify-center items-center">
   <motion.img
        src={dish2_1}
        alt="Spinning logo/image"
        className="lg:w-300 w-100"           // adjust size as needed
        animate={{ rotate: 360 }}                     // from current → 360°
        transition={{
          duration: 4,                                // seconds per full rotation (lower = faster)
          ease: "linear",                             // constant speed (no easing)
          repeat: Infinity,                           // loops forever
          repeatType: "loop",                         // default, but explicit is fine
        }}
      />
 <div className="relative  bottom-30">
    <img className="lg:flex hidden w-60 " src={group1} alt="" />
  </div>
    <div className="flex lg:items-start items-center lg:right-20 right-0 relative flex-col gap-7 justify-center">
                <h1 className="lg:max-w-100 lg:w-fit lg:text-start text-center text-5xl font-bold">Welcome To Our Resturent</h1>
                <div className="flex">
<p className="max-w-200 lg:text-start text-center text-gray-400 text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga,
            sapiente hic! Animi non vitae perspiciatis?
          </p>
                </div>
                <div className="flex lg:justify-start justify-center relative z-15 w-full ">
<div className="flex h-fit overflow-visible gap-5">
                     <Btn text="Menue" txtClr="text-white" bgClr="bg-black" />
                     <Btn text="Book a table" txtClr="text-white" bgClr="bg-[#EA6D27]" />
                   </div>

                </div>
                             <img className="lg:flex hidden w-100 relative left-45 bottom-25" src={group2} alt="" />
          
    </div>
  </div>

  <div></div>
</div>


    </div>
  );
};

export default SpecialDeals;
