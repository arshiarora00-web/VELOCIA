import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function ManageReviewsPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "manage-reviews.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
{/* MOBILE SIDEBAR */}
<input
    type="checkbox"
    id="sidebarToggle"
    className="sidebar-checkbox"
/>

<label htmlFor="sidebarToggle" className="sidebar-hamburger">
    <div></div>
    <div></div>
    <div></div>
</label>

<label
    htmlFor="sidebarToggle"
    className="sidebar-overlay"
></label>
<div className="admin-container"> {/*  ================= SIDEBAR =================  */} <aside className="sidebar"> <div className="admin-logo">
                VELO<span>CIA</span> </div> <div className="admin-menu"> <a href="admin-dashboard.html">
                    Dashboard
                </a> <a href="manage-cars.html">
                    Manage Cars
                </a> <a href="view-users.html">
                    View Users
                </a> <a href="manage-reviews.html" className="active">
                    Manage Reviews
                </a> <a href="view-enquiries.html">
                    View Enquiries
                </a> </div> <a href="index.html" className="back-home">
                ← Back to Website
            </a> </aside> {/*  ================= MAIN CONTENT =================  */} <main className="admin-main"> {/*  ================= PAGE HEADER =================  */} <div className="page-header"> <h1>Manage Reviews</h1> <p>
                    View and manage customer reviews submitted on VELOCIA.
                </p> </div> {/*  ================= SUMMARY =================  */} <div className="summary-grid"> <div className="summary-card"> <p>Total Reviews</p> <h2>48</h2> </div> <div className="summary-card"> <p>Average Rating</p> <h2>4.7 ★</h2> </div> <div className="summary-card"> <p>Pending Reviews</p> <h2>3</h2> </div> </div> {/*  ================= SEARCH =================  */} <div className="search-box"> <input type="text" id="reviewSearch" placeholder="Search reviews by user or car name..." /> </div> {/*  ================= REVIEWS =================  */} <div className="reviews-container" id="reviewsContainer"> {/*  REVIEW 1  */} <div className="review-card"> <div className="review-top"> <div className="review-user"> <div className="user-circle">
                                R
                            </div> <div> <h3>Rahul Sharma</h3> <p>Verified User</p> </div> </div> </div> <p className="car-name">
                        BMW M4 Competition
                    </p> <div className="stars">
                        ★★★★★
                    </div> <p className="review-text">

                        Amazing performance and a beautiful design.
                        The driving experience feels powerful and
                        premium. Definitely one of my favourite cars.

                    </p> <div className="review-footer"> <span className="review-date">
                            Posted on 2 September 2026
                        </span> <a href="#" className="delete-btn">
                            Delete Review
                        </a> </div> </div> {/*  REVIEW 2  */} <div className="review-card"> <div className="review-top"> <div className="review-user"> <div className="user-circle">
                                P
                            </div> <div> <h3>Priya Verma</h3> <p>Verified User</p> </div> </div> </div> <p className="car-name">
                        Porsche 911
                    </p> <div className="stars">
                        ★★★★★
                    </div> <p className="review-text">

                        The Porsche 911 offers an incredible combination
                        of performance, comfort and luxury. The design is
                        timeless and the driving experience is amazing.

                    </p> <div className="review-footer"> <span className="review-date">
                            Posted on 1 September 2026
                        </span> <a href="#" className="delete-btn">
                            Delete Review
                        </a> </div> </div> {/*  REVIEW 3  */} <div className="review-card"> <div className="review-top"> <div className="review-user"> <div className="user-circle">
                                A
                            </div> <div> <h3>Arjun Mehta</h3> <p>Verified User</p> </div> </div> </div> <p className="car-name">
                        Toyota Fortuner
                    </p> <div className="stars">
                        ★★★★☆
                    </div> <p className="review-text">

                        A powerful SUV with excellent road presence.
                        The cabin is comfortable and the car performs
                        well on both highways and rough roads.

                    </p> <div className="review-footer"> <span className="review-date">
                            Posted on 30 August 2026
                        </span> <a href="#" className="delete-btn">
                            Delete Review
                        </a> </div> </div> {/*  REVIEW 4  */} <div className="review-card"> <div className="review-top"> <div className="review-user"> <div className="user-circle">
                                N
                            </div> <div> <h3>Neha Gupta</h3> <p>Verified User</p> </div> </div> </div> <p className="car-name">
                        Tesla Model S
                    </p> <div className="stars">
                        ★★★★★
                    </div> <p className="review-text">

                        The acceleration is unbelievable and the modern
                        technology inside the car feels futuristic.
                        A great choice for electric car lovers.

                    </p> <div className="review-footer"> <span className="review-date">
                            Posted on 28 August 2026
                        </span> <a href="#" className="delete-btn">
                            Delete Review
                        </a> </div> </div> </div> </main> </div>
 

 
  </>);
}
