import React from 'react'

function Gallery() {
  return (
    <>
    <div className="head"><h1><center>Welcome</center></h1></div>
    <Navbar/>
    <div className="main">
      <img className='img1' src="/public/dante.jpg" alt="dante" />
      <div className="top">
        <p>Home</p><br />
        <p>Contact</p><br />
        <p>About</p>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default Gallery