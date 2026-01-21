import React from 'react'
import Btn from './utils/Btn'
import Hero from './components/Hero'
import SpecialDeals from './components/SpecialDeals'
import Chefs from './components/Chefs'
import HappyCustomers from './components/HappyCustomers'
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Footer from './components/Footer'
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import Aos from 'aos'


const App = () => {
   useEffect(() => {
    Aos.init({
      duration: 1000,   // animation speed
      once: false        // animate only once
    });
  }, []);
  return (
    <div className=''>
<Hero/>
<SpecialDeals/>
<Chefs/>
<HappyCustomers/>
<Footer/>
    </div>
  )
}

export default App
