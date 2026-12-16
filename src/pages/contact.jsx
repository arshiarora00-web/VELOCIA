import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function ContactPage() {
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
 
<section className="contact-hero"> <div className="contact-hero-content"> <h1>
                Get In <span>Touch</span> </h1> <p>

                Have a question about VELOCIA or need help finding
                your perfect car? We'd love to hear from you.

            </p> </div> </section>
 
{/*  ================= CONTACT SECTION =================  */}
 
<section className="contact-section"> {/*  LEFT SIDE  */} <div className="contact-info"> <h2>
                Let's Start a <span>Conversation</span> </h2> <p>

                Whether you have questions about our platform, need help
                exploring cars or simply want to share your feedback,
                our team is here to help.

            </p> <div className="contact-details"> <div className="contact-card"> <div className="contact-icon">
                        ✉️
                    </div> <div> <h3>Email Us</h3> <p>
                            support@velocia.com
                        </p> </div> </div> <div className="contact-card"> <div className="contact-icon">
                        📞
                    </div> <div> <h3>Call Us</h3> <p>
                            +91 98765 43210
                        </p> </div> </div> <div className="contact-card"> <div className="contact-icon">
                        📍
                    </div> <div> <h3>Visit Us</h3> <p>
                            Punjab, India
                        </p> </div> </div> </div> </div> {/*  RIGHT SIDE FORM  */} <div className="contact-form-container"> <h2>
                Send Us a Message
            </h2> <p>
                Fill in the form below and we'll get back to you soon.
            </p> <form className="contact-form"> <div className="form-row"> <div className="input-group"> <label>Full Name</label> <input type="text" placeholder="Enter your name" required={true} /> </div> <div className="input-group"> <label>Email Address</label> <input type="email" placeholder="you@example.com" required={true} /> </div> </div> <div className="input-group"> <label>Subject</label> <input type="text" placeholder="What is your message about?" required={true} /> </div> <div className="input-group"> <label>Message</label> <textarea placeholder="Write your message here..." required={true}></textarea> </div> <button type="submit" className="contact-submit-btn">

                    SEND MESSAGE

                </button> </form> </div> </section>
 
{/*  ================= WORKING HOURS =================  */}
 
<section className="working-hours"> <div className="working-hours-box"> <h2>
                Working Hours
            </h2> <div className="hours-grid"> <div className="hour-card"> <h3>Monday - Friday</h3> <p>
                        9:00 AM - 6:00 PM
                    </p> </div> <div className="hour-card"> <h3>Saturday</h3> <p>
                        10:00 AM - 4:00 PM
                    </p> </div> <div className="hour-card"> <h3>Sunday</h3> <p>
                        Closed
                    </p> </div> </div> </div> </section>
 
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
