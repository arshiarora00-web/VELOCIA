import React, { useEffect } from 'react';
import { loadLegacyScripts } from '../legacyLoader';
import '../styles/style.css';
export default function LoginPage() {
  useEffect(() => {
    let cancelled = false;
    loadLegacyScripts([{"inline": "\r\n\r\n\r\n        /* =========================================\r\n           SIGNUP\r\n           ========================================= */\r\n\r\n        document.getElementById(\"signupForm\").addEventListener(\"submit\", function(event) {\r\n\r\n            event.preventDefault();\r\n\r\n\r\n            let name = document.getElementById(\"signupName\").value;\r\n\r\n            let email = document.getElementById(\"signupEmail\").value;\r\n\r\n            let phone = document.getElementById(\"signupPhone\").value;\r\n\r\n            let password = document.getElementById(\"signupPassword\").value;\r\n\r\n\r\n            /* Get existing users */\r\n\r\n            let users = JSON.parse(localStorage.getItem(\"velociaUsers\")) || [];\r\n\r\n\r\n            /* Check if email already exists */\r\n\r\n            let userExists = false;\r\n\r\n\r\n            for (let i = 0; i < users.length; i++) {\r\n\r\n                if (users[i].email === email) {\r\n\r\n                    userExists = true;\r\n\r\n                }\r\n\r\n            }\r\n\r\n\r\n            if (userExists) {\r\n\r\n                alert(\"An account with this email already exists!\");\r\n\r\n                return;\r\n\r\n            }\r\n\r\n\r\n            /* Create new user */\r\n\r\n            let newUser = {\r\n\r\n                name: name,\r\n\r\n                email: email,\r\n\r\n                phone: phone,\r\n\r\n                password: password,\r\n\r\n                joinedDate: new Date().toLocaleDateString()\r\n\r\n            };\r\n\r\n\r\n            /* Save user */\r\n\r\n            users.push(newUser);\r\n\r\n\r\n            localStorage.setItem(\r\n                \"velociaUsers\",\r\n                JSON.stringify(users)\r\n            );\r\n\r\n\r\n            /* Current logged in user */\r\n\r\n            alert(\"Account created successfully! Please log in to continue.\");\r\n\r\n            document.getElementById(\"signupForm\").reset();\r\n\r\n            window.location.hash = \"login\";\r\n\r\n        });\r\n\r\n\r\n\r\n        /* LOGIN */\r\n\r\n        document.getElementById(\"loginForm\").addEventListener(\"submit\", function(event) {\r\n\r\n            event.preventDefault();\r\n\r\n\r\n            let email = document.getElementById(\"loginEmail\").value;\r\n\r\n            let password = document.getElementById(\"loginPassword\").value;\r\n\r\n\r\n            /* ADMIN LOGIN */\r\n\r\n            if (\r\n                email === \"admin@velocia.com\" &&\r\n                password === \"velocia@123\"\r\n            ) {\r\n\r\n                window.location.href = \"admin-dashboard.html\";\r\n\r\n                return;\r\n\r\n            }\r\n\r\n\r\n            /* NORMAL USER LOGIN */\r\n\r\n            let users = JSON.parse(\r\n                localStorage.getItem(\"velociaUsers\")\r\n            ) || [];\r\n\r\n\r\n            let foundUser = null;\r\n\r\n\r\n            for (let i = 0; i < users.length; i++) {\r\n\r\n                if (\r\n                    users[i].email === email &&\r\n                    users[i].password === password\r\n                ) {\r\n\r\n                    foundUser = users[i];\r\n\r\n                }\r\n\r\n            }\r\n\r\n\r\n            if (foundUser !== null) {\r\n\r\n                localStorage.setItem(\r\n                    \"currentUser\",\r\n                    JSON.stringify(foundUser)\r\n                );\r\n\r\n\r\n                alert(\"Login successful!\");\r\n\r\n\r\n                window.location.href = \"index.html\";\r\n\r\n            }\r\n\r\n            else {\r\n\r\n                alert(\"Invalid email or password!\");\r\n\r\n            }\r\n\r\n        });\r\n\r\n\r\n    "}]).catch(error => console.error('Page scripts failed:', error));
    return () => { cancelled = true; };
  }, []);
  return (<>
 
{/*  ================= TOP BAR =================  */}
 
<div className="auth-topbar"> <a href="index.html" className="logo">
            VELO<span>CIA</span> </a> <a href="index.html" className="back-home">
            ← Back to Home
        </a> </div>
 
{/*  ================= MAIN PAGE =================  */}
 
<div className="auth-page"> {/*  ================= LEFT SIDE IMAGE =================  */} <div className="auth-image"> <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80" alt="Luxury Car" /> <div className="image-overlay"> <h1>Your Dream Car Is One Click Away.</h1> <p>
                    Explore premium cars, compare your favourites
                    and find the perfect ride with VELOCIA.
                </p> </div> </div> {/*  ================= RIGHT SIDE FORMS =================  */} <div className="auth-form-section"> {/*  ================= LOGIN FORM =================  */} <div className="form-box" id="login"> <h2>Welcome Back</h2> <p className="form-subtitle">
                    Log in to continue your journey.
                </p> <form id="loginForm"> <label>Email Address</label> <input type="email" id="loginEmail" placeholder="you@example.com" required={true} /> <label>Password</label> <input type="password" id="loginPassword" placeholder="Enter your password" required={true} /> <div className="remember-row"> <label className="checkbox-label"> <input type="checkbox" />

                            Remember me

                        </label> <a href="#">
                            Forgot Password?
                        </a> </div> <button type="submit" className="auth-button">

                        LOG IN

                    </button> </form> <p className="switch-form">

                    Don't have an account?

                    <a href="#signup">
                        Sign Up
                    </a> </p> </div> {/*  ================= SIGNUP FORM =================  */} <div className="form-box signup-box" id="signup"> <h2>Create Account</h2> <p className="form-subtitle">

                    Join VELOCIA and find your dream car.

                </p> <form id="signupForm"> <label>Full Name</label> <input type="text" id="signupName" placeholder="Enter your full name" required={true} /> <label>Email Address</label> <input type="email" id="signupEmail" placeholder="Enter your email" required={true} /> <label>Phone Number</label> <input type="tel" id="signupPhone" placeholder="Enter your phone number" required={true} /> <label>Create Password</label> <input type="password" id="signupPassword" placeholder="Minimum 6 characters" minlength="6" required={true} /> <button type="submit" className="auth-button">

                        CREATE ACCOUNT

                    </button> </form> <p className="switch-form">

                    Already have an account?

                    <a href="#login">
                        Log In
                    </a> </p> </div> </div> </div>
 
{/*  ================= JAVASCRIPT =================  */}
 

 
  </>);
}
