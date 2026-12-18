import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function HyundaiCretaPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "car-360.js"}, {"src": "recent.js"}]).catch(error => console.error('Page scripts failed:', error));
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
 
<div className="car-details-container"> <div className="car-details-main"> {/*  CAR IMAGES  */} <div> <div className="main-car-image"> <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80" alt="Hyundai Creta" /> </div> <div className="car-gallery"> <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80" alt="Hyundai Creta" /> <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80" alt="Car Side View" /> <img src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=600&q=80" alt="Car" /> <img src="https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=600&q=80" alt="Car Front View" /> </div> </div> {/*  CAR INFO  */} <div> <p className="car-brand">HYUNDAI</p> <h1 className="car-name">Hyundai Creta</h1> <p className="car-price">₹11.11 Lakh onwards</p> <p className="car-description">

                    The Hyundai Creta is a stylish and feature-rich compact SUV.
                    It offers modern technology, comfortable interiors, strong
                    performance and multiple engine options.

                </p> <div className="quick-specs"> <div className="quick-spec-box"> <p>Engine</p> <h4>1.5L Petrol</h4> </div> <div className="quick-spec-box"> <p>Power</p> <h4>160 PS</h4> </div> <div className="quick-spec-box"> <p>Fuel Type</p> <h4>Petrol / Diesel</h4> </div> <div className="quick-spec-box"> <p>Transmission</p> <h4>Manual / Automatic</h4> </div> <div className="quick-spec-box"> <p>Top Speed</p> <h4>190 km/h</h4> </div> <div className="quick-spec-box"> <p>Seating</p> <h4>5 Seats</h4> </div> </div> <div className="details-buttons"> <a href="test-drive.html" className="test-drive-btn">
                        Book a Test Drive
                    </a> <a href="wishlist.html" className="wishlist-btn">
                        ♡ Wishlist
                    </a> </div> </div> </div> </div>
 
{/*  FULL SPECIFICATIONS  */}
 
<section className="details-section"> <h2>Full Specifications</h2> <div className="section-line"></div> <div className="specifications-grid"> <div className="spec-card"> <h4>ENGINE</h4> <p>1.5L Petrol / Diesel</p> </div> <div className="spec-card"> <h4>POWER</h4> <p>Up to 160 PS</p> </div> <div className="spec-card"> <h4>MILEAGE</h4> <p>17–21 km/l</p> </div> <div className="spec-card"> <h4>FUEL TYPE</h4> <p>Petrol / Diesel</p> </div> <div className="spec-card"> <h4>TRANSMISSION</h4> <p>Manual / Automatic</p> </div> <div className="spec-card"> <h4>TOP SPEED</h4> <p>190 km/h</p> </div> <div className="spec-card"> <h4>SEATING CAPACITY</h4> <p>5 People</p> </div> <div className="spec-card"> <h4>BODY TYPE</h4> <p>Compact SUV</p> </div> <div className="spec-card"> <h4>WHEEL TYPE</h4> <p>Diamond Cut Alloy Wheels</p> </div> <div className="spec-card"> <h4>DRIVE TYPE</h4> <p>Front Wheel Drive</p> </div> <div className="spec-card"> <h4>BOOT SPACE</h4> <p>433 Litres</p> </div> <div className="spec-card"> <h4>SAFETY</h4> <p>6 Airbags</p> </div> </div> </section>
 
{/*  COLORS  */}
 
<section className="details-section"> <h2>Available Colors</h2> <div className="section-line"></div> <div className="color-options"> <div className="color-box"> <div className="color-circle black"></div> <p>Black</p> </div> <div className="color-box"> <div className="color-circle white"></div> <p>White</p> </div> <div className="color-box"> <div className="color-circle red"></div> <p>Red</p> </div> <div className="color-box"> <div className="color-circle grey"></div> <p>Grey</p> </div> <div className="color-box"> <div className="color-circle blue"></div> <p>Blue</p> </div> </div> </section>
 
{/*  FEATURES  */}
 
<section className="details-section"> <h2>Key Features</h2> <div className="section-line"></div> <div className="features-grid"> <div className="feature-box"> <h4>📱 Large Touchscreen</h4> <p>Modern infotainment system with smartphone connectivity.</p> </div> <div className="feature-box"> <h4>🌞 Panoramic Sunroof</h4> <p>A premium panoramic sunroof for an open and spacious feel.</p> </div> <div className="feature-box"> <h4>🛡️ Advanced Safety</h4> <p>Multiple airbags and modern safety features.</p> </div> <div className="feature-box"> <h4>🪑 Comfortable Interior</h4> <p>Spacious seating and premium interior design.</p> </div> <div className="feature-box"> <h4>📷 360° Camera</h4> <p>Camera system that helps during parking and manoeuvring.</p> </div> <div className="feature-box"> <h4>⚡ Powerful Performance</h4> <p>Multiple engine options for city and highway driving.</p> </div> </div> </section>
 
{/*  PROS AND CONS  */}
 
<section className="details-section"> <h2>Pros & Cons</h2> <div className="section-line"></div> <div className="pros-cons-container"> <div className="pros-box"> <h3>✓ Pros</h3> <ul> <li>Stylish and modern design</li> <li>Feature-rich interior</li> <li>Comfortable for long drives</li> <li>Multiple engine options</li> <li>Spacious cabin</li> </ul> </div> <div className="cons-box"> <h3>✕ Cons</h3> <ul> <li>Higher variants can be expensive</li> <li>Some features are variant-specific</li> <li>Performance differs between engines</li> <li>Waiting period may vary</li> <li>Maintenance costs can increase over time</li> </ul> </div> </div> </section>
 
{/*  INTERACTIVE 360-STYLE VIEW  */}
 
<section className="details-section"> <h2>360° Car View</h2> <div className="section-line"></div> <div className="view-360"> <div className="viewer-360" id="car360Viewer"> <img id="car360Image" src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80" alt="Hyundai Creta interactive view" draggable="false" /> </div> <p id="car360Hint">Drag left or right to move the view. Use the buttons to zoom.</p> <div className="viewer-controls"> <button type="button" id="car360ZoomIn">+ Zoom In</button> <button type="button" id="car360ZoomOut">− Zoom Out</button> <button type="button" id="car360Reset">Reset View</button> </div> </div> </section>
 
{/*  RATINGS  */}
 
<section className="details-section"> <h2>Ratings & Reviews</h2> <div className="section-line"></div> <div className="rating-summary"> <div className="overall-rating"> <h1>4.7</h1> <div className="stars">
                    ★★★★★
                </div> <p>Overall Rating</p> </div> <div className="rating-text"> <h3>Modern, Comfortable and Feature Rich</h3> <p>
                    The Hyundai Creta is appreciated for its modern design,
                    comfortable interior and excellent range of features.
                </p> </div> </div> {/*  REVIEW 1  */} <div className="review-card"> <div className="review-header"> <div> <p className="review-name">Priya Sharma</p> <div className="stars">
                        ★★★★★
                    </div> </div> <p>2 days ago</p> </div> <p>
                The car is very comfortable and has excellent features.
                Perfect for city driving as well as long road trips.
            </p> </div> {/*  REVIEW 2  */} <div className="review-card"> <div className="review-header"> <div> <p className="review-name">Karan Mehta</p> <div className="stars">
                        ★★★★☆
                    </div> </div> <p>1 week ago</p> </div> <p>
                Stylish design and a very premium interior. The driving
                experience is smooth and comfortable.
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
