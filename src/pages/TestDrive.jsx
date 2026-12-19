import usePageScripts from '../hooks/usePageScripts.js';

export default function TestDrivePage() {
  usePageScripts(['test-drive-form']);
  return (
    <>
      {/* HERO */}

      <section className="td-hero">
        <div className="td-hero-content">
          <p>BOOK NOW</p>
          <h1>
            Book a <span>Test Drive</span>
          </h1>
          <p>
            Tell us your preferred car and time — our nearest showroom will confirm your slot within
            24 hours.
          </p>
        </div>
      </section>

      {/* FORM */}

      <section className="td-section">
        <div className="td-card">
          <h2>Test Drive Details</h2> <p>All fields marked are required to confirm your booking.</p>
          <form>
            <div className="td-row">
              <div className="form-group">
                <label htmlFor="tdName">Full name</label>{' '}
                <input type="text" id="tdName" placeholder="Your full name" />
              </div>
              <div className="form-group">
                <label htmlFor="tdPhone">Phone number</label>{' '}
                <input type="tel" id="tdPhone" placeholder="+91 12345 67890" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="tdEmail">Email address</label>{' '}
              <input type="email" id="tdEmail" placeholder="you@example.com" />
            </div>
            <div className="td-row">
              <div className="form-group">
                <label htmlFor="tdCar">Preferred car</label>{' '}
                <select id="tdCar">
                  <option value="">Select a car</option> <option>Audi RS7</option>
                  <option>Hyundai Creta</option> <option>Mahindra Thar</option>
                  <option>Mercedes C-Class</option> <option>Porsche 911</option>
                  <option>Tesla Model S</option> <option>Toyota Fortuner</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="tdCity">Nearest showroom</label>{' '}
                <select id="tdCity">
                  <option value="">Select a city</option> <option>Delhi NCR</option>
                  <option>Mumbai</option> <option>Bengaluru</option> <option>Chandigarh</option>
                  <option>Pune</option>
                </select>
              </div>
            </div>
            <div className="td-row">
              <div className="form-group">
                <label htmlFor="tdDate">Preferred date</label> <input type="date" id="tdDate" />
              </div>
              <div className="form-group">
                <label htmlFor="tdTime">Preferred time</label> <input type="time" id="tdTime" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="tdMessage">Anything else we should know?</label>{' '}
              <input type="text" id="tdMessage" placeholder="Optional message" />
            </div>

            <button type="submit" className="btn btn-primary auth-submit">
              Confirm Test Drive
            </button>
            <p className="td-note">
              This is a static demo form — it doesn't send data anywhere yet. Hooking it up to a
              real booking system needs a backend or JavaScript.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
