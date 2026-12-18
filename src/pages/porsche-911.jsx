import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function Porsche911Page() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "recent.js"}, {"src": "car-360.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  NAVBAR  */}
 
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

        </a> </div> {/*  hamburger menu button, only shows on mobile (pure CSS, no JS)  */} <input type="checkbox" id="menuCheckbox" className="menu-checkbox" /> <label htmlFor="menuCheckbox" className="hamburger"> <div></div> <div></div> <div></div> </label> {/*  mobile dropdown menu  */} <div className="mobile-menu"> <a href="index.html">Home</a> <a href="cars.html">All Cars</a> <a href="brands.html">Brands</a> <a href="compare.html">Compare Cars</a> <a href="wishlist.html">Wishlist</a> <a href="reviews.html">Reviews</a> <a href="about.html">About Us</a> <a href="contact.html">Contact Us</a> <a href="login.html">Login / Sign Up</a> </div> </div>
 
{/*  CAR DETAILS  */}
 
<div className="car-details-container"> <div className="car-details-main"> {/*  IMAGES  */} <div> <div className="main-car-image"> <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80" alt="Porsche 911" /> </div> <div className="car-gallery"> <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80" alt="Porsche 911" /> <img src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=600&q=80" alt="Porsche Sports Car" /> <img src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=600&q=80" alt="Porsche Car" /> <img src="https://images.unsplash.com/photo-1544829099-d4b47a87b0a6?auto=format&fit=crop&w=600&q=80" alt="Porsche Rear View" /> </div> </div> {/*  INFORMATION  */} <div> <p className="car-brand">PORSCHE</p> <h1 className="car-name">Porsche 911 Carrera</h1> <p className="car-price">₹1.99 Crore onwards</p> <p className="car-description">
                    The Porsche 911 Carrera is an iconic sports car known for
                    its timeless design, precise handling and exciting
                    high-performance driving experience.
                </p> <div className="quick-specs"> <div className="quick-spec-box"> <p>Engine</p> <h4>3.0L Twin-Turbo</h4> </div> <div className="quick-spec-box"> <p>Power</p> <h4>385 HP</h4> </div> <div className="quick-spec-box"> <p>Fuel Type</p> <h4>Petrol</h4> </div> <div className="quick-spec-box"> <p>Transmission</p> <h4>Automatic</h4> </div> <div className="quick-spec-box"> <p>Top Speed</p> <h4>293 km/h</h4> </div> <div className="quick-spec-box"> <p>Seating</p> <h4>4 Seats</h4> </div> </div> <div className="details-buttons"> <a href="test-drive.html" className="test-drive-btn">
                        Book a Test Drive
                    </a> <a href="wishlist.html" className="wishlist-btn">
                        ♡ Wishlist
                    </a> </div> </div> </div> </div>
 
{/*  FULL SPECIFICATIONS  */}
 
<section className="details-section"> <h2>Full Specifications</h2> <div className="section-line"></div> <div className="specifications-grid"> <div className="spec-card"><h4>ENGINE</h4><p>3.0L Twin-Turbo Flat-6</p></div> <div className="spec-card"><h4>HORSEPOWER</h4><p>385 HP</p></div> <div className="spec-card"><h4>MILEAGE</h4><p>Approx. 9 km/l</p></div> <div className="spec-card"><h4>FUEL TYPE</h4><p>Petrol</p></div> <div className="spec-card"><h4>TRANSMISSION</h4><p>8-Speed Automatic</p></div> <div className="spec-card"><h4>TOP SPEED</h4><p>293 km/h</p></div> <div className="spec-card"><h4>SEATING CAPACITY</h4><p>4 People</p></div> <div className="spec-card"><h4>SAFETY</h4><p>Advanced Safety Systems</p></div> <div className="spec-card"><h4>WHEEL TYPE</h4><p>Alloy Wheels</p></div> <div className="spec-card"><h4>DRIVE TYPE</h4><p>Rear Wheel Drive</p></div> <div className="spec-card"><h4>TORQUE</h4><p>450 Nm</p></div> <div className="spec-card"><h4>BODY TYPE</h4><p>Sports Coupe</p></div> </div> </section>
 
{/*  COLORS  */}
 
<section className="details-section"> <h2>Available Colors</h2> <div className="section-line"></div> <div className="color-options"> <div className="color-box"><div className="color-circle black"></div><p>Black</p></div> <div className="color-box"><div className="color-circle white"></div><p>White</p></div> <div className="color-box"><div className="color-circle red"></div><p>Red</p></div> <div className="color-box"><div className="color-circle yellow"></div><p>Yellow</p></div> <div className="color-box"><div className="color-circle blue"></div><p>Blue</p></div> </div> </section>
 
{/*  FEATURES  */}
 
<section className="details-section"> <h2>Key Features</h2> <div className="section-line"></div> <div className="features-grid"> <div className="feature-box"> <h4>🏎️ Iconic Performance</h4> <p>Powerful sports car performance with excellent acceleration.</p> </div> <div className="feature-box"> <h4>🛡️ Advanced Safety</h4> <p>Modern safety and driver assistance technologies.</p> </div> <div className="feature-box"> <h4>📱 Digital Cockpit</h4> <p>Modern displays and advanced infotainment technology.</p> </div> <div className="feature-box"> <h4>🪑 Sports Interior</h4> <p>Premium sports seats designed for comfort and performance.</p> </div> <div className="feature-box"> <h4>🎵 Premium Audio</h4> <p>High-quality entertainment system for an enjoyable drive.</p> </div> <div className="feature-box"> <h4>⚡ Driving Modes</h4> <p>Multiple driving modes for different driving conditions.</p> </div> </div> </section>
 
{/*  PROS AND CONS  */}
 
<section className="details-section"> <h2>Pros & Cons</h2> <div className="section-line"></div> <div className="pros-cons-container"> <div className="pros-box"> <h3>✓ Pros</h3> <ul> <li>Iconic sports car design</li> <li>Excellent handling</li> <li>Powerful performance</li> <li>Premium interior</li> <li>Strong brand value</li> </ul> </div> <div className="cons-box"> <h3>✕ Cons</h3> <ul> <li>Very expensive</li> <li>High maintenance cost</li> <li>Limited rear-seat space</li> <li>Lower fuel efficiency</li> <li>Not suitable for rough roads</li> </ul> </div> </div> </section>
 
{/*  INTERACTIVE 360 VIEW  */}
 
<section className="details-section"> <h2>360° Car View</h2> <div className="section-line"></div> <div className="view-360"> <div className="viewer-360"> <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80" alt="Porsche 911 View" draggable="false" /> </div> <p className="car360Hint">
            Drag left or right to move the view.
            Use the buttons to zoom.
        </p> <div className="viewer-controls"> <button type="button" className="car360ZoomIn">
                + Zoom In
            </button> <button type="button" className="car360ZoomOut">
                − Zoom Out
            </button> <button type="button" className="car360Reset">
                Reset View
            </button> </div> </div> </section>
 
{/*  RATINGS  */}
 
<section className="details-section"> <h2>Ratings & Reviews</h2> <div className="section-line"></div> <div className="rating-summary"> <div className="overall-rating"> <h1>4.9</h1> <div className="stars">★★★★★</div> <p>Overall Rating</p> </div> <div className="rating-text"> <h3>Iconic Sports Car Experience</h3> <p>
                    The Porsche 911 is appreciated for its performance,
                    handling, premium design and unforgettable driving experience.
                </p> </div> </div> <div className="review-card"> <div className="review-header"> <div> <p className="review-name">Rohan Malhotra</p> <div className="stars">★★★★★</div> </div> <p>3 days ago</p> </div> <p>
                Incredible handling and performance. It truly feels like
                one of the best sports cars to drive.
            </p> </div> <div className="review-card"> <div className="review-header"> <div> <p className="review-name">Karan Singh</p> <div className="stars">★★★★★</div> </div> <p>1 week ago</p> </div> <p>
                Beautiful design, amazing performance and a very premium
                driving experience.
            </p> </div> </section>
 
{/*  FOOTER  */}
 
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
