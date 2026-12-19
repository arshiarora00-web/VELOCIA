import { Link } from 'react-router-dom';
import usePageScripts from '../hooks/usePageScripts.js';

export default function ComparePage() {
  usePageScripts(['compare']);
  return (
    <>
      {/* HERO SECTION */}

      <section className="compare-hero">
        <p className="hero-label">COMPARE BEFORE YOU DRIVE</p>
        <h1>
          Find The <span>Perfect Car</span>
        </h1>
        <p className="compare-hero-description">
          Compare two cars side by side and discover which one is the perfect choice for you.
        </p>
      </section>

      {/* COMPARE SECTION */}

      <section className="compare-section">
        <div className="compare-heading">
          <h2 id="compare-title">Compare Your Cars</h2>
          <p>Select two different cars to compare their specifications.</p>
        </div>
        {/* CAR SELECTION */}
        <div className="compare-selection">
          <div className="selected-car">
            <label htmlFor="car1">Select First Car</label>{' '}
            <select id="car1">
              <option value="bmw">BMW M4 Competition</option>
              <option value="porsche">Porsche 911</option>
              <option value="audi">Audi RS7 Sportback</option>
            </select>
            <div id="car1-details"></div>
          </div>
          <div className="selected-car">
            <label htmlFor="car2">Select Second Car</label>{' '}
            <select id="car2">
              <option value="porsche">Porsche 911</option>
              <option value="bmw">BMW M4 Competition</option>
              <option value="audi">Audi RS7 Sportback</option>
            </select>
            <div id="car2-details"></div>
          </div>
        </div>
        {/* COMPARISON TABLE */}
        <table className="comparison-table">
          <tbody>
            <tr>
              <th>Specification</th>
              <th id="car1-name">BMW M4 Competition</th>
              <th id="car2-name">Porsche 911</th>
            </tr>
            <tr>
              <td>Price</td>
              <td id="car1-price"></td>
              <td id="car2-price"></td>
            </tr>
            <tr>
              <td>Engine</td>
              <td id="car1-engine"></td>
              <td id="car2-engine"></td>
            </tr>
            <tr>
              <td>Horsepower</td>
              <td id="car1-hp"></td>
              <td id="car2-hp"></td>
            </tr>
            <tr>
              <td>Fuel Type</td>
              <td id="car1-fuel"></td>
              <td id="car2-fuel"></td>
            </tr>
            <tr>
              <td>Transmission</td>
              <td id="car1-transmission"></td>
              <td id="car2-transmission"></td>
            </tr>
            <tr>
              <td>Top Speed</td>
              <td id="car1-speed"></td>
              <td id="car2-speed"></td>
            </tr>
          </tbody>
        </table>
        {/* SUMMARY */}
        <div className="comparison-summary">
          <h2>
            Which Car Should You <span>Choose?</span>
          </h2>
          <p id="comparison-result">
            Select two cars to see their specifications and compare them.
          </p>
          <div className="compare-buttons">
            <Link to="/cars" className="primary-compare-btn">
              Explore More Cars
            </Link>{' '}
            <Link to="/" className="secondary-compare-btn">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
