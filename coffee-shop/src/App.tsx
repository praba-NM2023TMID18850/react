// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/Header'
import Card from './component/Card'
// import Twocol from './component/Twocol'
import Footer from './component/Footer'
import Blog from './component/Blog'
import Testmonial from './component/Testmonial'

function App() {
  

  return (
    <>
    <h1 className='text-primary display-1 text-uppercase font-weight-bold'>coffee-shop</h1>
    <Header/>
    <Card/>
    {/* <Twocol/> */}
    <Blog/>
    <Testmonial/>
    <Footer/>
      
    </>
  )
}

export default App
