import React, { useState } from 'react';
import './Menu.css';

const Menu = () => {
  const [mobileNavActive, setMobileNavActive] = useState(false);

  const toggleMobileNav = () => {
    setMobileNavActive(!mobileNavActive);
  };

  const menuCategories = [
    {
      name: "Starters",
      items: [
        { name: "Bruschetta", price: "$8", desc: "Toasted bread with tomatoes, garlic & basil" },
        { name: "Soup of the Day", price: "$7", desc: "Ask your server about today's selection" },
        { name: "Calamari", price: "$12", desc: "Fried squid with lemon aioli" }
      ]
    },
    {
      name: "Main Courses",
      items: [
        { name: "Spaghetti Carbonara", price: "$16", desc: "Classic Roman pasta with egg, cheese & pancetta" },
        { name: "Grilled Salmon", price: "$22", desc: "With seasonal vegetables and lemon butter" },
        { name: "Beef Tenderloin", price: "$28", desc: "8oz cut with mashed potatoes" }
      ]
    },
    {
      name: "Desserts",
      items: [
        { name: "Tiramisu", price: "$8", desc: "Coffee-flavored Italian dessert" },
        { name: "Chocolate Lava Cake", price: "$9", desc: "Warm chocolate cake with vanilla ice cream" }
      ]
    }
  ];

  return (
    <div className='app'>
      {/* Header */}
      <header id="header" className={`header ${mobileNavActive ? 'mobile-nav-active' : ''}`}>
        <div className="container">
          <a href="#" className="logo">
            <h1>JASSA<span>Restaurant</span></h1>
          </a>

          <nav id="navbar" className={`navbar ${mobileNavActive ? 'active' : ''}`}>
            <ul>
              <li><a href="#hero" onClick={() => setMobileNavActive(false)}>Home</a></li>
              <li><a href="#about" onClick={() => setMobileNavActive(false)}>About</a></li>
              <li><a href="#menu" onClick={() => setMobileNavActive(false)}>Menu</a></li>
              <li><a href="#gallery" onClick={() => setMobileNavActive(false)}>Gallery</a></li>
              <li className="dropdown">
                <a href="#"><span>More</span> <i className="bi bi-chevron-down"></i></a>
                <ul>
                  <li><a href="#">Special Offers</a></li>
                  <li><a href="#">Seasonal Menu</a></li>
                  <li><a href="#">Recipes</a></li>
                </ul>
              </li>
              <li><a href="#contact" onClick={() => setMobileNavActive(false)}>Contact</a></li>
            </ul>
          </nav>

          <a className="btn-book-a-table" href="#book-a-table">
            <i className="bi bi-calendar-check"></i> Book a Table
          </a>
          <i 
            className={`mobile-nav-toggle ${mobileNavActive ? 'bi-x' : 'bi-list'}`} 
            onClick={toggleMobileNav}
          ></i>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero d-flex align-items-center section-bg">
        <div className="container">
          <div className="row justify-content-between gy-5">
            <div className="col-lg-5 order-2 order-lg-1 d-flex flex-column justify-content-center align-items-center align-items-lg-start text-center text-lg-start">
              <h2>Savor the Taste of <span>Premium Cuisine</span></h2>
              <p>
                Experience culinary excellence with our carefully crafted dishes made from the freshest ingredients.
              </p>
              <div className="d-flex">
                <a href="#book-a-table" className="btn-book-a-table">Reserve Now</a>
                <a href="https://youtu.be/lE8NzMhdmK8" className="glightbox btn-watch-video d-flex align-items-center">
                  <i className="bi bi-play-circle"></i><span>Our Story</span>
                </a>
              </div>
            </div>
            <div className="col-lg-5 order-1 order-lg-2 text-center text-lg-start">
              <img src="assets/img/hero-img.png" className="img-fluid" alt="Delicious food presentation" />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu">
        <div className="container">
          <div className="section-header">
            <h2>Our Menu</h2>
            <p>Explore <span>Our Culinary Offerings</span></p>
          </div>

          <div className="menu-container">
            {menuCategories.map((category, index) => (
              <div key={index} className="menu-category">
                <h3 className="category-title">{category.name}</h3>
                <div className="menu-items">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="menu-item">
                      <div className="item-header">
                        <h4 className="item-name">{item.name}</h4>
                        <span className="item-price">{item.price}</span>
                      </div>
                      <p className="item-desc">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Jassa Restaurant</h4>
              <p>Where culinary artistry meets exceptional service for an unforgettable dining experience.</p>
              <div className="social-links">
                <a href="#"><i className="bi bi-facebook"></i></a>
                <a href="#"><i className="bi bi-instagram"></i></a>
                <a href="#"><i className="bi bi-twitter"></i></a>
              </div>
            </div>

            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#hero">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Contact Us</h4>
              <p>
                1266 Ludhiana<br />
                Punjab, 141008<br />
                India<br /><br />
                <strong>Phone:</strong> +1 5589 55488 55<br />
                <strong>Email:</strong> info@jassarestaurant.com
              </p>
            </div>
          </div>

          <div className="copyright">
            &copy; {new Date().getFullYear()} <strong>Jassa Restaurant</strong>. All Rights Reserved
          </div>
        </div>
      </footer>

      <a href="#" className="scroll-top d-flex align-items-center justify-content-center">
        <i className="bi bi-arrow-up"></i>
      </a>
    </div>
  );
};

export default Menu;