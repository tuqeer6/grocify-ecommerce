import React from 'react'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import Category from '../Caterory/Category'
import Value from '../Value/Value'
import Products from '../Products/Products'
import Discount from '../Discount/Discount'
import Process from '../Process/Process'
import Testimo from '../Testimo/Testimo'
import Footer from '../Footer/Footer'

const Home = () => {
  return (
    <div >
        {/* <Navbar/> */}
        <Hero/>
        <Category/>
        <Value/>
        <Products/>
        <Discount/>
        <Process/>
        <Testimo/>
        {/* <Footer/> */}

    </div>
  )
}

export default Home