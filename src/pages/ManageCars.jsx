import { Link } from 'react-router-dom';
import usePageScripts from '../hooks/usePageScripts.js';

export default function ManageCarsPage() {
  usePageScripts(['manage-cars']);
  return (
    <>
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
            <Link to="/admin-dashboard">Dashboard</Link>{' '}
            <Link to="/manage-cars" className="active">
              Manage Cars
            </Link>{' '}
            <Link to="/view-users">View Users</Link>{' '}
            <Link to="/manage-reviews">Manage Reviews</Link>{' '}
            <Link to="/view-enquiries">View Enquiries</Link>
          </div>

          <Link to="/" className="back-home">
            ← Back to Website
          </Link>
        </aside>
        {/* MAIN CONTENT */}
        <main className="admin-main">
          {/* HEADER */}
          <div className="page-header">
            <div>
              <h1>Manage Cars</h1> <p>Add, edit and manage all cars available on VELOCIA.</p>
            </div>

            <a href="#" className="add-car-btn" id="addCarBtn">
              + Add New Car
            </a>
          </div>
          {/* SEARCH */}
          <div className="search-section">
            <input type="text" id="carSearch" placeholder="Search cars by name or brand..." />
          </div>
          {/* CARS GRID */}
          <div className="cars-grid" id="carsGrid">
            {/* BMW */}
            <div className="admin-car-card">
              <div className="car-image">
                <img
                  src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80"
                  alt="BMW M4 Competition"
                />
              </div>
              <div className="car-info">
                <p className="car-brand">BMW</p> <h3>BMW M4 Competition</h3>
                <p className="car-price">₹1.53 Crore</p>
                <div className="car-actions">
                  <a href="#" className="edit-btn">
                    Edit
                  </a>{' '}
                  <a href="#" className="delete-btn">
                    Delete
                  </a>
                </div>
              </div>
            </div>
            {/* MERCEDES */}
            <div className="admin-car-card">
              <div className="car-image">
                <img
                  src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80"
                  alt="Mercedes Benz"
                />
              </div>
              <div className="car-info">
                <p className="car-brand">MERCEDES-BENZ</p> <h3>Mercedes-Benz AMG GT</h3>
                <p className="car-price">₹3.30 Crore</p>
                <div className="car-actions">
                  <a href="#" className="edit-btn">
                    Edit
                  </a>{' '}
                  <a href="#" className="delete-btn">
                    Delete
                  </a>
                </div>
              </div>
            </div>
            {/* MAHINDRA THAR */}
            <div className="admin-car-card">
              <div className="car-image">
                <img
                  src="https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=800&q=80"
                  alt="Mahindra Thar"
                />
              </div>
              <div className="car-info">
                <p className="car-brand">MAHINDRA</p> <h3>Mahindra Thar</h3>
                <p className="car-price">₹11.50 Lakh onwards</p>
                <div className="car-actions">
                  <a href="#" className="edit-btn">
                    Edit
                  </a>{' '}
                  <a href="#" className="delete-btn">
                    Delete
                  </a>
                </div>
              </div>
            </div>
            {/* HYUNDAI CRETA */}
            <div className="admin-car-card">
              <div className="car-image">
                <img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80"
                  alt="Hyundai Creta"
                />
              </div>
              <div className="car-info">
                <p className="car-brand">HYUNDAI</p> <h3>Hyundai Creta</h3>
                <p className="car-price">₹11.11 Lakh onwards</p>
                <div className="car-actions">
                  <a href="#" className="edit-btn">
                    Edit
                  </a>{' '}
                  <a href="#" className="delete-btn">
                    Delete
                  </a>
                </div>
              </div>
            </div>
            {/* TOYOTA FORTUNER */}
            <div className="admin-car-card">
              <div className="car-image">
                <img
                  src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80"
                  alt="Toyota Fortuner"
                />
              </div>
              <div className="car-info">
                <p className="car-brand">TOYOTA</p> <h3>Toyota Fortuner</h3>
                <p className="car-price">₹34.76 Lakh onwards</p>
                <div className="car-actions">
                  <a href="#" className="edit-btn">
                    Edit
                  </a>{' '}
                  <a href="#" className="delete-btn">
                    Delete
                  </a>
                </div>
              </div>
            </div>
            {/* AUDI RS7 */}
            <div className="admin-car-card">
              <div className="car-image">
                <img
                  src="https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&w=800&q=80"
                  alt="Audi RS7"
                />
              </div>
              <div className="car-info">
                <p className="car-brand">AUDI</p> <h3>Audi RS7</h3>
                <p className="car-price">₹2.23 Crore</p>
                <div className="car-actions">
                  <a href="#" className="edit-btn">
                    Edit
                  </a>{' '}
                  <a href="#" className="delete-btn">
                    Delete
                  </a>
                </div>
              </div>
            </div>
            {/* PORSCHE 911 */}
            <div className="admin-car-card">
              <div className="car-image">
                <img
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
                  alt="Porsche 911"
                />
              </div>
              <div className="car-info">
                <p className="car-brand">PORSCHE</p> <h3>Porsche 911</h3>
                <p className="car-price">₹1.99 Crore onwards</p>
                <div className="car-actions">
                  <a href="#" className="edit-btn">
                    Edit
                  </a>{' '}
                  <a href="#" className="delete-btn">
                    Delete
                  </a>
                </div>
              </div>
            </div>
            {/* TESLA MODEL S */}
            <div className="admin-car-card">
              <div className="car-image">
                <img
                  src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80"
                  alt="Tesla Model S"
                />
              </div>
              <div className="car-info">
                <p className="car-brand">TESLA</p> <h3>Tesla Model S</h3>
                <p className="car-price">Premium Electric Sedan</p>
                <div className="car-actions">
                  <a href="#" className="edit-btn">
                    Edit
                  </a>{' '}
                  <a href="#" className="delete-btn">
                    Delete
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
