import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function CarDetailsPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "recent.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  ================= NAVBAR =================  */}
 
<div className="navbar"> <div className="container navbar-inner"> {/*  LOGO  */} <a href="index.html" className="logo">
            VELO<span>CIA</span> </a> {/*  NAVIGATION  */} <div className="nav-links"> {/*  HOME  */} <a href="index.html">Home</a> {/*  EXPLORE CARS DROPDOWN  */} <div className="dropdown"> <a href="cars.html" className="dropdown-title">
                    Explore Cars <span>▾</span> </a> <div className="dropdown-menu"> <a href="cars.html">
                        All Cars
                    </a> <a href="brands.html">
                        Brands
                    </a> <a href="compare.html">
                        Compare Cars
                    </a> </div> </div> {/*  MORE DROPDOWN (hidden on mobile navbar row, moves into hamburger menu)  */} <div className="dropdown mobile-hide"> <a href="#" className="dropdown-title">
                    More <span>▾</span> </a> <div className="dropdown-menu"> <a href="wishlist.html">
                        Wishlist
                    </a> <a href="reviews.html">
                        Reviews
                    </a> <a href="about.html">
                        About Us
                    </a> <a href="contact.html">
                        Contact Us
                    </a> </div> </div> {/*  LOGIN (hidden on mobile navbar row, moves into hamburger menu)  */} <a href="login.html" className="mobile-hide">
                Login
            </a> </div> {/*  TEST DRIVE BUTTON  */} <a href="test-drive.html" className="btn btn-primary desktop-only">

            Book a Test Drive

        </a> </div> {/*  hamburger menu button, only shows on mobile (pure CSS, no JS)  */} <input type="checkbox" id="menuCheckbox" className="menu-checkbox" /> <label htmlFor="menuCheckbox" className="hamburger"> <div></div> <div></div> <div></div> </label> {/*  mobile dropdown menu — only the "More" items + Login live here,
       since Home and Explore Cars stay visible on the navbar itself  */} <div className="mobile-menu"> <a href="wishlist.html">Wishlist</a> <a href="reviews.html">Reviews</a> <a href="about.html">About Us</a> <a href="contact.html">Contact Us</a> <a href="login.html">Login / Sign Up</a> </div> </div>
 
{/*  ================= CAR DETAILS =================  */}
 
<div className="car-details-container"> <div className="car-details-main"> {/*  LEFT SIDE IMAGES  */} <div> <div className="main-car-image"> <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80" alt="BMW M4 Competition" /> </div> <div className="car-gallery"> <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80" alt="BMW Front View" /> <img src="https://images.unsplash.com/photo-1607853554439-0069ec0f29b6?auto=format&fit=crop&w=600&q=80" alt="BMW Side View" /> <img src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=600&q=80" alt="BMW Car" /> <img src="https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=600&q=80" alt="BMW Rear View" /> </div> </div> {/*  RIGHT SIDE DETAILS  */} <div> <p className="car-brand">
                    BMW
                </p> <h1 className="car-name">
                    BMW M4 Competition
                </h1> <p className="car-price">
                    ₹1.53 Crore
                </p> <p className="car-description">

                    The BMW M4 Competition is a high-performance luxury
                    sports coupe designed for drivers who want powerful
                    performance, premium comfort and an exciting driving
                    experience.

                </p> {/*  QUICK SPECS  */} <div className="quick-specs"> <div className="quick-spec-box"> <p>Engine</p> <h4>3.0L Twin-Turbo</h4> </div> <div className="quick-spec-box"> <p>Power</p> <h4>510 HP</h4> </div> <div className="quick-spec-box"> <p>Fuel Type</p> <h4>Petrol</h4> </div> <div className="quick-spec-box"> <p>Transmission</p> <h4>Automatic</h4> </div> <div className="quick-spec-box"> <p>Top Speed</p> <h4>250 km/h</h4> </div> <div className="quick-spec-box"> <p>Seating</p> <h4>4 Seats</h4> </div> </div> {/*  BUTTONS  */} <div className="details-buttons"> <a href="test-drive.html" className="test-drive-btn">
                        Book a Test Drive
                    </a> <a href="wishlist.html" className="wishlist-btn">
                        ♡ Wishlist
                    </a> </div> </div> </div> </div>
 
{/*  ================= FULL SPECIFICATIONS =================  */}
 
<section className="details-section"> <h2>Full Specifications</h2> <div className="section-line"></div> <div className="specifications-grid"> <div className="spec-card"> <h4>ENGINE</h4> <p>3.0L Twin-Turbo Petrol</p> </div> <div className="spec-card"> <h4>HORSEPOWER</h4> <p>510 HP</p> </div> <div className="spec-card"> <h4>MILEAGE</h4> <p>9.7 km/l</p> </div> <div className="spec-card"> <h4>FUEL TYPE</h4> <p>Petrol</p> </div> <div className="spec-card"> <h4>TRANSMISSION</h4> <p>8-Speed Automatic</p> </div> <div className="spec-card"> <h4>TOP SPEED</h4> <p>250 km/h</p> </div> <div className="spec-card"> <h4>SEATING CAPACITY</h4> <p>4 People</p> </div> <div className="spec-card"> <h4>SAFETY RATING</h4> <p>5 Star Safety</p> </div> <div className="spec-card"> <h4>WHEEL TYPE</h4> <p>19-inch Alloy Wheels</p> </div> <div className="spec-card"> <h4>DRIVE TYPE</h4> <p>Rear Wheel Drive</p> </div> <div className="spec-card"> <h4>TORQUE</h4> <p>650 Nm</p> </div> <div className="spec-card"> <h4>BODY TYPE</h4> <p>Sports Coupe</p> </div> </div> </section>
 
{/*  ================= COLOR OPTIONS =================  */}
 
<section className="details-section"> <h2>Available Colors</h2> <div className="section-line"></div> <div className="color-options"> <div className="color-box"> <div className="color-circle black"></div> <p>Black</p> </div> <div className="color-box"> <div className="color-circle white"></div> <p>White</p> </div> <div className="color-box"> <div className="color-circle blue"></div> <p>Blue</p> </div> <div className="color-box"> <div className="color-circle grey"></div> <p>Grey</p> </div> <div className="color-box"> <div className="color-circle red"></div> <p>Red</p> </div> </div> </section>
 
{/*  ================= FEATURES =================  */}
 
<section className="details-section"> <h2>Key Features</h2> <div className="section-line"></div> <div className="features-grid"> <div className="feature-box"> <h4>🏎️ High Performance Engine</h4> <p>
                    Powerful twin-turbo engine designed for exceptional
                    acceleration and performance.
                </p> </div> <div className="feature-box"> <h4>🛡️ Advanced Safety</h4> <p>
                    Multiple airbags, stability control and advanced
                    driver assistance features.
                </p> </div> <div className="feature-box"> <h4>📱 Digital Display</h4> <p>
                    Premium digital instrument cluster and modern
                    infotainment system.
                </p> </div> <div className="feature-box"> <h4>🪑 Premium Interior</h4> <p>
                    Luxury sports seats with premium materials and
                    comfortable interior design.
                </p> </div> <div className="feature-box"> <h4>🎵 Premium Audio</h4> <p>
                    High-quality audio system for an immersive
                    entertainment experience.
                </p> </div> <div className="feature-box"> <h4>⚡ Driving Modes</h4> <p>
                    Multiple driving modes for comfort, sport and
                    high-performance driving.
                </p> </div> </div> </section>
 
{/*  ================= PROS AND CONS =================  */}
 
<section className="details-section"> <h2>Pros & Cons</h2> <div className="section-line"></div> <div className="pros-cons-container"> <div className="pros-box"> <h3>✓ Pros</h3> <ul> <li>Powerful and exciting performance</li> <li>Premium luxury interior</li> <li>Advanced technology features</li> <li>Excellent handling and driving experience</li> <li>Stylish sports car design</li> </ul> </div> <div className="cons-box"> <h3>✕ Cons</h3> <ul> <li>High purchase and maintenance cost</li> <li>Lower fuel efficiency</li> <li>Limited rear-seat space</li> <li>Not ideal for rough roads</li> <li>Expensive spare parts</li> </ul> </div> </div> </section>
 
{/*  ================= 360 VIEW =================  */}
 
<section className="details-section"> <h2>360° Car View</h2> <div className="section-line"></div> <div className="view-360"> <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80" alt="BMW M4 360 View" /> <p>
                Explore the BMW M4 Competition from different angles.
            </p> <a href="#" className="rotate-button">
                ↻ Rotate Car
            </a> </div> </section>
 
{/*  ================= RATINGS =================  */}
 
<section className="details-section"> <h2>Ratings & Reviews</h2> <div className="section-line"></div> <div className="rating-summary"> <div className="overall-rating"> <h1>4.8</h1> <div className="stars">
                    ★★★★★
                </div> <p>
                    Overall Rating
                </p> </div> <div className="rating-text"> <h3>Excellent Performance & Luxury</h3> <p>
                    Based on user reviews, the BMW M4 Competition is
                    highly appreciated for its powerful engine, sporty
                    design and premium driving experience.
                </p> </div> </div> {/*  REVIEW 1  */} <div className="review-card"> <div className="review-header"> <div> <p className="review-name">
                        Rahul Sharma
                    </p> <div className="stars">
                        ★★★★★
                    </div> </div> <p>
                    2 days ago
                </p> </div> <p>
                Amazing performance and beautiful design. The driving
                experience is absolutely incredible.
            </p> </div> {/*  REVIEW 2  */} <div className="review-card"> <div className="review-header"> <div> <p className="review-name">
                        Arjun Mehta
                    </p> <div className="stars">
                        ★★★★☆
                    </div> </div> <p>
                    1 week ago
                </p> </div> <p>
                Very powerful and comfortable car. The interior feels
                premium and the handling is excellent.
            </p> </div> </section>
 
{/*  ================= FOOTER =================  */}
 
<div className="footer" id="contact"> 
    <div className="container footer-grid"> 
        <div className="footer-col footer-brand"> 
            <div className="logo">VELO<span>CIA</span></div> 
            <p>The showroom, reimagined online. Compare, shortlist and get ready to drive.</p> 
            <div className="newsletter"> 
                <input type="email" placeholder="Your email address" /> 
                <button type="submit" className="btn btn-outline">Subscribe</button> 
            </div> 
        </div> 
        <div className="footer-col"> 
            <h4>Explore</h4> 
            <a href="#launches">New Launches</a> 
            <a href="#featured">Featured Cars</a> 
            <a href="#brands">Popular Brands</a> 
            <a href="#poll">Poll</a> 
        </div> 
        <div className="footer-col"> 
            <h4>Company</h4> 
            <a href="#">About Us</a> 
            <a href="#">Careers</a> 
            <a href="#">Press</a> 
            <a href="#">Dealer Login</a> 
        </div> 
        <div className="footer-col"> 
            <h4>Get in Touch</h4> 
            <a href="tel:+911234567890">+91 12345 67890</a> 
            <a href="mailto:hello@velocia.example">hello@velocia.example</a> 
            <div className="social-row">
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">IG</a>
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">YT</a>
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">FB</a>
                <a href="https://x.com/" target="_blank" rel="noopener noreferrer">X</a>
            </div> 
        </div> 
    </div> 
    <div className="container footer-bottom"> 
        <p>© 2026 VELOCIA. Built as a student project.</p> 
        <p>Privacy · Terms · Sitemap</p> 
    </div> 
</div>

 
  </>);
}
