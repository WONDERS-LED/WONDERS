import React from 'react'
import Home from './Component/Home'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './Component/ScrollToTop'
import Info from './Info'

const MainLayout = () => {
  
  return (
    <div className='min-h-screen w-full overflow-hidden'>
        <Info/>
        <Navbar/>
        <ScrollToTop/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default MainLayout