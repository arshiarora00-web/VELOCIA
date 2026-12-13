import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
import carsSourceHtml from '../data/cars-source.js';
export default function SearchResultsPage() {
  useEffect(() => {
    let cancelled = false;
    window.velociaCarsSourceHtml = carsSourceHtml;
    loadLegacyScripts([{"src": "search-results.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
<div className="navbar"> <div className="container navbar-inner"> <a href="index.html" className="logo">
                VELO<span>CIA</span> </a> <div className="nav-links"> <a href="index.html">Home</a> <a href="cars.html">Explore Cars</a> <a href="compare.html">Compare Cars</a> <a href="about.html">About Us</a> </div> <a href="test-drive.html" className="btn btn-primary desktop-only">
                Book a Test Drive
            </a> </div> </div>
 
<main className="results-page"> <div className="results-container"> <div className="results-top"> <div className="results-heading"> <h1>Find Your Perfect Car</h1> <p>Explore cars that match your preferences.</p> </div> <a href="index.html" className="back-btn">
                    ← Back to Search
                </a> </div> <p id="result-count">Loading cars...</p> <div id="results"></div> </div> </main>
 

 
  </>);
}
