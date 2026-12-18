import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function MercedesCClassPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "recent.js"}, {"src": "car-360.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  ================= NAVBAR =================  */}
 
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
 
{/*  ================= CAR DETAILS =================  */}
 
<div className="car-details-container"> <div className="car-details-main"> {/*  LEFT SIDE IMAGES  */} <div> <div className="main-car-image"> <img src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80" alt="Mercedes-Benz C-Class" /> </div> <div className="car-gallery"> <img src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80" alt="Mercedes-Benz C-Class" /> <img src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80" alt="Mercedes-Benz Front View" /> <img src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80" alt="Mercedes-Benz Luxury Car" /> <img src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=600&q=80" alt="Mercedes-Benz Car" /> </div> </div> {/*  RIGHT SIDE DETAILS  */} <div> <p className="car-brand">
                    MERCEDES-BENZ
                </p> <h1 className="car-name">
                    Mercedes-Benz C-Class
                </h1> <p className="car-price">
                    ₹61.20 Lakh onwards
                </p> <p className="car-description">

                    The Mercedes-Benz C-Class is a premium luxury sedan
                    that combines elegant design, advanced technology,
                    refined performance and a comfortable driving
                    experience.

                </p> {/*  QUICK SPECS  */} <div className="quick-specs"> <div className="quick-spec-box"> <p>Engine</p> <h4>1.5L Turbo Petrol</h4> </div> <div className="quick-spec-box"> <p>Power</p> <h4>204 HP</h4> </div> <div className="quick-spec-box"> <p>Fuel Type</p> <h4>Petrol Hybrid</h4> </div> <div className="quick-spec-box"> <p>Transmission</p> <h4>9-Speed Automatic</h4> </div> <div className="quick-spec-box"> <p>Top Speed</p> <h4>246 km/h</h4> </div> <div className="quick-spec-box"> <p>Seating</p> <h4>5 Seats</h4> </div> </div> {/*  BUTTONS  */} <div className="details-buttons"> <a href="test-drive.html" className="test-drive-btn">
                        Book a Test Drive
                    </a> <a href="wishlist.html" className="wishlist-btn">
                        ♡ Wishlist
                    </a> </div> </div> </div> </div>
 
{/*  ================= FULL SPECIFICATIONS =================  */}
 
<section className="details-section"> <h2>Full Specifications</h2> <div className="section-line"></div> <div className="specifications-grid"> <div className="spec-card"> <h4>ENGINE</h4> <p>1.5L Turbo Petrol</p> </div> <div className="spec-card"> <h4>HORSEPOWER</h4> <p>204 HP</p> </div> <div className="spec-card"> <h4>MILEAGE</h4> <p>Approx. 14-16 km/l</p> </div> <div className="spec-card"> <h4>FUEL TYPE</h4> <p>Petrol Mild Hybrid</p> </div> <div className="spec-card"> <h4>TRANSMISSION</h4> <p>9-Speed Automatic</p> </div> <div className="spec-card"> <h4>TOP SPEED</h4> <p>246 km/h</p> </div> <div className="spec-card"> <h4>SEATING CAPACITY</h4> <p>5 People</p> </div> <div className="spec-card"> <h4>SAFETY</h4> <p>Advanced Safety Features</p> </div> <div className="spec-card"> <h4>WHEEL TYPE</h4> <p>Alloy Wheels</p> </div> <div className="spec-card"> <h4>DRIVE TYPE</h4> <p>Rear Wheel Drive</p> </div> <div className="spec-card"> <h4>TORQUE</h4> <p>300 Nm</p> </div> <div className="spec-card"> <h4>BODY TYPE</h4> <p>Luxury Sedan</p> </div> </div> </section>
 
{/*  ================= COLOR OPTIONS =================  */}
 
<section className="details-section"> <h2>Available Colors</h2> <div className="section-line"></div> <div className="color-options"> <div className="color-box"> <div className="color-circle black"></div> <p>Black</p> </div> <div className="color-box"> <div className="color-circle white"></div> <p>White</p> </div> <div className="color-box"> <div className="color-circle silver"></div> <p>Silver</p> </div> <div className="color-box"> <div className="color-circle grey"></div> <p>Grey</p> </div> <div className="color-box"> <div className="color-circle blue"></div> <p>Blue</p> </div> </div> </section>
 
{/*  ================= FEATURES =================  */}
 
<section className="details-section"> <h2>Key Features</h2> <div className="section-line"></div> <div className="features-grid"> <div className="feature-box"> <h4>🚘 Premium Luxury Design</h4> <p>
                    Elegant exterior styling combined with a premium
                    and modern luxury interior.
                </p> </div> <div className="feature-box"> <h4>🛡️ Advanced Safety</h4> <p>
                    Multiple airbags and modern safety and driver
                    assistance technologies.
                </p> </div> <div className="feature-box"> <h4>📱 MBUX Digital System</h4> <p>
                    Modern digital displays and infotainment features
                    provide a connected driving experience.
                </p> </div> <div className="feature-box"> <h4>🪑 Premium Interior</h4> <p>
                    Comfortable seats, premium materials and ambient
                    lighting create a luxury cabin.
                </p> </div> <div className="feature-box"> <h4>🎵 Premium Audio</h4> <p>
                    High-quality audio and entertainment features for
                    a comfortable journey.
                </p> </div> <div className="feature-box"> <h4>⚡ Driving Modes</h4> <p>
                    Different driving modes help provide a balance
                    between comfort and performance.
                </p> </div> </div> </section>
 
{/*  ================= PROS AND CONS =================  */}
 
<section className="details-section"> <h2>Pros & Cons</h2> <div className="section-line"></div> <div className="pros-cons-container"> <div className="pros-box"> <h3>✓ Pros</h3> <ul> <li>Premium and luxurious interior</li> <li>Elegant and sophisticated design</li> <li>Advanced technology features</li> <li>Comfortable driving experience</li> <li>Refined and powerful performance</li> </ul> </div> <div className="cons-box"> <h3>✕ Cons</h3> <ul> <li>High purchase and maintenance cost</li> <li>Premium spare parts can be expensive</li> <li>Some features depend on the variant</li> <li>Not ideal for rough off-road driving</li> <li>Rear-seat space may feel limited for some users</li> </ul> </div> </div> </section>
 
{/*  INTERACTIVE 360 VIEW  */}
 
<section className="details-section"> <h2>360° Car View</h2> <div className="section-line"></div> <div className="view-360"> <div className="viewer-360"> <img src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80" alt="Mercedes C Class" draggable="false" /> </div> <p className="car360Hint">
            Drag left or right to move the view.
            Use the buttons to zoom.
        </p> <div className="viewer-controls"> <button type="button" className="car360ZoomIn">
                + Zoom In
            </button> <button type="button" className="car360ZoomOut">
                − Zoom Out
            </button> <button type="button" className="car360Reset">
                Reset View
            </button> </div> </div> </section>
 
{/*  ================= RATINGS =================  */}
 
<section className="details-section"> <h2>Ratings & Reviews</h2> <div className="section-line"></div> <div className="rating-summary"> <div className="overall-rating"> <h1>4.7</h1> <div className="stars">
                    ★★★★★
                </div> <p>
                    Overall Rating
                </p> </div> <div className="rating-text"> <h3>Luxury, Comfort & Technology</h3> <p>
                    The Mercedes-Benz C-Class is appreciated for its
                    premium interior, elegant design, comfortable
                    driving experience and advanced technology.
                </p> </div> </div> {/*  REVIEW 1  */} <div className="review-card"> <div className="review-header"> <div> <p className="review-name">
                        Aman Verma
                    </p> <div className="stars">
                        ★★★★★
                    </div> </div> <p>
                    3 days ago
                </p> </div> <p>
                The interior feels extremely premium and the driving
                experience is very smooth and comfortable.
            </p> </div> {/*  REVIEW 2  */} <div className="review-card"> <div className="review-header"> <div> <p className="review-name">
                        Priya Kapoor
                    </p> <div className="stars">
                        ★★★★☆
                    </div> </div> <p>
                    1 week ago
                </p> </div> <p>
                Beautiful design and excellent technology. It is a
                perfect choice for someone looking for a luxury sedan.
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
