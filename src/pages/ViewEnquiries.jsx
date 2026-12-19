import { Link } from 'react-router-dom';
import usePageScripts from '../hooks/usePageScripts.js';

export default function ViewEnquiriesPage() {
  usePageScripts(['enquiries']);
  return (
    <>
      {/* MOBILE SIDEBAR */}
      <input type="checkbox" id="sidebarToggle" className="sidebar-checkbox" />

      <label htmlFor="sidebarToggle" className="sidebar-hamburger">
        <div></div>
        <div></div>
        <div></div>
      </label>

      <label htmlFor="sidebarToggle" className="sidebar-overlay"></label>
      <div className="admin-container">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="admin-logo">
            VELO<span>CIA</span>
          </div>
          <div className="admin-menu">
            <Link to="/admin-dashboard">Dashboard</Link> <Link to="/manage-cars">Manage Cars</Link>{' '}
            <Link to="/view-users">View Users</Link>{' '}
            <Link to="/manage-reviews">Manage Reviews</Link>{' '}
            <Link to="/view-enquiries" className="active">
              View Enquiries
            </Link>
          </div>

          <Link to="/" className="back-home">
            ← Back to Website
          </Link>
        </aside>
        {/* MAIN CONTENT */}
        <main className="admin-main">
          {/* PAGE HEADER */}
          <div className="page-header">
            <h1>View Enquiries</h1>
            <p>View all test drive and car-related enquiries submitted by users.</p>
          </div>
          {/* SUMMARY */}
          <div className="summary-grid">
            <div className="summary-card">
              <p>Total Enquiries</p> <h2 id="totalEnquiries">0</h2>
            </div>
            <div className="summary-card">
              <p>New Enquiries</p> <h2 id="newEnquiries">0</h2>
            </div>
            <div className="summary-card">
              <p>Contacted Users</p> <h2 id="contactedEnquiries">0</h2>
            </div>
          </div>
          {/* SEARCH */}
          <div className="search-box">
            <input
              type="text"
              id="searchEnquiry"
              placeholder="Search by user name, car or email..."
            />
          </div>
          {/* ENQUIRIES TABLE */}
          <div className="enquiries-container">
            <table>
              <thead>
                <tr>
                  <th>USER</th>
                  <th>CONTACT DETAILS</th>
                  <th>INTERESTED CAR</th>
                  <th>PREFERRED DATE</th>
                  <th>MESSAGE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody id="enquiryTable">
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center' }}>
                    Loading enquiries...
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </>
  );
}
