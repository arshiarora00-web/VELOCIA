import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function ViewUsersPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"src": "view-users.js"}]).catch(error => console.error('Page scripts failed:', error));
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
                </a> <a href="view-users.html" className="active">
                    View Users
                </a> <a href="manage-reviews.html">
                    Manage Reviews
                </a> <a href="view-enquiries.html">
                    View Enquiries
                </a> </div> <a href="index.html" className="back-home">
                ← Back to Website
            </a> </aside> {/*  ================= MAIN CONTENT =================  */} <main className="admin-main"> {/*  ================= PAGE HEADER =================  */} <div className="page-header"> <h1>Registered Users</h1> <p>
                    View and manage users registered on the VELOCIA website.
                </p> </div> {/*  ================= SUMMARY =================  */} <div className="summary-grid"> <div className="summary-card"> <p>Total Users</p> <h2>125</h2> </div> <div className="summary-card"> <p>Active Users</p> <h2>118</h2> </div> <div className="summary-card"> <p>New Users This Month</p> <h2>18</h2> </div> </div> {/*  ================= SEARCH =================  */} <div className="search-box"> <input type="text" id="userSearch" placeholder="Search users by name or email..." /> </div> {/*  ================= USERS TABLE =================  */} <div className="users-table-container"> <table> <thead> <tr> <th>USER</th> <th>EMAIL</th> <th>JOINED DATE</th> <th>STATUS</th> <th>ACTION</th> </tr> </thead> <tbody id="usersTableBody"> {/*  USER 1  */} <tr> <td className="user-name">
                                Rahul Sharma
                            </td> <td>
                                rahul.sharma@email.com
                            </td> <td>
                                12 Aug 2026
                            </td> <td> <span className="status">
                                    Active
                                </span> </td> <td> <a href="#" className="view-btn">
                                    View
                                </a> </td> </tr> {/*  USER 2  */} <tr> <td className="user-name">
                                Priya Verma
                            </td> <td>
                                priya.verma@email.com
                            </td> <td>
                                18 Aug 2026
                            </td> <td> <span className="status">
                                    Active
                                </span> </td> <td> <a href="#" className="view-btn">
                                    View
                                </a> </td> </tr> {/*  USER 3  */} <tr> <td className="user-name">
                                Arjun Mehta
                            </td> <td>
                                arjun.mehta@email.com
                            </td> <td>
                                21 Aug 2026
                            </td> <td> <span className="status">
                                    Active
                                </span> </td> <td> <a href="#" className="view-btn">
                                    View
                                </a> </td> </tr> {/*  USER 4  */} <tr> <td className="user-name">
                                Ananya Singh
                            </td> <td>
                                ananya.singh@email.com
                            </td> <td>
                                25 Aug 2026
                            </td> <td> <span className="status">
                                    Active
                                </span> </td> <td> <a href="#" className="view-btn">
                                    View
                                </a> </td> </tr> {/*  USER 5  */} <tr> <td className="user-name">
                                Rohan Kapoor
                            </td> <td>
                                rohan.kapoor@email.com
                            </td> <td>
                                28 Aug 2026
                            </td> <td> <span className="status">
                                    Active
                                </span> </td> <td> <a href="#" className="view-btn">
                                    View
                                </a> </td> </tr> {/*  USER 6  */} <tr> <td className="user-name">
                                Neha Gupta
                            </td> <td>
                                neha.gupta@email.com
                            </td> <td>
                                30 Aug 2026
                            </td> <td> <span className="status">
                                    Active
                                </span> </td> <td> <a href="#" className="view-btn">
                                    View
                                </a> </td> </tr> </tbody> </table> </div> </main> </div>
 

 
  </>);
}
