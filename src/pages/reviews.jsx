import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function ReviewsPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "reviews-form.js"}]).catch(error => console.error('Page scripts failed:', error));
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
 
<section className="reviews-hero"> <div> <small>REAL EXPERIENCES</small> <h1>
                Car <span>Reviews</span> </h1> <p className="reviews-hero-description">
                Read reviews from car enthusiasts and share your own
                experience with your favourite vehicles.
            </p> </div> </section>
 
{/*  ================= MAIN CONTENT =================  */}
 
<section className="reviews-section"> {/*  ================= RATING OVERVIEW =================  */} <div className="rating-overview"> <div className="overall-rating-box"> <h2>4.7</h2> <div className="review-stars">
                    ★★★★★
                </div> <p>Based on 248 Reviews</p> </div> <div className="rating-bars"> <h3>Rating Distribution</h3> <div className="rating-row"> <span>5 Stars</span> <div className="rating-bar-background"> <div className="rating-bar bar-five"></div> </div> <span>85%</span> </div> <div className="rating-row"> <span>4 Stars</span> <div className="rating-bar-background"> <div className="rating-bar bar-four"></div> </div> <span>65%</span> </div> <div className="rating-row"> <span>3 Stars</span> <div className="rating-bar-background"> <div className="rating-bar bar-three"></div> </div> <span>30%</span> </div> <div className="rating-row"> <span>2 Stars</span> <div className="rating-bar-background"> <div className="rating-bar bar-two"></div> </div> <span>12%</span> </div> <div className="rating-row"> <span>1 Star</span> <div className="rating-bar-background"> <div className="rating-bar bar-one"></div> </div> <span>5%</span> </div> </div> </div> {/*  ================= WRITE REVIEW =================  */} <div className="write-review-box"> <h2>Write a Review</h2> <p>
                Share your experience and help other car buyers.
            </p> <form id="reviewForm" noValidate={true}> <div className="review-form-grid"> <div className="form-group"> <label htmlFor="reviewName">Your Name</label> <input id="reviewName" type="text" placeholder="Enter your name" required={true} /> </div> <div className="form-group"> <label htmlFor="reviewCar">Select Car</label> <select id="reviewCar" required={true}> <option value="">
                                Choose a car
                            </option> <option>BMW M4 Competition</option> <option>Porsche 911</option> <option>Audi RS7 Sportback</option> <option>Mercedes-AMG GT</option> </select> </div> <div className="form-group"> <label id="reviewRatingLabel">Your Rating</label> <div className="rating-select" id="reviewRating">

                            ★ ★ ★ ★ ★

                        </div> </div> <div className="form-group"> <label htmlFor="reviewEmail">Email Address</label> <input id="reviewEmail" type="email" placeholder="Enter your email" required={true} /> </div> <div className="form-group full-width"> <label htmlFor="reviewText">Your Review</label> <textarea id="reviewText" placeholder="Write your experience here..." required={true}></textarea> </div> </div> <button type="submit" className="submit-review-btn">

                    Submit Review

                </button> </form> </div> {/*  ================= USER REVIEWS =================  */} <div className="reviews-heading"> <h2>
                What Our <span>Users Say</span> </h2> </div> {/*  REVIEW 1  */} <div className="review-card"> <div className="review-card-header"> <div className="review-user"> <div className="user-avatar">
                        RS
                    </div> <div> <h3>Rahul Sharma</h3> <p>Verified User</p> </div> </div> <p className="review-date">
                    2 days ago
                </p> </div> <p className="review-car-name">
                BMW M4 Competition
            </p> <div className="review-stars">
                ★★★★★
            </div> <p>
                Amazing performance and an absolutely beautiful design.
                The driving experience feels premium and powerful at
                the same time.
            </p> </div> {/*  REVIEW 2  */} <div className="review-card"> <div className="review-card-header"> <div className="review-user"> <div className="user-avatar">
                        AM
                    </div> <div> <h3>Arjun Mehta</h3> <p>Verified User</p> </div> </div> <p className="review-date">
                    1 week ago
                </p> </div> <p className="review-car-name">
                Porsche 911
            </p> <div className="review-stars">
                ★★★★☆
            </div> <p>
                The Porsche 911 offers incredible handling and an iconic
                design. It is an amazing car for people who truly enjoy
                driving.
            </p> </div> {/*  REVIEW 3  */} <div className="review-card"> <div className="review-card-header"> <div className="review-user"> <div className="user-avatar">
                        SK
                    </div> <div> <h3>Sneha Kapoor</h3> <p>Verified User</p> </div> </div> <p className="review-date">
                    2 weeks ago
                </p> </div> <p className="review-car-name">
                Audi RS7 Sportback
            </p> <div className="review-stars">
                ★★★★★
            </div> <p>
                The combination of luxury, comfort and performance is
                excellent. The interior is modern and the car looks
                extremely stylish.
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
