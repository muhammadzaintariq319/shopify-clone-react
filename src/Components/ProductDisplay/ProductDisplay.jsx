import React, { useContext, useState } from 'react'
import "./ProductDisplay.css"
import star_icon from "../../assets/star_icon.png"
import star_dull_icon from "../../assets/star_dull_icon.png";
import { ShopContext } from '../../Context/ShopContext';

const ProductDisplay = (props) => {
  const { product } = props;
  const { addTocart } = useContext(ShopContext);
  
  const [mainImage, setMainImage] = useState(product.image);
  const [selectedSize, setSelectedSize] = useState('M');
  const [showToast, setShowToast] = useState(false);
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  const handleAddToCart = () => {
    addTocart(product.id);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000); // Hide after 3 seconds
  }

  return (
    <div className='productdisplay'>
      {/* Toast Notification */}
      {showToast && (
        <div className="toast-notification">
          Item added to cart successfully!
        </div>
      )}

      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="" onClick={() => setMainImage(product.image)} />
          <img src={product.image} alt="" onClick={() => setMainImage(product.image)} />
          <img src={product.image} alt="" onClick={() => setMainImage(product.image)} />
          <img src={product.image} alt="" onClick={() => setMainImage(product.image)} />
        </div>
        <div className='productdisplay-img'>
          <img className='productdisplay-main-img' src={mainImage} alt="Main Product" />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-star">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull_icon} alt="" />
          <p>(130)</p>
        </div>
        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-price-old">
            ${product.old_price}
          </div>
          <div className="productdisplay-right-price-new">
            ${product.new_price}
          </div>
        </div>
        <div className="productdisplay-right-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos, eaque. Amet reiciendis minus modi eum soluta hic autem, rem corrupti quibusdam.
        </div>
        <div className='productdisplay-right-size'>
          <h1>Select Size</h1>
          <div className="productdisplay-right-sizes">
            {sizes.map((size) => (
              <div 
                key={size}
                className={selectedSize === size ? 'active-size' : ''}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </div>
            ))}
          </div>
        </div>
        <button onClick={handleAddToCart}>ADD TO CART</button>
        <div className="productdisplay-right-category">
          <span>Category:</span> Women, T-Shirt, Crop Top
        </div>
        <div className="productdisplay-right-category">
          <span>Tags:</span> Modern, Latest, Trend Shorts
        </div>
      </div>
    </div>
  )
}

export default ProductDisplay