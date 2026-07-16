# Modern React E-Commerce Store 🛒

A fully responsive, modern e-commerce frontend application built with React.js and Vite. This project simulates a complete online shopping experience featuring dynamic product categories, interactive product details, and a globally managed shopping cart. 

## 🚀 Live Demo & Repository
**Repository:** [shopify-clone-react](https://github.com/muhammadzaintariq319/shopify-clone-react)

## ✨ Key Features

* **Single Page Application (SPA):** Seamless and lightning-fast page navigation without reloads using `react-router-dom`.
* **Global State Management:** A centralized `ShopContext` acts as the "brain" of the app, handling the shopping cart inventory and subtotal calculations globally.
* **Dynamic Categories:** Reusable templates for Men, Women, and Kids sections that automatically filter the master product list and swap promotional banners.
* **Interactive UI Elements:** 
  * Interactive image galleries and clickable size selectors.
  * Tabbed navigation for Product Descriptions vs. Reviews.
  * Animated success toast notifications upon adding items to the cart.
* **Real-time Cart Updates:** "Add to Cart" actions instantly update the global state, dynamically recalculating the cart subtotal and updating the Navbar notification badge.
* **Responsive Design:** Modular Vanilla CSS with flexbox/grid layouts and media queries ensuring a flawless experience on both desktop and mobile devices.

## 🛠️ Tech Stack

* **Framework:** React.js (Bootstrapped with Vite for fast HMR)
* **Routing:** React Router DOM
* **State Management:** React Context API
* **Styling:** Modular Vanilla CSS (custom, encapsulated styling)

## 📂 Project Structure

```text
📦 src
 ┣ 📂 Assets           # Static images, icons, and mock database (all_product.js)
 ┣ 📂 Components       # Reusable UI blocks
 ┃ ┣ 📂 Navbar         # Global top navigation with dynamic cart badge
 ┃ ┣ 📂 Hero           # Homepage hero section with vibrant gradients
 ┃ ┣ 📂 Item           # Standard product card with hover effects
 ┃ ┣ 📂 ProductDisplay # Interactive image gallery and Add to Cart logic
 ┃ ┣ 📂 Description    # Toggleable tabs for descriptions and reviews
 ┃ ┗ 📂 CartItems      # Responsive cart grid and promo code inputs
 ┣ 📂 Context          # Global state management
 ┃ ┗ 📜 ShopContext.jsx # Core application logic (cart data, subtotals, item counts)
 ┣ 📂 Pages            # Main route containers
 ┃ ┣ 📜 Shop.jsx       # Homepage layout
 ┃ ┣ 📜 ShopCategory.jsx # Dynamic category template (Men, Women, Kids)
 ┃ ┣ 📜 Product.jsx    # Individual product details page
 ┃ ┣ 📜 Cart.jsx       # User shopping cart page
 ┃ ┗ 📜 LoginSignup.jsx # User authentication UI
 ┗ 📜 App.jsx          # Root component and router configuration
