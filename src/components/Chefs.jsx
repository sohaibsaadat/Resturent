import React from 'react'
import { chef, group2, group5, group6 } from '../assets/assets'
import {Camera, Check} from 'lucide-react'
import Btn from '../utils/Btn'

const Chefs = () => {
    const chefQuality=[
        {desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit"},
            {desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit"},
            {desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit"},
            {desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit"},
            {desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit"},
            {desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit"}
    ]
  return (
    <div id='chefs'  className='flex justify-center lg:px-25 px-5 items-center'>
        <div className='flex lg:flex-row flex-col p-5   gap-5'>
           <div className='lg:hidden block text-center'>
            <h1 className=" text-5xl font-bold">
           Our Epxert Chefs
            </h1>
          </div>
<div className='flex  h-fit items-center'>
 
        <img className='lg:flex hidden relative right-25' src={group5} alt="" />
        <img className='lg:flex hidden' src={group6} alt="" />
       
      </div>

      <div className='flex lg:flex-row flex-col items-center  relative lg:py-30 py-5  right-0 lg:right-20'>

 <div data-aos-delay="1000" data-aos="fade-up" className='flex flex-col gap-15'>
        <div className='lg:block hidden'>
            <h1 className=" text-5xl font-bold">
           Our Epxert Chefs
            </h1>
          </div>
<div className="grid lg:grid-cols-2 grid-col-1 gap-x-12 gap-y-10 ">
  {chefQuality.map((qlty, index) => (
    <div key={index} className='flex gap-5'>
      
      <div className='text-white bg-[#EA6D27] h-fit w-fit p-2 rounded-full'>
        <Check/>
      </div>

      <p className="max-w-120 text-gray-400 lg:text-lg">
        {qlty.desc}
      </p>

    </div>
  ))}
</div>

 <div className="flex lg:justify-start justify-center gap-5">
            <Btn text="Menue" txtClr="text-white" bgClr="bg-black" />
            <Btn text="Book a table" txtClr="text-white" bgClr="bg-[#EA6D27]" />
          </div>

      </div>
      <div data-aos-delay="300" data-aos="fade-up" >
        <img src={chef} alt="" />
      </div>
      </div>
     


      

        </div>
      
    </div>
  )
}

export default Chefs
