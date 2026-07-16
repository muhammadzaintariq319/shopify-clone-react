import React from 'react'
import "./Hero.css"
import hand_icon from "../../assets/hand_icon.png"
import arrow_icon from "../../assets/arrow_icon.png"
import men from "../../assets/p8.webp"
const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
        <h2>BEST DEALS ! BEST PRICES !</h2>

        <div className="hero-hand-icon">
          <p>New 👋</p>
        </div>
        <p>Collections</p>
        <p>For Everyone</p>
        <div className="hero-latest-btn">
          <div>Latest Collection &rarr;</div>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-glow"></div>
        <img src={men} alt="" height="400px" />
      </div>
    </div>
  )
}

export default Hero