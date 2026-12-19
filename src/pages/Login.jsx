import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ADMIN = { email: 'admin@velocia.com', password: 'velocia@123' };

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem('velociaUsers')) || [];
  } catch {
    return [];
  }
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [login, setLogin] = useState({ email: '', password: '' });
  const [signup, setSignup] = useState({ name: '', email: '', phone: '', password: '' });
  const [loginMessage, setLoginMessage] = useState(null);
  const [signupMessage, setSignupMessage] = useState(null);

  const handleLogin = (event) => {
    event.preventDefault();

    if (login.email === ADMIN.email && login.password === ADMIN.password) {
      navigate('/admin-dashboard');
      return;
    }

    const user = readUsers().find((u) => u.email === login.email && u.password === login.password);
    if (!user) {
      setLoginMessage({ type: 'error', text: 'Invalid email or password!' });
      return;
    }

    localStorage.setItem('currentUser', JSON.stringify(user));
    navigate('/');
  };

  const handleSignup = (event) => {
    event.preventDefault();

    const users = readUsers();
    if (users.some((u) => u.email === signup.email)) {
      setSignupMessage({ type: 'error', text: 'An account with this email already exists!' });
      return;
    }

    users.push({ ...signup, joinedDate: new Date().toLocaleDateString() });
    localStorage.setItem('velociaUsers', JSON.stringify(users));

    setSignup({ name: '', email: '', phone: '', password: '' });
    setSignupMessage({
      type: 'success',
      text: 'Account created successfully! Please log in to continue.',
    });
    document.getElementById('login')?.scrollIntoView({ behavior: 'smooth' });
  };

  const updateLogin = (field) => (e) => setLogin({ ...login, [field]: e.target.value });
  const updateSignup = (field) => (e) => setSignup({ ...signup, [field]: e.target.value });

  return (
    <div className="auth-page">
      <div className="auth-image">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"
          alt="Luxury Car"
        />
        <div className="image-overlay">
          <h1>Your Dream Car Is One Click Away.</h1>
          <p>
            Explore premium cars, compare your favourites and find the perfect ride with VELOCIA.
          </p>
        </div>
      </div>

      <div className="auth-form-section">
        <div className="form-box" id="login">
          <h2>Welcome Back</h2>
          <p className="form-subtitle">Log in to continue your journey.</p>

          <form onSubmit={handleLogin}>
            <label htmlFor="loginEmail">Email Address</label>
            <input
              type="email"
              id="loginEmail"
              placeholder="you@example.com"
              value={login.email}
              onChange={updateLogin('email')}
              required
            />

            <label htmlFor="loginPassword">Password</label>
            <input
              type="password"
              id="loginPassword"
              placeholder="Enter your password"
              value={login.password}
              onChange={updateLogin('password')}
              required
            />

            <div className="remember-row">
              <label className="checkbox-label">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#login">Forgot Password?</a>
            </div>

            {loginMessage && (
              <p className={`auth-message ${loginMessage.type}`}>{loginMessage.text}</p>
            )}

            <button type="submit" className="auth-button">
              LOG IN
            </button>
          </form>

          <p className="switch-form">
            Don't have an account? <a href="#signup">Sign Up</a>
          </p>
        </div>

        <div className="form-box signup-box" id="signup">
          <h2>Create Account</h2>
          <p className="form-subtitle">Join VELOCIA and find your dream car.</p>

          <form onSubmit={handleSignup}>
            <label htmlFor="signupName">Full Name</label>
            <input
              type="text"
              id="signupName"
              placeholder="Enter your full name"
              value={signup.name}
              onChange={updateSignup('name')}
              required
            />

            <label htmlFor="signupEmail">Email Address</label>
            <input
              type="email"
              id="signupEmail"
              placeholder="Enter your email"
              value={signup.email}
              onChange={updateSignup('email')}
              required
            />

            <label htmlFor="signupPhone">Phone Number</label>
            <input
              type="tel"
              id="signupPhone"
              placeholder="Enter your phone number"
              value={signup.phone}
              onChange={updateSignup('phone')}
              required
            />

            <label htmlFor="signupPassword">Create Password</label>
            <input
              type="password"
              id="signupPassword"
              placeholder="Minimum 6 characters"
              minLength={6}
              value={signup.password}
              onChange={updateSignup('password')}
              required
            />

            {signupMessage && (
              <p className={`auth-message ${signupMessage.type}`}>{signupMessage.text}</p>
            )}

            <button type="submit" className="auth-button">
              CREATE ACCOUNT
            </button>
          </form>

          <p className="switch-form">
            Already have an account? <a href="#login">Log In</a>
          </p>
        </div>
      </div>
    </div>
  );
}
