import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function AboutPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([]).catch(error => console.error('Page scripts failed:', error));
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
 
{/*  ================= HERO =================  */}
 
<section className="about-hero"> <div className="about-hero-content"> <h1>
                About <span>VELOCIA</span> </h1> <p>
                Your destination for discovering, comparing and exploring
                premium cars. We help you take one step closer to finding
                the perfect drive.
            </p> </div> </section>
 
{/*  ================= OUR STORY =================  */}
 
<section className="about-section"> <div className="story-container"> <div className="story-image"> <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80" alt="Luxury Sports Car" /> </div> <div className="story-content"> <h2>
                    Our <span>Story</span> </h2> <p>
                    VELOCIA was created with a simple idea — make the
                    process of discovering your dream car easier, smarter
                    and more exciting.
                </p> <p>
                    From powerful sports cars to luxurious sedans and
                    practical SUVs, we bring different vehicles together
                    on one platform where enthusiasts can explore,
                    compare and discover their favourites.
                </p> <p>
                    Our goal is to create a modern and engaging car
                    discovery experience for everyone.
                </p> </div> </div> </section>
 
{/*  ================= MISSION & VISION =================  */}
 
<section className="about-section"> <div className="about-section-title"> <h2>Our Purpose</h2> <div className="gold-line"></div> </div> <div className="mission-grid"> <div className="mission-card"> <h3>Our Mission</h3> <p>
                    To provide car enthusiasts with an easy and visually
                    engaging platform where they can discover vehicles,
                    compare important specifications and explore their
                    favourite cars.

                </p> </div> <div className="mission-card"> <h3>Our Vision</h3> <p>
                    To become a trusted destination for people looking
                    to explore the world of automobiles and discover
                    the vehicle that perfectly matches their lifestyle.
                </p> </div> </div> </section>
 
{/*  ================= WHY CHOOSE US =================  */}
 
<section className="about-section"> <div className="about-section-title"> <h2>Why Choose VELOCIA?</h2> <div className="gold-line"></div> <p>
                Everything you need to explore and discover your
                next dream car.
            </p> </div> <div className="why-grid"> <div className="why-card"> <div className="why-icon">🚗</div> <h3>Explore Cars</h3> <p>
                    Discover premium cars with detailed information,
                    specifications and features.
                </p> </div> <div className="why-card"> <div className="why-icon">⚖️</div> <h3>Compare Easily</h3> <p>
                    Compare different cars and understand which vehicle
                    suits your preferences.
                </p> </div> <div className="why-card"> <div className="why-icon">⭐</div> <h3>Real Reviews</h3> <p>
                    Explore ratings and reviews to get better insights
                    about different vehicles.
                </p> </div> <div className="why-card"> <div className="why-icon">❤️</div> <h3>Save Favourites</h3> <p>
                    Keep track of your favourite cars using your
                    personal wishlist.
                </p> </div> <div className="why-card"> <div className="why-icon">📋</div> <h3>Detailed Information</h3> <p>
                    Access important specifications, features and
                    performance details in one place.
                </p> </div> <div className="why-card"> <div className="why-icon">🏁</div> <h3>Test Drive</h3> <p>
                    Take the next step towards your dream car by
                    requesting a test drive.
                </p> </div> </div> </section>
 
{/*  ================= STATS =================  */}
 
<section className="stats-section"> <div className="stats-container"> <div className="stat-box"> <h2>6+</h2> <p>Premium Cars</p> </div> <div className="stat-box"> <h2>6</h2> <p>Top Brands</p> </div> <div className="stat-box"> <h2>100+</h2> <p>Happy Users</p> </div> <div className="stat-box"> <h2>50+</h2> <p>Car Reviews</p> </div> </div> </section>
 
{/*  ================= CALL TO ACTION =================  */}
 
<section className="about-cta"> <h2>
            Ready To Find Your Dream Car?
        </h2> <p>
            Start exploring our collection of premium cars today.
        </p> <a href="cars.html" className="about-btn">
            Explore Cars
        </a> </section>
 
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
