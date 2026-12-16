import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function WishlistPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "wishlist.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  NAVBAR  */}
 
<div className="navbar"> <div className="container navbar-inner"> <a href="index.html" className="logo">
                VELO<span>CIA</span> </a> <div className="nav-links"> <a href="index.html">Home</a> <div className="dropdown"> <a href="cars.html" className="dropdown-title">
                        Explore Cars ▾
                    </a> <div className="dropdown-menu"> <a href="cars.html">All Cars</a> <a href="brands.html">Brands</a> <a href="compare.html">Compare Cars</a> </div> </div> <div className="dropdown"> <a href="#" className="dropdown-title">More ▾</a> <div className="dropdown-menu"> <a href="wishlist.html">Wishlist</a> <a href="reviews.html">Reviews</a> <a href="about.html">About Us</a> <a href="contact.html">Contact Us</a> </div> </div> <a href="login.html">Login</a> </div> <a href="test-drive.html" className="btn btn-primary desktop-only">
                Book a Test Drive
            </a> </div> <input type="checkbox" id="menuCheckbox" className="menu-checkbox" /> <label htmlFor="menuCheckbox" className="hamburger"> <div></div> <div></div> <div></div> </label> <div className="mobile-menu"> <a href="index.html">Home</a> <a href="cars.html">All Cars</a> <a href="brands.html">Brands</a> <a href="compare.html">Compare Cars</a> <a href="wishlist.html">Wishlist</a> <a href="reviews.html">Reviews</a> <a href="about.html">About Us</a> <a href="contact.html">Contact Us</a> <a href="login.html">Login / Sign Up</a> </div> </div>
 
{/*  HERO  */}
 
<section className="wishlist-hero"> <p className="hero-label">YOUR FAVOURITE CARS</p> <h1>My <span>Wishlist</span></h1> <p>
            Keep track of your favourite cars and explore their
            specifications whenever you want.
        </p> </section>
 
{/*  WISHLIST  */}
 
<section className="wishlist-section"> <div className="wishlist-heading"> <h2>Saved <span>Cars</span></h2> <p>Your favourite cars are saved here.</p> </div> <div className="wishlist-grid"></div> <div className="wishlist-note">
            Want to explore more cars?
            <a href="cars.html">Explore All Cars →</a> </div> </section>
 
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
