import React, { useState } from 'react';
import '../styles/style.css';

// QUIZ QUESTIONS
const questions = [
  {
    title: 'What is your budget?',
    subtitle: 'Choose the range you are comfortable with.',
    key: 'budget',
    options: [
      { label: 'Under ₹20 Lakh', value: 'under20' },
      { label: '₹20–60 Lakh', value: '20to60' },
      { label: '₹60 Lakh–₹1.5 Crore', value: '60to150' },
      { label: 'Above ₹1.5 Crore', value: 'above150' },
      { label: 'No fixed budget', value: 'any' }
    ]
  },
  {
    title: 'Which car style do you prefer?',
    subtitle: 'Think about the kind of car you enjoy driving.',
    key: 'type',
    options: [
      { label: 'SUV — bold and versatile', value: 'SUV' },
      { label: 'Sedan — elegant and comfortable', value: 'Sedan' },
      { label: 'Sports — thrilling and fast', value: 'Sports' },
      { label: 'Any body type', value: 'Any' }
    ]
  },
  {
    title: 'What matters most to you?',
    subtitle: 'Pick the quality you value the most.',
    key: 'priority',
    options: [
      { label: 'Performance & speed', value: 'performance' },
      { label: 'Luxury & comfort', value: 'luxury' },
      { label: 'Adventure & road presence', value: 'adventure' },
      { label: 'Everyday practicality', value: 'practical' }
    ]
  },
  {
    title: 'Which fuel type would you choose?',
    subtitle: 'There is no wrong answer.',
    key: 'fuel',
    options: [
      { label: 'Petrol', value: 'Petrol' },
      { label: 'Diesel', value: 'Diesel' },
      { label: 'Electric', value: 'Electric' },
      { label: 'No preference', value: 'Any' }
    ]
  },
  {
    title: 'How do you see yourself driving?',
    subtitle: 'Choose the description closest to your lifestyle.',
    key: 'drive',
    options: [
      { label: 'City drives and daily use', value: 'city' },
      { label: 'Long trips and family journeys', value: 'family' },
      { label: 'Off-road trips and adventure', value: 'offroad' },
      { label: 'Exciting and sporty drives', value: 'sporty' }
    ]
  }
];

// AVAILABLE CARS ON VELOCIA
const cars = [
  {
    name: 'BMW M4',
    price: 15300,
    fuel: 'Petrol',
    type: 'Sports',
    hp: '510 HP',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80',
    page: 'car-details.html',
    tags: ['performance', 'sporty'],
    budget: 'above150'
  },
  {
    name: 'Mercedes-Benz C-Class',
    price: 59.4,
    fuel: 'Petrol',
    type: 'Sedan',
    hp: '204 HP',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80',
    page: 'mercedes-c-class.html',
    tags: ['luxury', 'city', 'family'],
    budget: '20to60'
  },
  {
    name: 'Porsche 911',
    price: 19900,
    fuel: 'Petrol',
    type: 'Sports',
    hp: '385 HP',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
    page: 'porsche-911.html',
    tags: ['performance', 'sporty'],
    budget: 'above150'
  },
  {
    name: 'Audi RS7 Sportback',
    price: 22300,
    fuel: 'Petrol',
    type: 'Sedan',
    hp: '630 HP',
    image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=900&q=80',
    page: 'audi-rs7.html',
    tags: ['performance', 'luxury', 'sporty'],
    budget: 'above150'
  },
  {
    name: 'Tesla Model S',
    price: 15000,
    fuel: 'Electric',
    type: 'Sedan',
    hp: '670 HP',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80',
    page: 'tesla-model-s.html',
    tags: ['performance', 'practical', 'city'],
    budget: '60to150'
  },
  {
    name: 'Mahindra Thar',
    price: 11.5,
    fuel: 'Diesel',
    type: 'SUV',
    hp: '150 HP',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80',
    page: 'mahindra-thar.html',
    tags: ['adventure', 'offroad'],
    budget: 'under20'
  },
  {
    name: 'Hyundai Creta',
    price: 11.11,
    fuel: 'Petrol',
    type: 'SUV',
    hp: '160 HP',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80',
    page: 'hyundai-creta.html',
    tags: ['practical', 'city', 'family'],
    budget: 'under20'
  },
  {
    name: 'Toyota Fortuner',
    price: 35,
    fuel: 'Diesel',
    type: 'SUV',
    hp: '204 HP',
    image: 'https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=900&q=80',
    page: 'toyota-fortuner.html',
    tags: ['adventure', 'family', 'offroad'],
    budget: '20to60'
  }
];

// MATCHING LOGIC
function getMatches(answers) {
  let availableCars = cars;

  // STRICT BUDGET FILTER
  if (answers.budget !== 'any') {
    availableCars = availableCars.filter(
      car => car.budget === answers.budget
    );
  }

  // STRICT FUEL FILTER
  if (answers.fuel !== 'Any') {
    availableCars = availableCars.filter(
      car => car.fuel === answers.fuel
    );
  }

  // MATCHING SCORE
  return availableCars.map(car => {
    let score = 0;
    if (answers.type === 'Any' || answers.type === car.type) {
      score += 3;
    }
    if (car.tags.includes(answers.priority)) {
      score += 3;
    }
    if (car.tags.includes(answers.drive)) {
      score += 2;
    }
    return { ...car, score };
  }).sort((a, b) => b.score - a.score).slice(0, 3);
}

// WHY THIS CAR MATCHES
function getMatchReason(car, answers) {
  let reasons = [];
  if (answers.budget !== 'any') {
    reasons.push('Fits your selected budget');
  }
  if (answers.fuel !== 'Any') {
    reasons.push(`${car.fuel} matches your fuel preference`);
  }
  if (answers.type !== 'Any' && answers.type === car.type) {
    reasons.push('Matches your preferred car style');
  }
  if (car.tags.includes(answers.priority)) {
    reasons.push('Matches your main priority');
  }
  if (car.tags.includes(answers.drive)) {
    reasons.push('Suits your driving style');
  }
  return reasons.slice(0, 3).join(' · ');
}

// MAIN COMPONENT
export default function CarFinderPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const question = questions[step];

  // SELECT ANSWER
  function chooseAnswer(value) {
    setAnswers({ ...answers, [question.key]: value });
  }

  // GO TO NEXT QUESTION
  function nextQuestion() {
    if (!answers[question.key]) return;
    if (step === questions.length - 1) {
      setShowResults(true);
    } else {
      setStep(step + 1);
    }
  }

  // RESTART QUIZ
  function restartQuiz() {
    setStep(0);
    setAnswers({});
    setShowResults(false);
  }
  const matches = showResults ? getMatches(answers) : [];
  return (
    <>

      {/* NAVBAR */}
      <div className="navbar">
        <div className="container navbar-inner">
          <a href="index.html" className="logo">
            VELO<span>CIA</span>
          </a>
          <div className="nav-links">
            <a href="index.html">Home</a>
            <a href="cars.html">Explore Cars</a>
            <a href="car-finder.html" className="car-finder-nav-active">
              Car Finder
            </a>
          </div>
          <a href="test-drive.html" className="btn btn-primary desktop-only">
            Book a Test Drive
          </a>
        </div>
      </div>

      {/* QUIZ SECTION */}
      <main className="car-finder-page">
        <div className="car-finder-heading">
          <p className="car-finder-eyebrow">
            THE VELOCIA EXPERIENCE
          </p>
          <h1>
            Find the car that <span>feels like you.</span>
          </h1>
          <p>
            Five quick questions. A shortlist made around your preferences.
          </p>
        </div>
        {!showResults ? (
          <section className="car-finder-quiz">

            {/* PROGRESS */}
            <div className="car-finder-progress-row">
              <span>
                QUESTION {step + 1} OF {questions.length}
              </span>
              <span>
                {Math.round(((step + 1) / questions.length) * 100)}%
              </span>
            </div>
            <div className="car-finder-progress">
              <span
                style={{
                  width: `${((step + 1) / questions.length) * 100}%`
                }}
              />
            </div>

            {/* QUESTION */}
            <h2>{question.title}</h2>
            <p className="car-finder-question-subtitle">
              {question.subtitle}
            </p>

            {/* OPTIONS */}
            <div className="car-finder-options">
              {question.options.map(option => (
                <button
                  type="button"
                  key={option.value}
                  className={
                    answers[question.key] === option.value
                      ? 'car-finder-option selected'
                      : 'car-finder-option'
                  }
                  onClick={() => chooseAnswer(option.value)}
                >
                  <span>{option.label}</span>
                  <span className="car-finder-option-check">
                    ✓
                  </span>
                </button>
              ))}
            </div>

            {/* BUTTONS */}
            <div className="car-finder-controls">
              <button
                type="button"
                className="car-finder-back"
                onClick={() => setStep(step - 1)}
                disabled={step === 0}
              >
                ← Back
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={nextQuestion}
                disabled={!answers[question.key]}
              >
                {step === questions.length - 1
                  ? 'See My Matches →'
                  : 'Next Question →'}
              </button>
            </div>
          </section>
        ) : (

          /* RESULTS SECTION */
          <section className="car-finder-results">
            <p className="car-finder-eyebrow">
              YOUR VELOCIA SHORTLIST
            </p>
            <h2>
              These rides match your vibe.
            </h2>
            <p className="car-finder-results-intro">
              Based on your answers, here are your closest matches from our collection.
            </p>
            <div className="car-finder-result-grid">
              {matches.map((car, index) => (
                <article
                  className="car-finder-result-card"
                  key={car.name}
                >
                  <div className="car-finder-result-image">
                    <img src={car.image} alt={car.name} />
                    <span>
                      {index === 0
                        ? 'BEST MATCH'
                        : `MATCH ${index + 1}`}
                    </span>
                  </div>
                  <div className="car-finder-result-info">
                    <p>
                      {car.type} · {car.fuel}
                    </p>
                    <h3>{car.name}</h3>
                    <div className="car-finder-result-specs">
                      <span>{car.hp}</span>
                      <span>
                        {car.price >= 100
                          ? `₹${(car.price / 10000).toFixed(2)} Crore`
                          : `₹${car.price} Lakh`}
                      </span>
                    </div>
                    <p className="car-finder-match-reason">
                        {getMatchReason(car, answers)}
                    </p>
                    <a href={car.page} className="btn btn-primary">
                      Explore This Car →
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <button
              type="button"
              className="car-finder-restart"
              onClick={restartQuiz}
            >
              ↻ Retake Quiz
            </button>
          </section>
        )}
      </main>
    </>
  );
}