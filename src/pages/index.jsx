import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function IndexPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "recent.js"}, {"src": "search-filter.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  Loading Screen Start  */}
 
<div className="loader-screen"> <div className="loader-content"> <h1>VELO<span>CIA</span></h1> <div className="car-animation">
            🚗
        </div> <p>Loading Your Dream Ride...</p> <div className="loading-bar"> <div className="loading-progress"></div> </div> </div> </div>
 
{/*  NAVBAR  */}
 
<div className="navbar"> <div className="container navbar-inner"> {/*  LOGO  */} <a href="index.html" className="logo">
            VELO<span>CIA</span> </a> {/*  NAVIGATION  */} <div className="nav-links"> {/*  HOME  */} <a href="index.html">Home</a> {/*  EXPLORE CARS DROPDOWN  */} <div className="dropdown"> <a href="cars.html" className="dropdown-title">
                    Explore Cars <span>▾</span> </a> <div className="dropdown-menu"> <a href="cars.html">
                        All Cars
                    </a> 
                    <a href="car-finder.html">
                        Car Finder Quiz
                    </a>
                    <a href="brands.html">
                        Brands
                    </a> 
                    <a href="compare.html">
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
        </a> </div> {/*  hamburger menu button, only shows on mobile (pure CSS, no JS)  */} <input type="checkbox" id="menuCheckbox" className="menu-checkbox" /> <label htmlFor="menuCheckbox" className="hamburger"> <div></div> <div></div> <div></div> </label> {/*  mobile dropdown menu — only the "More" items + Login live here now,
       since Home and Explore Cars stay visible on the navbar itself  */} <div className="mobile-menu"> <a href="wishlist.html">Wishlist</a> <a href="reviews.html">Reviews</a> <a href="about.html">About Us</a> <a href="contact.html">Contact Us</a> <a href="login.html">Login / Sign Up</a> </div> </div>
 
{/*  HERO SECTION (big banner with background photo)  */}
 
<div className="hero"> {/*  dark overlay div sits on top of the background photo so text is readable  */} <div className="hero-overlay"></div> <div className="container"> <div className="hero-content"> <h1>Your next car <br /> starts right here.</h1> <p>Browse launches, compare specs and shortlist your favorite car — all before you visit a showroom.</p> </div> </div> {/*  search box, placed so it overlaps the bottom of the hero  */} <div className="container"> <div className="search-box"> <div className="search-field"> <label htmlFor="make">Make</label> <select id="make" name="make"> <option value="">Any make</option> <option>Maruti Suzuki</option> <option>Hyundai</option> <option>Tata</option> <option>Honda</option> <option>Toyota</option> <option>Mahindra</option> <option>Kia</option> </select> </div> <div className="search-field"> <label htmlFor="type">Body Type</label> <select id="type" name="type"> <option value="">Any type</option> <option>Hatchback</option> <option>Sedan</option> <option>SUV</option> <option>Electric</option> <option>MPV</option> </select> </div> <div className="search-field"> <label htmlFor="budget">Budget</label> <select id="budget" name="budget"> <option value="">Any budget</option> <option>Under ₹10 Lakh</option> <option>₹10 Lakh – ₹20 Lakh</option> <option>₹20 Lakh – ₹35 Lakh</option> <option>₹35 Lakh+</option> </select> </div> <div className="search-field search-field-wide"> <label htmlFor="keyword">Search Model</label> <input type="text" id="keyword" name="keyword" placeholder="e.g. electric SUV" /> </div> <button type="button" className="btn btn-primary search-btn">Search Cars</button> </div> </div> </div>
 
{/*  QUOTE SECTION  */}
 
<div className="quote-section"> <div className="container"> <p className="quote-symbol">“</p> <p className="quote-text">Experience your dream car <span>before</span> the purchase.</p> <p className="quote-by">— The VELOCIA Promise</p> </div> </div>
 
{/*  LATEST LAUNCHES SECTION  */}
 
<div className="section" id="launches"> <div className="container"> <div className="section-title"> <h2>Latest Launches</h2> <p>Fresh off the production line — the newest cars this season.</p> </div> {/*  this div scrolls sideways on small screens  */} <div className="card-row"> <div className="car-card"> <div className="car-image"> <span className="tag">New</span> <img src="https://images.unsplash.com/photo-1655015887321-5826a531e7ce?auto=format&fit=crop&w=600&q=60" alt="Maruti Suzuki Swift hatchback" /> </div> <div className="car-info"> <h3>Maruti Suzuki Swift</h3> <p className="car-meta">Petrol Hatchback · Launched Aug 2026</p> <p className="car-price">From <span>₹6.49 Lakh</span></p> </div> </div> <div className="car-card"> <div className="car-image"> <span className="tag">New</span> <img src="https://images.unsplash.com/photo-1515614021087-25eea8aa224e?auto=format&fit=crop&w=600&q=60" alt="Hyundai Creta SUV" /> </div> <div className="car-info"> <h3>Hyundai Creta</h3> <p className="car-meta">Petrol SUV · Launched Jul 2026</p> <p className="car-price">From <span>₹11.11 Lakh</span></p> </div> </div> <div className="car-card"> <div className="car-image"> <span className="tag">New</span> <img src="https://images.unsplash.com/photo-1533239538464-b23ee39003da?auto=format&fit=crop&w=600&q=60" alt="Honda City sedan" /> </div> <div className="car-info"> <h3>Honda City</h3> <p className="car-meta">Petrol Sedan · Launched Jul 2026</p> <p className="car-price">From <span>₹11.72 Lakh</span></p> </div> </div> <div className="car-card"> <div className="car-image"> <span className="tag">New</span> <img src="https://images.unsplash.com/photo-1648866891956-c629929382da?auto=format&fit=crop&w=600&q=60" alt="Tata Nexon EV electric SUV" /> </div> <div className="car-info"> <h3>Tata Nexon EV</h3> <p className="car-meta">Electric SUV · Launched Jun 2026</p> <p className="car-price">From <span>₹12.49 Lakh</span></p> </div> </div> <div className="car-card"> <div className="car-image"> <span className="tag">New</span> <img src="https://images.unsplash.com/photo-1707646602764-2bd9bedc0c05?auto=format&fit=crop&w=600&q=60" alt="Toyota Fortuner SUV" /> </div> <div className="car-info"> <h3>Toyota Fortuner</h3> <p className="car-meta">Diesel SUV · Launched Jun 2026</p> <p className="car-price">From <span>₹33.43 Lakh</span></p> </div> </div> </div> </div> </div>
 
{/*  FEATURED CARS SECTION  */}
 
<div className="section section-alt" id="featured"> <div className="container"> <div className="section-title"> <h2>Featured Cars</h2> <p>Hand-picked models our visitors are shortlisting most this month.</p> </div> <div className="featured-grid"> <div className="featured-card"> <div className="car-image"> <img src="https://images.unsplash.com/photo-1625642078456-c337c2663947?auto=format&fit=crop&w=700&q=60" alt="Mahindra XUV700 SUV" /> </div> <div className="car-info"> <div className="featured-title-row"> <h3>Mahindra XUV700</h3> <span className="badge">SUV</span> </div> <div className="spec-list"> <div className="spec-item"> <p className="spec-label">Power</p> <p className="spec-value">197 bhp</p> </div> <div className="spec-item"> <p className="spec-label">0–100</p> <p className="spec-value">9.0s</p> </div> <div className="spec-item"> <p className="spec-label">Seats</p> <p className="spec-value">7</p> </div> </div> <div className="featured-footer"> <p className="car-price">From <span>₹14.99 Lakh</span></p> {/*  <a href="#" class="link-btn">View Details</a>  */} </div> </div> </div> <div className="featured-card"> <div className="car-image"> <img src="https://images.unsplash.com/photo-1685019718580-657d44e32d38?auto=format&fit=crop&w=700&q=60" alt="Kia Seltos SUV" /> </div> <div className="car-info"> <div className="featured-title-row"> <h3>Kia Seltos</h3> <span className="badge">SUV</span> </div> <div className="spec-list"> <div className="spec-item"> <p className="spec-label">Power</p> <p className="spec-value">115 bhp</p> </div> <div className="spec-item"> <p className="spec-label">0–100</p> <p className="spec-value">11.2s</p> </div> <div className="spec-item"> <p className="spec-label">Mileage</p> <p className="spec-value">17 km/l</p> </div> </div> <div className="featured-footer"> <p className="car-price">From <span>₹11.90 Lakh</span></p> {/*  <a href="#" class="link-btn">View Details</a>  */} </div> </div> </div> <div className="featured-card"> <div className="car-image"> <img src="https://images.unsplash.com/photo-1701783472860-e0b3f0c4305c?auto=format&fit=crop&w=700&q=60" alt="Toyota Innova Crysta MPV" /> </div> <div className="car-info"> <div className="featured-title-row"> <h3>Toyota Innova Crysta</h3> <span className="badge">MPV</span> </div> <div className="spec-list"> <div className="spec-item"> <p className="spec-label">Power</p> <p className="spec-value">148 bhp</p> </div> <div className="spec-item"> <p className="spec-label">Seats</p> <p className="spec-value">7</p> </div> <div className="spec-item"> <p className="spec-label">Mileage</p> <p className="spec-value">14 km/l</p> </div> </div> <div className="featured-footer"> <p className="car-price">From <span>₹19.99 Lakh</span></p> {/*  <a href="#" class="link-btn">View Details</a>  */} </div> </div> </div> </div> </div> </div>
 
{/*  RECENTLY VIEWED  */}
 
<div className="section" id="recentlyViewed" style={{"display": "none"}}> <div className="container"> <div className="section-title"> <h2>Recently Viewed</h2> <p>Pick up right where you left off.</p> </div> <div className="rv-grid"></div> <button className="rv-clear" type="button">Clear History</button> </div> </div>
 
{/*  POPULAR BRANDS SECTION  */}
 
<div className="section" id="brands"> <div className="container"> <div className="section-title"> <h2>Popular Brands</h2> <p>Explore lineups from the manufacturers our visitors trust most.</p> </div> <div className="brand-grid"> <div className="brand-box">Maruti Suzuki</div> <div className="brand-box">Hyundai</div> <div className="brand-box">Tata</div> <div className="brand-box">Mahindra</div> <div className="brand-box">Honda</div> <div className="brand-box">Toyota</div> <div className="brand-box">Kia</div> <div className="brand-box">MG</div> <div className="brand-box">Skoda</div> <div className="brand-box">Volkswagen</div> <div className="brand-box">Renault</div> <div className="brand-box">Nissan</div> </div> </div> </div>
 
{/*  POLL SECTION (pure CSS, no JavaScript)  */}
 
<div className="section section-alt" id="poll"> <div className="container"> <div className="section-title center"> <h2>What Matters Most To You?</h2> <p>Cast your vote — we ask something new every week.</p> </div> <div className="poll-box"> <p className="poll-question">When picking your next car, what do you weigh first?</p> {/*  each option is: radio input + label. Clicking a label selects the radio above it  */} <div className="poll-option"> <input type="radio" id="opt1" name="poll" checked={true} /> <label htmlFor="opt1"> <div className="poll-option-top"> <span>Performance & driving feel</span> <span>38%</span> </div> <div className="poll-bar"> <div className="poll-bar-fill" style={{"width": "38%"}}></div> </div> </label> </div> <div className="poll-option"> <input type="radio" id="opt2" name="poll" /> <label htmlFor="opt2"> <div className="poll-option-top"> <span>Design & styling</span> <span>24%</span> </div> <div className="poll-bar"> <div className="poll-bar-fill" style={{"width": "24%"}}></div> </div> </label> </div> <div className="poll-option"> <input type="radio" id="opt3" name="poll" /> <label htmlFor="opt3"> <div className="poll-option-top"> <span>Fuel efficiency & range</span> <span>19%</span> </div> <div className="poll-bar"> <div className="poll-bar-fill" style={{"width": "19%"}}></div> </div> </label> </div> <div className="poll-option"> <input type="radio" id="opt4" name="poll" /> <label htmlFor="opt4"> <div className="poll-option-top"> <span>On-road price</span> <span>13%</span> </div> <div className="poll-bar"> <div className="poll-bar-fill" style={{"width": "13%"}}></div> </div> </label> </div> <div className="poll-option"> <input type="radio" id="opt5" name="poll" /> <label htmlFor="opt5"> <div className="poll-option-top"> <span>Tech & safety features</span> <span>6%</span> </div> <div className="poll-bar"> <div className="poll-bar-fill" style={{"width": "6%"}}></div> </div> </label> </div> <p className="poll-footnote">1,842 votes so far</p> </div> </div> </div>
 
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
