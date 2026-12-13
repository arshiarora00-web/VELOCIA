import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function RecentlyViewedPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "recent.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
<div className="navbar"> <div className="container navbar-inner"> <a href="index.html" className="logo">VELO<span>CIA</span></a> <div className="nav-links"> <a href="index.html">Home</a> <div className="dropdown"><a href="cars.html" className="dropdown-title">Explore Cars <span>▾</span></a><div className="dropdown-menu"><a href="cars.html">All Cars</a><a href="brands.html">Brands</a><a href="compare.html">Compare Cars</a></div></div> <div className="dropdown mobile-hide"><a href="#" className="dropdown-title">More <span>▾</span></a><div className="dropdown-menu"><a href="wishlist.html">Wishlist</a><a href="reviews.html">Reviews</a><a href="about.html">About Us</a><a href="contact.html">Contact Us</a><a href="recently-viewed.html">Recently Viewed</a></div></div> <a href="login.html" className="mobile-hide">Login</a> </div> <a href="test-drive.html" className="btn btn-primary desktop-only">Book a Test Drive</a> </div> <input type="checkbox" id="menuCheckbox" className="menu-checkbox" /><label htmlFor="menuCheckbox" className="hamburger"><div></div><div></div><div></div></label> <div className="mobile-menu"><a href="wishlist.html">Wishlist</a><a href="reviews.html">Reviews</a><a href="about.html">About Us</a><a href="contact.html">Contact Us</a><a href="recently-viewed.html">Recently Viewed</a> <a href="login.html">Login / Admin</a></div> </div>
 
<main className="recent-page"> <div className="recent-heading"><h1>Recently Viewed</h1><p>Your recently explored cars, all in one place.</p></div> <section className="section" id="recentlyViewed"><div className="rv-grid"></div><button className="rv-clear" type="button">Clear History</button></section> </main>
 

 
  </>);
}
