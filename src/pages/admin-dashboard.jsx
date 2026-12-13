import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function AdminDashboardPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "recent.js"}, {"src": "admin-dashboard.js"}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  hidden checkbox that remembers whether the mobile sidebar is open  */}
 
<input type="checkbox" id="sidebarToggle" className="sidebar-checkbox" />
 
{/*  hamburger button, only visible on mobile widths  */}
 
<label htmlFor="sidebarToggle" className="sidebar-hamburger"> <div></div> <div></div> <div></div> </label>
 
{/*  dark background shown behind the open drawer; tapping it closes the drawer  */}
 
<label htmlFor="sidebarToggle" className="sidebar-overlay"></label>
 
<div className="admin-container"> {/*  SIDEBAR  */} <aside className="sidebar"> <div className="admin-logo">
                VELO<span>CIA</span> </div> <div className="admin-menu"> <a href="admin-dashboard.html" className="active">
                    Dashboard
                </a> <a href="manage-cars.html">
                    Manage Cars
                </a> <a href="view-users.html">
                    View Users
                </a> <a href="manage-reviews.html">
                    Manage Reviews
                </a> <a href="view-enquiries.html">
                    View Enquiries
                </a> </div> <a href="index.html" className="back-home">
                ← Back to Website
            </a> </aside> {/*  MAIN CONTENT  */} <main className="admin-main"> {/*  HEADER  */} <div className="dashboard-header"> <div> <h1>Admin Dashboard</h1> <p>
                        Welcome back! Here's an overview of your VELOCIA website.
                    </p> </div> <div className="admin-profile">
                    Admin Panel
                </div> </div> {/*  STATISTICS  */} <div className="stats-grid"> <div className="stat-card"> <p>Total Cars</p> <h2 id="statCars">8</h2> </div> <div className="stat-card"> <p>Registered Users</p> <h2 id="statUsers">0</h2> </div> <div className="stat-card"> <p>Total Car Views</p> <h2 id="statViews">0</h2> </div> <div className="stat-card"> <p>Wishlisted Cars</p> <h2 id="statWish">0</h2> </div> </div> {/*  VIEW ANALYTICS  */} <section className="analytics-grid"> <div className="panel"> <h2>Most Viewed Cars</h2> <div id="topCars"></div> </div> <div className="panel"> <div className="section-heading" style={{"marginBottom": "20px"}}> <h2 style={{"margin": "0"}}>Recently Viewed by Visitors</h2> <button className="clear-data" id="clearViews" type="button">Reset</button> </div> <div id="viewFeed" className="activity-container" style={{"border": "none"}}></div> </div> </section> {/*  RECENT ACTIVITY  */} <section className="dashboard-section"> <div className="section-heading"> <h2>Recent Activity</h2> </div> <div className="activity-container"> <div className="activity-item"> <div className="activity-icon">
                            U
                        </div> <div className="activity-info"> <h4>New User Registered</h4> <p>
                                A new user recently created an account on VELOCIA.
                            </p> </div> </div> <div className="activity-item"> <div className="activity-icon">
                            R
                        </div> <div className="activity-info"> <h4>New Review Submitted</h4> <p>
                                A customer submitted a review for BMW M4 Competition.
                            </p> </div> </div> <div className="activity-item"> <div className="activity-icon">
                            E
                        </div> <div className="activity-info"> <h4>New Test Drive Enquiry</h4> <p>
                                A new test drive enquiry was received for Porsche 911.
                            </p> </div> </div> <div className="activity-item"> <div className="activity-icon">
                            C
                        </div> <div className="activity-info"> <h4>Car Information Updated</h4> <p>
                                Details for one of the cars were recently updated.
                            </p> </div> </div> </div> </section> </main> </div>
 

 

 
  </>);
}
