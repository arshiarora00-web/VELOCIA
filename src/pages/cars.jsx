import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function CarsPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "wishlist.js"}, {"src": "recent.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  ================= NAVBAR =================  */}
 
<div className="navbar"> 
    <div className="container navbar-inner"> {/*  LOGO  */} 
        <a href="index.html" className="logo">
            VELO<span>CIA</span> 
        </a> {/*  NAVIGATION  */} 
        <div className="nav-links"> {/*  HOME  */} 
            <a href="index.html">Home</a> {/*  EXPLORE CARS DROPDOWN  */} 
            <div className="dropdown"> 
                <a href="cars.html" className="dropdown-title">
                    Explore Cars <span>▾</span> 
                </a> 
                <div className="dropdown-menu"> 
                    <a href="cars.html">
                        All Cars
                    </a> 
                    <a href="brands.html">
                        Brands
                    </a> 
                    <a href="car-finder.html">
                        Car Finder Quiz
                    </a>
                    <a href="compare.html">
                        Compare Cars
                    </a>
                </div> 
            </div> {/*  MORE DROPDOWN (hidden on mobile navbar row, moves into hamburger menu)  */} 
            <div className="dropdown mobile-hide"> 
                <a href="#" className="dropdown-title">
                    More <span>▾</span> 
                </a> 
            <div className="dropdown-menu"> 
                <a href="wishlist.html">
                    Wishlist
                </a>
                <a href="reviews.html">
                    Reviews
                </a> 
                <a href="about.html">
                    About Us
                </a> 
                <a href="contact.html">
                    Contact Us
                </a> 
            </div> 
        </div> {/*  LOGIN (hidden on mobile navbar row, moves into hamburger menu)  */} 
        <a href="login.html" className="mobile-hide">
            Login
        </a> 
    </div> {/*  TEST DRIVE BUTTON  */} 
    <a href="test-drive.html" className="btn btn-primary desktop-only">
        Book a Test Drive
    </a> 
</div> {/*  hamburger menu button, only shows on mobile (pure CSS, no JS)  */} <input type="checkbox" id="menuCheckbox" className="menu-checkbox" /> <label htmlFor="menuCheckbox" className="hamburger"> <div></div> <div></div> <div></div> </label> {/*  mobile dropdown menu — only the "More" items + Login live here,
       since Home and Explore Cars stay visible on the navbar itself  */} <div className="mobile-menu"> <a href="wishlist.html">Wishlist</a> <a href="reviews.html">Reviews</a> <a href="about.html">About Us</a> <a href="contact.html">Contact Us</a> <a href="login.html">Login / Sign Up</a> </div> </div>
 
{/*  ================= PAGE HERO =================  */}
 
<section className="cars-page-hero"> <div className="cars-page-hero-content"> <p>EXPLORE OUR COLLECTION</p> <h1>Find Your Perfect <span>Drive</span></h1> <p>
                Explore cars from leading brands and find the
                perfect car for your lifestyle.
            </p> </div> </section>


{/* CAR FINDER QUIZ PROMO */}

<section className="car-finder-promo">
    <div className="car-finder-promo-text">
        <p className="car-finder-eyebrow">
            NOT SURE WHAT TO DRIVE?
        </p>
        <h2>
            Let’s find the car that <span>fits you.</span>
        </h2>
        <p>
            Answer a few quick questions about your budget,
            lifestyle and driving preferences. We’ll match
            you with a car from VELOCIA.
        </p>
        <a href="car-finder.html" className="btn btn-primary">
            Take the Car Finder Quiz →
        </a>
    </div>
    <div className="car-finder-promo-mark">
        01 <span>/ PERSONALIZED MATCH</span>
    </div>
</section>

{/*  ================= CAR COLLECTION =================  */}
 
<section className="all-cars-section"> <div className="section-title"> <h2>Explore All Cars</h2> <p>
                Discover premium cars from India's and the world's
                leading automobile brands.
            </p> </div> {/*  ================= CAR GRID =================  */} <div className="all-cars-grid"> {/*  CAR 1  */} <div className="all-car-card"> <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80" alt="BMW M4 Competition" /> <div className="all-car-info"> <p className="car-company">BMW</p> <h3>BMW M4</h3> <p className="all-car-price">₹1.53 Crore</p> <div className="mini-specs"> <span>Petrol</span> <span>Automatic</span> <span>510 HP</span> </div> <div className="all-car-buttons"> <a href="car-details.html">
                            View Details
                        </a> <a href="wishlist.html" className="heart-button">
                            ♡
                        </a> </div> </div> </div> {/*  CAR 2  */} <div className="all-car-card"> <img src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80" alt="Mercedes-Benz C-Class" /> <div className="all-car-info"> <p className="car-company">MERCEDES-BENZ</p> <h3>Mercedes-Benz</h3> <p className="all-car-price">₹59.40 Lakh</p> <div className="mini-specs"> <span>Petrol</span> <span>Automatic</span> <span>204 HP</span> </div> <div className="all-car-buttons"> <a href="mercedes-c-class.html">
                            View Details
                        </a> <a href="wishlist.html" className="heart-button">
                            ♡
                        </a> </div> </div> </div> {/*  CAR 3  */} <div className="all-car-card"> <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80" alt="Porsche 911" /> <div className="all-car-info"> <p className="car-company">PORSCHE</p> <h3>Porsche 911</h3> <p className="all-car-price">₹1.99 Crore</p> <div className="mini-specs"> <span>Petrol</span> <span>Automatic</span> <span>385 HP</span> </div> <div className="all-car-buttons"> <a href="porsche-911.html">
                            View Details
                        </a> <a href="wishlist.html" className="heart-button">
                            ♡
                        </a> </div> </div> </div> {/*  CAR 4  */} <div className="all-car-card"> <img src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=900&q=80" alt="Audi RS7" /> <div className="all-car-info"> <p className="car-company">AUDI</p> <h3>Audi RS7 Sportback</h3> <p className="all-car-price">₹2.23 Crore</p> <div className="mini-specs"> <span>Petrol</span> <span>Automatic</span> <span>630 HP</span> </div> <div className="all-car-buttons"> <a href="audi-rs7.html">
                            View Details
                        </a> <a href="wishlist.html" className="heart-button">
                            ♡
                        </a> </div> </div> </div> {/*  CAR 5  */} <div className="all-car-card"> <img src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80" alt="Tesla Model S" /> <div className="all-car-info"> <p className="car-company">TESLA</p> <h3>Tesla Model S</h3> <p className="all-car-price">₹1.50 Crore</p> <div className="mini-specs"> <span>Electric</span> <span>Automatic</span> <span>670 HP</span> </div> <div className="all-car-buttons"> <a href="tesla-model-s.html">
                            View Details
                        </a> <a href="wishlist.html" className="heart-button">
                            ♡
                        </a> </div> </div> </div> {/*  CAR 6  */} <div className="all-car-card"> <img src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80" alt="Mahindra Thar" /> <div className="all-car-info"> <p className="car-company">MAHINDRA</p> <h3>Mahindra Thar</h3> <p className="all-car-price">₹11.50 Lakh</p> <div className="mini-specs"> <span>Diesel</span> <span>Manual</span> <span>150 HP</span> </div> <div className="all-car-buttons"> <a href="mahindra-thar.html">
                            View Details
                        </a> <a href="wishlist.html" className="heart-button">
                            ♡
                        </a> </div> </div> </div> {/*  CAR 7  */} <div className="all-car-card"> <img src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80" alt="Hyundai Creta" /> <div className="all-car-info"> <p className="car-company">HYUNDAI</p> <h3>Hyundai Creta</h3> <p className="all-car-price">₹11.11 Lakh</p> <div className="mini-specs"> <span>Petrol</span> <span>Automatic</span> <span>160 HP</span> </div> <div className="all-car-buttons"> <a href="hyundai-creta.html">
                            View Details
                        </a> <a href="wishlist.html" className="heart-button">
                            ♡
                        </a> </div> </div> </div> {/*  CAR 8  */} <div className="all-car-card"> <img src="https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=900&q=80" alt="Toyota Fortuner" /> <div className="all-car-info"> <p className="car-company">TOYOTA</p> <h3>Toyota Fortuner</h3> <p className="all-car-price">₹35.00 Lakh</p> <div className="mini-specs"> <span>Diesel</span> <span>Automatic</span> <span>204 HP</span> </div> <div className="all-car-buttons"> <a href="toyota-fortuner.html">
                            View Details
                        </a> <a href="wishlist.html" className="heart-button">
                            ♡
                        </a> </div> </div> </div> </div> </section>
 
{/*  RECENTLY VIEWED  */}
 
<div className="section" id="recentlyViewed" style={{"display": "none"}}> <div className="container"> <div className="section-title"> <h2>Recently Viewed</h2> <p>Pick up right where you left off.</p> </div> <div className="rv-grid"></div> <button className="rv-clear" type="button">Clear History</button> </div> </div>
 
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
