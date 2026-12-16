import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function BrandsPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  ================= NAVBAR =================  */}
 
<div className="navbar"> <div className="container navbar-inner"> <a href="index.html" className="logo">
                VELO<span>CIA</span> </a> <div className="nav-links"> {/*  HOME  */} <a href="index.html">Home</a> {/*  EXPLORE CARS  */} <div className="dropdown"> <a href="cars.html" className="dropdown-title">
                        Explore Cars <span>▾</span> </a> <div className="dropdown-menu"> <a href="cars.html">
                            All Cars
                        </a> <a href="brands.html">
                            Brands
                        </a> <a href="compare.html">
                            Compare Cars
                        </a> </div> </div> {/*  MORE (hidden on mobile navbar row, moves into hamburger menu)  */} <div className="dropdown mobile-hide"> <a href="#" className="dropdown-title">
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
                </a> </div> {/*  TEST DRIVE  */} <a href="test-drive.html" className="btn btn-primary desktop-only">
                Book a Test Drive
            </a> </div> {/*  hamburger menu button, only shows on mobile (pure CSS, no JS)  */} <input type="checkbox" id="menuCheckbox" className="menu-checkbox" /> <label htmlFor="menuCheckbox" className="hamburger"> <div></div> <div></div> <div></div> </label> {/*  mobile dropdown menu — only the "More" items + Login live here,
       since Home and Explore Cars stay visible on the navbar itself  */} <div className="mobile-menu"> <a href="wishlist.html">Wishlist</a> <a href="reviews.html">Reviews</a> <a href="about.html">About Us</a> <a href="contact.html">Contact Us</a> <a href="login.html">Login / Sign Up</a> </div> </div>
 
{/*  ================= HERO =================  */}
 
<section className="brands-hero"> <div className="brands-hero-content"> <h1>
                Explore <span>Top Brands</span> </h1> <p>
                Discover some of the world's most iconic automotive brands
                and learn what makes each of them unique.
            </p> </div> </section>
 
{/*  ================= BRANDS =================  */}
 
<section className="brands-section"> <div className="section-heading"> <h2>Featured Car Brands</h2> <div className="gold-line"></div> <p>
                From luxury and performance to innovation and reliability,
                explore the brands shaping the automotive world.
            </p> </div> <div className="brands-grid"> {/*  BMW  */} <div className="brand-card"> <div className="brand-image"> <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80" alt="BMW Car" /> </div> <div className="brand-info"> <h2>BMW</h2> <p>
                        A brand known for combining powerful performance,
                        premium luxury and iconic German engineering.
                    </p> <span className="explore-brand">
                        Premium German Performance
                    </span> </div> </div> {/*  MERCEDES  */} <div className="brand-card"> <div className="brand-image"> <img src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80" alt="Mercedes-Benz Car" /> </div> <div className="brand-info"> <h2>Mercedes-Benz</h2> <p>
                        Famous for elegant design, luxurious interiors,
                        advanced technology and refined driving comfort.
                    </p> <span className="explore-brand">
                        Luxury & Innovation
                    </span> </div> </div> {/*  AUDI  */} <div className="brand-card"> <div className="brand-image"> <img src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80" alt="Audi Car" /> </div> <div className="brand-info"> <h2>Audi</h2> <p>
                        Known for modern technology, distinctive design
                        and a perfect balance between luxury and sportiness.
                    </p> <span className="explore-brand">
                        Technology & Sportiness
                    </span> </div> </div> {/*  PORSCHE  */} <div className="brand-card"> <div className="brand-image"> <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80" alt="Porsche Car" /> </div> <div className="brand-info"> <h2>Porsche</h2> <p>
                        A legendary name in the world of sports cars,
                        built for exceptional performance and driving passion.
                    </p> <span className="explore-brand">
                        Legendary Sports Cars
                    </span> </div> </div> {/*  TESLA  */} <div className="brand-card"> <div className="brand-image"> <img src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80" alt="Tesla Car" /> </div> <div className="brand-info"> <h2>Tesla</h2> <p>
                        An innovative electric vehicle brand focused on
                        advanced technology and the future of mobility.
                    </p> <span className="explore-brand">
                        Future of Electric Driving
                    </span> </div> </div> {/*  TOYOTA  */} <div className="brand-card"> <div className="brand-image"> <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=80" alt="Toyota Car" /> </div> <div className="brand-info"> <h2>Toyota</h2> <p>
                        Globally recognised for reliable vehicles,
                        practical design and versatile performance.
                    </p> <span className="explore-brand">
                        Reliability & Adventure
                    </span> </div> </div> </div> </section>
 
{/*  ================= BRAND EXPERIENCE =================  */}
 
<section className="brand-experience"> <h2>
            Every Brand Has Its <span>Own Story</span> </h2> <p>
            From high-performance sports cars and luxurious sedans to
            innovative electric vehicles and powerful SUVs, every automotive
            brand brings its own personality and driving experience.
            Explore VELOCIA to discover the cars that match your style.
        </p> </section>
 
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
