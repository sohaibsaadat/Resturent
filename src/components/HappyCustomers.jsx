import React from 'react'
import { group12, mask2, mask3, stars } from '../assets/assets'
import Slider from "react-slick";
import Btn from '../utils/Btn';

const HappyCustomers = () => {

  const settings = {
    dots: true,
    infinite: true,
    
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000
  };

  const dealData = [
    { 
      img: mask2,
      heading: "Lorem, ipsum dolor.",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, sapiente hic! Animi non vitae perspiciatis?"
    },
    { 
      img: mask2,
      heading: "Lorem, ipsum dolor.",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, sapiente hic! Animi non vitae perspiciatis?"
    },
    { 
      img: mask2,
      heading: "Lorem, ipsum dolor.",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, sapiente hic! Animi non vitae perspiciatis?"
    },
    { 
      img: mask2,
      heading: "Great Service!",
      desc: "Amazing food and quick delivery. Highly recommended."
    }
  ];

  return (
    <div id='testimonials' className='bg-[#f3f3f4] flex md:px-25 px-5 py-15'>
      
      <div>
        <img className='right-25 relative' src={group12} alt="" />
      </div>

      <div className='flex w-full  relative lg:right-30 right-0 flex-col gap-20 items-center'>
<div className='flex flex-col gap-5'>
  <h1 className="text-5xl text-center    font-bold">
          Our Happy Customers
        </h1>

        <p className="max-w-120 text-center text-gray-400 text-lg">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

</div>
      
        {/* Slider wraps all slides */}
        <div className="w-full  max-w-xl">
          <Slider {...settings}>
            {dealData.map((deal, index) => (
              <div key={index} className="">
                <div className="cursor-pointer p-8 border border-gray-300 bg-white rounded-tl-4xl rounded-br-4xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex flex-col items-center">

                  <div className="flex flex-col items-center ">
                    <img className="w-24" src={deal.img} alt="" />
                    <img src={stars} alt="" />
                  </div>

                  <h1 className="font-bold text-lg mt-4">
                    {deal.heading}
                  </h1>

                  <p className="max-w-90 text-center text-gray-400 text-lg">
                    {deal.desc}
                  </p>

                </div>
              </div>
            ))}
          </Slider>
        </div>

<div
 data-aos-delay="1000" data-aos="fade-up"
  className="bg-cover rounded-3xl flex flex-col lg:px-25 px-10 relative  justify-center items-center gap-5 bg-center h-64 w-full"
  style={{ backgroundImage: `url(${mask3})` }}
>
<h1 className='lg:text-4xl lg:max-w-150    text-xl text-center text-white '>Get Your Promo Code By Subscribing To Our Newsletter</h1>

<div className='flex gap-1 flex-col lg:flex-row lg:items-start items-center  bg-white w-full px-3 py-2 border justify-between border-gray-700 rounded-2xl '>
  <input type="text" placeholder='Enter Your Email Address' className='lg:h-full h-15   lg:w-fit w-full rounded-2xl  focus:outline-none ' name="" id="" />
            <Btn text="Book a table" txtClr="text-white" bgClr="bg-[#EA6D27]" />

</div>
        </div>

      </div>
    </div>
  )
}

export default HappyCustomers;
