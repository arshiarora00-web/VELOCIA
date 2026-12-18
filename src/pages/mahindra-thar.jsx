import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function MahindraTharPage() {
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
 
<div className="car-details-container"> <div className="car-details-main"> {/*  LEFT SIDE IMAGES  */} <div> <div className="main-car-image"> <img src="https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=1200&q=80" alt="Mahindra Thar" /> </div> <div className="car-gallery"> <img src="https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=600&q=80" alt="Mahindra Thar" /> <img src="https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" alt="Mahindra Thar Front" /> <img src="https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=700&q=80" alt="SUV" /> <img src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=700&q=80" alt="Mahindra Thar" /> </div> </div> {/*  RIGHT SIDE DETAILS  */} <div> <p className="car-brand">MAHINDRA</p> <h1 className="car-name">Mahindra Thar</h1> <p className="car-price">₹11.50 Lakh onwards</p> <p className="car-description">

                    The Mahindra Thar is a popular off-road SUV designed for
                    adventure lovers. It combines rugged styling, powerful
                    performance and strong off-road capabilities.

                </p> {/*  QUICK SPECS  */} <div className="quick-specs"> <div className="quick-spec-box"> <p>Engine</p> <h4>2.2L Diesel</h4> </div> <div className="quick-spec-box"> <p>Power</p> <h4>130 HP</h4> </div> <div className="quick-spec-box"> <p>Fuel Type</p> <h4>Petrol / Diesel</h4> </div> <div className="quick-spec-box"> <p>Transmission</p> <h4>Manual / Automatic</h4> </div> <div className="quick-spec-box"> <p>Top Speed</p> <h4>155 km/h</h4> </div> <div className="quick-spec-box"> <p>Seating</p> <h4>4 Seats</h4> </div> </div> <div className="details-buttons"> <a href="test-drive.html" className="test-drive-btn">
                        Book a Test Drive
                    </a> <a href="wishlist.html" className="wishlist-btn">
                        ♡ Wishlist
                    </a> </div> </div> </div> </div>
 
{/*  FULL SPECIFICATIONS  */}
 
<section className="details-section"> <h2>Full Specifications</h2> <div className="section-line"></div> <div className="specifications-grid"> <div className="spec-card"> <h4>ENGINE</h4> <p>2.0L Petrol / 2.2L Diesel</p> </div> <div className="spec-card"> <h4>POWER</h4> <p>Up to 150 HP</p> </div> <div className="spec-card"> <h4>MILEAGE</h4> <p>Approximately 10–15 km/l</p> </div> <div className="spec-card"> <h4>FUEL TYPE</h4> <p>Petrol / Diesel</p> </div> <div className="spec-card"> <h4>TRANSMISSION</h4> <p>Manual / Automatic</p> </div> <div className="spec-card"> <h4>TOP SPEED</h4> <p>155 km/h</p> </div> <div className="spec-card"> <h4>SEATING CAPACITY</h4> <p>4 People</p> </div> <div className="spec-card"> <h4>DRIVE TYPE</h4> <p>4x4</p> </div> <div className="spec-card"> <h4>WHEEL TYPE</h4> <p>Alloy Wheels</p> </div> <div className="spec-card"> <h4>GROUND CLEARANCE</h4> <p>226 mm</p> </div> <div className="spec-card"> <h4>BODY TYPE</h4> <p>Off-Road SUV</p> </div> <div className="spec-card"> <h4>SAFETY</h4> <p>Dual Airbags & Safety Features</p> </div> </div> </section>
 
{/*  COLOR OPTIONS  */}
 
<section className="details-section"> <h2>Available Colors</h2> <div className="section-line"></div> <div className="color-options"> <div className="color-box"> <div className="color-circle black"></div> <p>Black</p> </div> <div className="color-box"> <div className="color-circle white"></div> <p>White</p> </div> <div className="color-box"> <div className="color-circle red"></div> <p>Red</p> </div> <div className="color-box"> <div className="color-circle grey"></div> <p>Grey</p> </div> </div> </section>
 
{/*  FEATURES  */}
 
<section className="details-section"> <h2>Key Features</h2> <div className="section-line"></div> <div className="features-grid"> <div className="feature-box"> <h4>🏔️ 4x4 Capability</h4> <p>Designed to handle challenging roads and off-road terrain.</p> </div> <div className="feature-box"> <h4>💪 Powerful Engine</h4> <p>Strong petrol and diesel engine options for better performance.</p> </div> <div className="feature-box"> <h4>🛞 Off-Road Tyres</h4> <p>Rugged wheels designed for adventurous driving.</p> </div> <div className="feature-box"> <h4>📱 Touchscreen System</h4> <p>Modern infotainment system for entertainment and connectivity.</p> </div> <div className="feature-box"> <h4>🛡️ Safety Features</h4> <p>Safety systems designed to provide a secure driving experience.</p> </div> <div className="feature-box"> <h4>🌄 Convertible Experience</h4> <p>Unique roof options provide an exciting open-air experience.</p> </div> </div> </section>
 
{/*  PROS AND CONS  */}
 
<section className="details-section"> <h2>Pros & Cons</h2> <div className="section-line"></div> <div className="pros-cons-container"> <div className="pros-box"> <h3>✓ Pros</h3> <ul> <li>Excellent off-road capability</li> <li>Bold and rugged design</li> <li>Powerful engine options</li> <li>Strong road presence</li> <li>Good for adventure trips</li> </ul> </div> <div className="cons-box"> <h3>✕ Cons</h3> <ul> <li>Limited rear-seat comfort</li> <li>Not the most fuel-efficient SUV</li> <li>Ride can feel firm on city roads</li> <li>Limited luggage space</li> <li>Premium variants can be expensive</li> </ul> </div> </div> </section>
 
{/*  INTERACTIVE 360 VIEW  */}
 
<section className="details-section"> <h2>360° Car View</h2> <div className="section-line"></div> <div className="view-360"> <div className="viewer-360"> <img src="https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=1200&q=80" alt="Mahindra Thar" draggable="false" /> </div> <p className="car360Hint">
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
 
<section className="details-section"> <h2>Ratings & Reviews</h2> <div className="section-line"></div> <div className="rating-summary"> <div className="overall-rating"> <h1>4.6</h1> <div className="stars">
                    ★★★★★
                </div> <p>Overall Rating</p> </div> <div className="rating-text"> <h3>Perfect SUV for Adventure Lovers</h3> <p>
                    Users appreciate the Mahindra Thar for its bold design,
                    powerful performance and excellent off-road capabilities.
                </p> </div> </div> {/*  REVIEW 1  */} <div className="review-card"> <div className="review-header"> <div> <p className="review-name">
                        Aman Singh
                    </p> <div className="stars">
                        ★★★★★
                    </div> </div> <p>3 days ago</p> </div> <p>
                Amazing SUV for road trips and adventure. The road presence
                and off-road capability are excellent.
            </p> </div> {/*  REVIEW 2  */} <div className="review-card"> <div className="review-header"> <div> <p className="review-name">
                        Rohit Verma
                    </p> <div className="stars">
                        ★★★★☆
                    </div> </div> <p>1 week ago</p> </div> <p>
                A very stylish and capable SUV. It feels powerful and is
                perfect for people who love adventurous driving.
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
