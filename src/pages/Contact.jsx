export default function ContactPage() {
  return (
    <>
      {/* HERO */}

      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>
            Get In <span>Touch</span>
          </h1>
          <p>
            Have a question about VELOCIA or need help finding your perfect car? We'd love to hear
            from you.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section className="contact-section">
        {/* LEFT SIDE */}
        <div className="contact-info">
          <h2>
            Let's Start a <span>Conversation</span>
          </h2>
          <p>
            Whether you have questions about our platform, need help exploring cars or simply want
            to share your feedback, our team is here to help.
          </p>
          <div className="contact-details">
            <div className="contact-card">
              <div className="contact-icon">✉️</div>
              <div>
                <h3>Email Us</h3> <p>support@velocia.com</p>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Call Us</h3> <p>+91 98765 43210</p>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Visit Us</h3> <p>Punjab, India</p>
              </div>
            </div>
          </div>
        </div>
        {/* RIGHT SIDE FORM */}
        <div className="contact-form-container">
          <h2>Send Us a Message</h2> <p>Fill in the form below and we'll get back to you soon.</p>
          <form className="contact-form">
            <div className="form-row">
              <div className="input-group">
                <label>Full Name</label>{' '}
                <input type="text" placeholder="Enter your name" required={true} />
              </div>
              <div className="input-group">
                <label>Email Address</label>{' '}
                <input type="email" placeholder="you@example.com" required={true} />
              </div>
            </div>
            <div className="input-group">
              <label>Subject</label>{' '}
              <input type="text" placeholder="What is your message about?" required={true} />
            </div>
            <div className="input-group">
              <label>Message</label>{' '}
              <textarea placeholder="Write your message here..." required={true}></textarea>
            </div>

            <button type="submit" className="contact-submit-btn">
              SEND MESSAGE
            </button>
          </form>
        </div>
      </section>

      {/* WORKING HOURS */}

      <section className="working-hours">
        <div className="working-hours-box">
          <h2>Working Hours</h2>
          <div className="hours-grid">
            <div className="hour-card">
              <h3>Monday - Friday</h3> <p>9:00 AM - 6:00 PM</p>
            </div>
            <div className="hour-card">
              <h3>Saturday</h3> <p>10:00 AM - 4:00 PM</p>
            </div>
            <div className="hour-card">
              <h3>Sunday</h3> <p>Closed</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
