import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function AudiRs7Page() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "recent.js"}, {"src": "car-360.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  NAVBAR  */}
 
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
 
<div className="car-details-container"> <div className="car-details-main"> {/*  IMAGES  */} <div> <div className="main-car-image"> <img src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80" alt="Audi RS7" /> </div> <div className="car-gallery"> <img src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=600&q=80" alt="Audi RS7" /> <img src="https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&w=600&q=80" alt="Audi Front View" /> <img src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=600&q=80" alt="Audi Side View" /> <img src="https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=600&q=80" alt="Audi Rear View" /> </div> </div> {/*  INFORMATION  */} <div> <p className="car-brand">AUDI</p> <h1 className="car-name">Audi RS7 Sportback</h1> <p className="car-price">₹2.24 Crore onwards</p> <p className="car-description">
                    The Audi RS7 Sportback combines extreme performance,
                    luxury and everyday practicality. Its powerful V8 engine
                    and sporty design make it one of Audi's most exciting
                    high-performance cars.
                </p> {/*  QUICK SPECS  */} <div className="quick-specs"> <div className="quick-spec-box"> <p>Engine</p> <h4>4.0L Twin-Turbo V8</h4> </div> <div className="quick-spec-box"> <p>Power</p> <h4>630 HP</h4> </div> <div className="quick-spec-box"> <p>Fuel Type</p> <h4>Petrol</h4> </div> <div className="quick-spec-box"> <p>Transmission</p> <h4>Automatic</h4> </div> <div className="quick-spec-box"> <p>Top Speed</p> <h4>305 km/h</h4> </div> <div className="quick-spec-box"> <p>Seating</p> <h4>5 Seats</h4> </div> </div> <div className="details-buttons"> <a href="test-drive.html" className="test-drive-btn">
                        Book a Test Drive
                    </a> <a href="wishlist.html" className="wishlist-btn">
                        ♡ Wishlist
                    </a> </div> </div> </div> </div>
 
{/*  FULL SPECIFICATIONS  */}
 
<section className="details-section"> <h2>Full Specifications</h2> <div className="section-line"></div> <div className="specifications-grid"> <div className="spec-card"> <h4>ENGINE</h4> <p>4.0L Twin-Turbo V8</p> </div> <div className="spec-card"> <h4>HORSEPOWER</h4> <p>630 HP</p> </div> <div className="spec-card"> <h4>MILEAGE</h4> <p>Approx. 8 km/l</p> </div> <div className="spec-card"> <h4>FUEL TYPE</h4> <p>Petrol</p> </div> <div className="spec-card"> <h4>TRANSMISSION</h4> <p>8-Speed Automatic</p> </div> <div className="spec-card"> <h4>TOP SPEED</h4> <p>305 km/h</p> </div> <div className="spec-card"> <h4>SEATING CAPACITY</h4> <p>5 People</p> </div> <div className="spec-card"> <h4>SAFETY</h4> <p>Advanced Safety Features</p> </div> <div className="spec-card"> <h4>WHEEL TYPE</h4> <p>21-inch Alloy Wheels</p> </div> <div className="spec-card"> <h4>DRIVE TYPE</h4> <p>All Wheel Drive</p> </div> <div className="spec-card"> <h4>TORQUE</h4> <p>850 Nm</p> </div> <div className="spec-card"> <h4>BODY TYPE</h4> <p>Sports Sedan</p> </div> </div> </section>
 
{/*  COLORS  */}
 
<section className="details-section"> <h2>Available Colors</h2> <div className="section-line"></div> <div className="color-options"> <div className="color-box"> <div className="color-circle black"></div> <p>Black</p> </div> <div className="color-box"> <div className="color-circle white"></div> <p>White</p> </div> <div className="color-box"> <div className="color-circle grey"></div> <p>Grey</p> </div> <div className="color-box"> <div className="color-circle blue"></div> <p>Blue</p> </div> <div className="color-box"> <div className="color-circle red"></div> <p>Red</p> </div> </div> </section>
 
{/*  FEATURES  */}
 
<section className="details-section"> <h2>Key Features</h2> <div className="section-line"></div> <div className="features-grid"> <div className="feature-box"> <h4>🏎️ Twin-Turbo V8 Engine</h4> <p>Extremely powerful V8 engine for thrilling performance.</p> </div> <div className="feature-box"> <h4>🛡️ Advanced Safety</h4> <p>Modern safety systems and driver assistance features.</p> </div> <div className="feature-box"> <h4>📱 Virtual Cockpit</h4> <p>Advanced digital instrument display with modern technology.</p> </div> <div className="feature-box"> <h4>🪑 Luxury Interior</h4> <p>Premium materials and comfortable sports seats.</p> </div> <div className="feature-box"> <h4>🎵 Premium Audio</h4> <p>High-quality entertainment system for an immersive experience.</p> </div> <div className="feature-box"> <h4>⚡ Driving Modes</h4> <p>Different driving modes for comfort and high performance.</p> </div> </div> </section>
 
{/*  PROS AND CONS  */}
 
<section className="details-section"> <h2>Pros & Cons</h2> <div className="section-line"></div> <div className="pros-cons-container"> <div className="pros-box"> <h3>✓ Pros</h3> <ul> <li>Extremely powerful engine</li> <li>Beautiful sporty design</li> <li>Premium luxury interior</li> <li>Advanced technology</li> <li>Excellent high-speed stability</li> </ul> </div> <div className="cons-box"> <h3>✕ Cons</h3> <ul> <li>Very expensive</li> <li>High fuel consumption</li> <li>Expensive maintenance</li> <li>Low ground clearance</li> <li>Expensive spare parts</li> </ul> </div> </div> </section>
 
{/*  INTERACTIVE 360 VIEW  */}
 
<section className="details-section"> <h2>360° Car View</h2> <div className="section-line"></div> <div className="view-360"> <div className="viewer-360"> <img src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80" alt="Audi-RS7" draggable="false" /> </div> <p className="car360Hint">
            Drag left or right to move the view.
            Use the buttons to zoom.
        </p> <div className="viewer-controls"> <button type="button" className="car360ZoomIn">
                + Zoom In
            </button> <button type="button" className="car360ZoomOut">
                − Zoom Out
            </button> <button type="button" className="car360Reset">
                Reset View
            </button> </div> </div> </section>
 
{/*  RATINGS AND REVIEWS  */}
 
<section className="details-section"> <h2>Ratings & Reviews</h2> <div className="section-line"></div> <div className="rating-summary"> <div className="overall-rating"> <h1>4.8</h1> <div className="stars">
                    ★★★★★
                </div> <p>Overall Rating</p> </div> <div className="rating-text"> <h3>Powerful and Luxurious</h3> <p>
                    The Audi RS7 is highly appreciated for its incredible
                    performance, aggressive design and premium interior.
                </p> </div> </div> {/*  REVIEW 1  */} <div className="review-card"> <div className="review-header"> <div> <p className="review-name">
                        Aman Kapoor
                    </p> <div className="stars">
                        ★★★★★
                    </div> </div> <p>4 days ago</p> </div> <p>
                Extremely powerful car with a beautiful design. The interior
                feels very premium and the performance is unbelievable.
            </p> </div> {/*  REVIEW 2  */} <div className="review-card"> <div className="review-header"> <div> <p className="review-name">
                        Arnav Gupta
                    </p> <div className="stars">
                        ★★★★☆
                    </div> </div> <p>1 week ago</p> </div> <p>
                Amazing combination of luxury and performance. The RS7 looks
                aggressive and drives beautifully.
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
