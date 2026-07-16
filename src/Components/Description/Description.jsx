import React, { useState } from 'react'
import "./Description.css"

const Description = () => {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div 
              className={`descriptionbox-nav-box ${activeTab === 'description' ? 'active-tab' : 'fade'}`}
              onClick={() => setActiveTab('description')}
            >
                Description
            </div>
            <div 
              className={`descriptionbox-nav-box ${activeTab === 'reviews' ? 'active-tab' : 'fade'}`}
              onClick={() => setActiveTab('reviews')}
            >
                Review (135)
            </div>
        </div>
        <div className="descriptionbox-description">
          {activeTab === 'description' ? (
            <>
              <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Praesentium reiciendis exercitationem amet totam nisi ullam cumque fugit magnam laudantium. Quis eos quam alias nisi explicabo ut, itaque qui fuga officiis.
              Maxime labore in molestiae, debitis vel, rem modi repudiandae ullam ipsam delectus dolores quibusdam reiciendis, hic temporibus beatae at aut possimus reprehenderit. Adipisci aut corporis iusto, excepturi quidem possimus omnis?</p>
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sed doloremque facilis neque non nihil quam veritatis a. Ratione dolore debitis quia possimus natus quo consequatur exercitationem quae unde, laboriosam iure!</p>
            </>
          ) : (
            <p><strong>Customer Reviews:</strong><br/><br/>★★★★★ "Absolutely love this product! The quality is amazing and it arrived perfectly on time." - Sarah J.<br/><br/>★★★★☆ "Great fit, but the color was slightly darker than the picture. Still highly recommended!" - John D.</p>
          )}
        </div>
    </div>
  )
}

export default Description