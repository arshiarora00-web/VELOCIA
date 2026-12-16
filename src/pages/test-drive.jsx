import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function TestDrivePage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "test-drive-form.js"}]).catch(error => console.error('Page scripts failed:', error));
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
                    </a> </div> </div> {/*  MORE DROPDOWN  */} <div className="dropdown"> <a href="#" className="dropdown-title">
                    More <span>▾</span> </a> <div className="dropdown-menu"> <a href="wishlist.html">
                        Wishlist
                    </a> <a href="reviews.html">
                        Reviews
                    </a> <a href="about.html">
                        About Us
                    </a> <a href="contact.html">
                        Contact Us
                    </a> </div> </div> {/*  LOGIN  */} <a href="login.html">
                Login
            </a> </div> {/*  TEST DRIVE BUTTON  */} <a href="test-drive.html" className="btn btn-primary desktop-only">

            Book a Test Drive

        </a> </div> {/*  hamburger menu button, only shows on mobile (pure CSS, no JS)  */} <input type="checkbox" id="menuCheckbox" className="menu-checkbox" /> <label htmlFor="menuCheckbox" className="hamburger"> <div></div> <div></div> <div></div> </label> {/*  mobile dropdown menu  */} <div className="mobile-menu"> <a href="index.html">Home</a> <a href="cars.html">All Cars</a> <a href="brands.html">Brands</a> <a href="compare.html">Compare Cars</a> <a href="wishlist.html">Wishlist</a> <a href="reviews.html">Reviews</a> <a href="about.html">About Us</a> <a href="contact.html">Contact Us</a> <a href="login.html">Login / Sign Up</a> </div> </div>
 
{/*  ================= HERO =================  */}
 
<section className="td-hero"> <div className="td-hero-content"> <p>BOOK NOW</p> <h1>Book a <span>Test Drive</span></h1> <p>
                Tell us your preferred car and time — our nearest showroom
                will confirm your slot within 24 hours.
            </p> </div> </section>
 
{/*  ================= FORM =================  */}
 
<section className="td-section"> <div className="td-card"> <h2>Test Drive Details</h2> <p>All fields marked are required to confirm your booking.</p> <form> <div className="td-row"> <div className="form-group"> <label htmlFor="tdName">Full name</label> <input type="text" id="tdName" placeholder="Your full name" /> </div> <div className="form-group"> <label htmlFor="tdPhone">Phone number</label> <input type="tel" id="tdPhone" placeholder="+91 12345 67890" /> </div> </div> <div className="form-group"> <label htmlFor="tdEmail">Email address</label> <input type="email" id="tdEmail" placeholder="you@example.com" /> </div> <div className="td-row"> <div className="form-group"> <label htmlFor="tdCar">Preferred car</label> <select id="tdCar"> <option value="">Select a car</option> <option>Audi RS7</option> <option>Hyundai Creta</option> <option>Mahindra Thar</option> <option>Mercedes C-Class</option> <option>Porsche 911</option> <option>Tesla Model S</option> <option>Toyota Fortuner</option> </select> </div> <div className="form-group"> <label htmlFor="tdCity">Nearest showroom</label> <select id="tdCity"> <option value="">Select a city</option> <option>Delhi NCR</option> <option>Mumbai</option> <option>Bengaluru</option> <option>Chandigarh</option> <option>Pune</option> </select> </div> </div> <div className="td-row"> <div className="form-group"> <label htmlFor="tdDate">Preferred date</label> <input type="date" id="tdDate" /> </div> <div className="form-group"> <label htmlFor="tdTime">Preferred time</label> <input type="time" id="tdTime" /> </div> </div> <div className="form-group"> <label htmlFor="tdMessage">Anything else we should know?</label> <input type="text" id="tdMessage" placeholder="Optional message" /> </div> <button type="submit" className="btn btn-primary auth-submit">
                    Confirm Test Drive
                </button> <p className="td-note">
                    This is a static demo form — it doesn't send data anywhere yet.
                    Hooking it up to a real booking system needs a backend or JavaScript.
                </p> </form> </div> </section>
 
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
