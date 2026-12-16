import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function ComparePage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "compare.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  NAVBAR  */}
 
<div className="navbar"> <div className="container navbar-inner"> <a href="index.html" className="logo">
                VELO<span>CIA</span> </a> <div className="nav-links"> <a href="index.html">Home</a> <div className="dropdown"> <a href="cars.html" className="dropdown-title">
                        Explore Cars ▾
                    </a> <div className="dropdown-menu"> <a href="cars.html">All Cars</a> <a href="brands.html">Brands</a> <a href="compare.html">Compare Cars</a> </div> </div> <div className="dropdown mobile-hide"> <a href="#" className="dropdown-title">More ▾</a> <div className="dropdown-menu"> <a href="wishlist.html">Wishlist</a> <a href="reviews.html">Reviews</a> <a href="about.html">About Us</a> <a href="contact.html">Contact Us</a> </div> </div> <a href="login.html" className="mobile-hide">Login</a> </div> <a href="test-drive.html" className="btn btn-primary desktop-only">
                Book a Test Drive
            </a> </div> <input type="checkbox" id="menuCheckbox" className="menu-checkbox" /> <label htmlFor="menuCheckbox" className="hamburger"> <div></div> <div></div> <div></div> </label> <div className="mobile-menu"> <a href="cars.html">All Cars</a> <a href="brands.html">Brands</a> <a href="compare.html">Compare Cars</a> <a href="wishlist.html">Wishlist</a> <a href="reviews.html">Reviews</a> <a href="about.html">About Us</a> <a href="contact.html">Contact Us</a> <a href="login.html">Login / Sign Up</a> </div> </div>
 
{/*  HERO SECTION  */}
 
<section className="compare-hero"> <p className="hero-label">COMPARE BEFORE YOU DRIVE</p> <h1>Find The <span>Perfect Car</span></h1> <p className="compare-hero-description">
            Compare two cars side by side and discover which one
            is the perfect choice for you.
        </p> </section>
 
{/*  COMPARE SECTION  */}
 
<section className="compare-section"> <div className="compare-heading"> <h2 id="compare-title">Compare Your Cars</h2> <p>Select two different cars to compare their specifications.</p> </div> {/*  CAR SELECTION  */} <div className="compare-selection"> <div className="selected-car"> <label htmlFor="car1">Select First Car</label> <select id="car1"> <option value="bmw">BMW M4 Competition</option> <option value="porsche">Porsche 911</option> <option value="audi">Audi RS7 Sportback</option> </select> <div id="car1-details"></div> </div> <div className="selected-car"> <label htmlFor="car2">Select Second Car</label> <select id="car2"> <option value="porsche">Porsche 911</option> <option value="bmw">BMW M4 Competition</option> <option value="audi">Audi RS7 Sportback</option> </select> <div id="car2-details"></div> </div> </div> {/*  COMPARISON TABLE  */} <table className="comparison-table"> <tr> <th>Specification</th> <th id="car1-name">BMW M4 Competition</th> <th id="car2-name">Porsche 911</th> </tr> <tr> <td>Price</td> <td id="car1-price"></td> <td id="car2-price"></td> </tr> <tr> <td>Engine</td> <td id="car1-engine"></td> <td id="car2-engine"></td> </tr> <tr> <td>Horsepower</td> <td id="car1-hp"></td> <td id="car2-hp"></td> </tr> <tr> <td>Fuel Type</td> <td id="car1-fuel"></td> <td id="car2-fuel"></td> </tr> <tr> <td>Transmission</td> <td id="car1-transmission"></td> <td id="car2-transmission"></td> </tr> <tr> <td>Top Speed</td> <td id="car1-speed"></td> <td id="car2-speed"></td> </tr> </table> {/*  SUMMARY  */} <div className="comparison-summary"> <h2>Which Car Should You <span>Choose?</span></h2> <p id="comparison-result">
                Select two cars to see their specifications and compare them.
            </p> <div className="compare-buttons"> <a href="cars.html" className="primary-compare-btn">
                    Explore More Cars
                </a> <a href="index.html" className="secondary-compare-btn">
                    Back to Home
                </a> </div> </div> </section>
 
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
