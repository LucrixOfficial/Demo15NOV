import { useState } from 'react'
import './App.css'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

function App() {

  return (
    <>
    <div className="head"><h1><center>Welcome</center></h1></div>
    <Navbar/>
    <div className="main">
      <img className='img1' src="/public/dante.jpg" alt="dante" />
      <div className="home">Home</div>
      <div className="contact">Contact</div>
      <div className="about">About</div>
    </div>

      <img className="img2" src="/public/pool.jpg" alt="pool" />
    <div className="text">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere consectetur cupiditate mollitia quis sunt animi officia repudiandae quam sapiente vel temporibus laboriosam sequi, possimus dicta. Quisquam neque doloremque numquam autem.
    </div>
      <img className="img3" src="/public/sam.png" alt="sam" />
    <Footer/>
    </>
  )
}

export default App
