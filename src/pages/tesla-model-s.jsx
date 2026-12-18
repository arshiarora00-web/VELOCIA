import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function TeslaModelSPage() {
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
 
<div className="car-details-container"> <div className="car-details-main"> {/*  IMAGES  */} <div> <div className="main-car-image"> <img src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80" alt="Tesla Model S" /> </div> <div className="car-gallery"> <img src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=600&q=80" alt="Tesla" /> <img src="https://images.unsplash.com/photo-1617704548623-340376564e68?auto=format&fit=crop&w=600&q=80" alt="Tesla Front View" /> <img src="https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=600&q=80" alt="Tesla Side View" /> <img src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=600&q=80" alt="Tesla Rear View" /> </div> </div> {/*  INFORMATION  */} <div> <p className="car-brand">TESLA</p> <h1 className="car-name">Tesla Model S</h1> <p className="car-price">₹1.50 Crore onwards</p> <p className="car-description">
                    The Tesla Model S is a high-performance electric luxury
                    sedan known for its futuristic technology, impressive
                    acceleration and long electric driving range.
                </p> <div className="quick-specs"> <div className="quick-spec-box"> <p>Motor</p> <h4>Dual Motor AWD</h4> </div> <div className="quick-spec-box"> <p>Power</p> <h4>670 HP</h4> </div> <div className="quick-spec-box"> <p>Fuel Type</p> <h4>Electric</h4> </div> <div className="quick-spec-box"> <p>Transmission</p> <h4>Single Speed</h4> </div> <div className="quick-spec-box"> <p>Top Speed</p> <h4>250 km/h</h4> </div> <div className="quick-spec-box"> <p>Seating</p> <h4>5 Seats</h4> </div> </div> <div className="details-buttons"> <a href="test-drive.html" className="test-drive-btn">
                        Book a Test Drive
                    </a> <a href="wishlist.html" className="wishlist-btn">
                        ♡ Wishlist
                    </a> </div> </div> </div> </div>
 
{/*  FULL SPECIFICATIONS  */}
 
<section className="details-section"> <h2>Full Specifications</h2> <div className="section-line"></div> <div className="specifications-grid"> <div className="spec-card"> <h4>MOTOR</h4> <p>Dual Motor Electric</p> </div> <div className="spec-card"> <h4>POWER</h4> <p>670 HP</p> </div> <div className="spec-card"> <h4>RANGE</h4> <p>Up to 600+ km</p> </div> <div className="spec-card"> <h4>FUEL TYPE</h4> <p>Electric</p> </div> <div className="spec-card"> <h4>TRANSMISSION</h4> <p>Single Speed Automatic</p> </div> <div className="spec-card"> <h4>TOP SPEED</h4> <p>250 km/h</p> </div> <div className="spec-card"> <h4>SEATING CAPACITY</h4> <p>5 People</p> </div> <div className="spec-card"> <h4>SAFETY</h4> <p>Advanced Safety Technology</p> </div> <div className="spec-card"> <h4>WHEEL TYPE</h4> <p>Alloy Wheels</p> </div> <div className="spec-card"> <h4>DRIVE TYPE</h4> <p>All Wheel Drive</p> </div> <div className="spec-card"> <h4>ACCELERATION</h4> <p>0–100 km/h in 3.2 sec</p> </div> <div className="spec-card"> <h4>BODY TYPE</h4> <p>Luxury Sedan</p> </div> </div> </section>
 
{/*  COLORS  */}
 
<section className="details-section"> <h2>Available Colors</h2> <div className="section-line"></div> <div className="color-options"> <div className="color-box"> <div className="color-circle white"></div> <p>White</p> </div> <div className="color-box"> <div className="color-circle black"></div> <p>Black</p> </div> <div className="color-box"> <div className="color-circle blue"></div> <p>Blue</p> </div> <div className="color-box"> <div className="color-circle red"></div> <p>Red</p> </div> <div className="color-box"> <div className="color-circle grey"></div> <p>Grey</p> </div> </div> </section>
 
{/*  FEATURES  */}
 
<section className="details-section"> <h2>Key Features</h2> <div className="section-line"></div> <div className="features-grid"> <div className="feature-box"> <h4>⚡ Electric Performance</h4> <p>Instant electric torque provides powerful acceleration.</p> </div> <div className="feature-box"> <h4>🤖 Smart Technology</h4> <p>Advanced software and intelligent driving technology.</p> </div> <div className="feature-box"> <h4>📱 Large Touchscreen</h4> <p>Modern central display controls most vehicle functions.</p> </div> <div className="feature-box"> <h4>🔋 Long Range</h4> <p>Designed for long-distance electric driving.</p> </div> <div className="feature-box"> <h4>🛡️ Advanced Safety</h4> <p>Multiple advanced safety and driver assistance systems.</p> </div> <div className="feature-box"> <h4>🚀 Instant Acceleration</h4> <p>Powerful electric motors provide fast and smooth acceleration.</p> </div> </div> </section>
 
{/*  PROS AND CONS  */}
 
<section className="details-section"> <h2>Pros & Cons</h2> <div className="section-line"></div> <div className="pros-cons-container"> <div className="pros-box"> <h3>✓ Pros</h3> <ul> <li>Extremely quick acceleration</li> <li>Advanced technology</li> <li>Long electric range</li> <li>Spacious interior</li> <li>Low running cost compared with petrol cars</li> </ul> </div> <div className="cons-box"> <h3>✕ Cons</h3> <ul> <li>Expensive purchase price</li> <li>Charging infrastructure may vary</li> <li>Long charging time compared with refuelling</li> <li>Expensive repairs</li> <li>Technology-heavy interface may not suit everyone</li> </ul> </div> </div> </section>
 
{/*  INTERACTIVE 360 VIEW  */}
 
<section className="details-section"> <h2>360° Car View</h2> <div className="section-line"></div> <div className="view-360"> <div className="viewer-360"> <img src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80" alt="Tesla Model S" draggable="false" /> </div> <p className="car360Hint">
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
 
<section className="details-section"> <h2>Ratings & Reviews</h2> <div className="section-line"></div> <div className="rating-summary"> <div className="overall-rating"> <h1>4.7</h1> <div className="stars">
                    ★★★★★
                </div> <p>Overall Rating</p> </div> <div className="rating-text"> <h3>Futuristic and Powerful</h3> <p>
                    The Tesla Model S is appreciated for its electric
                    performance, modern technology and impressive acceleration.
                </p> </div> </div> <div className="review-card"> <div className="review-header"> <div> <p className="review-name">
                        Aryan Sharma
                    </p> <div className="stars">
                        ★★★★★
                    </div> </div> <p>3 days ago</p> </div> <p>
                The acceleration is unbelievable and the technology feels
                futuristic. A completely different driving experience.
            </p> </div> <div className="review-card"> <div className="review-header"> <div> <p className="review-name">
                        Riya Kapoor
                    </p> <div className="stars">
                        ★★★★☆
                    </div> </div> <p>1 week ago</p> </div> <p>
                Very comfortable and modern. The large touchscreen and
                electric performance make the car feel unique.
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
