
import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = "12.1.2004monika@gmail.com";

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=YOUR_EMAIL@gmail.com&su=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
  `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
)}`;

window.open(gmailUrl, "_blank");
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h2>Let's Work <strong>Together</strong></h2>
          <p>
            Have an opportunity or project in mind?
            I'd love to hear from you.
          </p>
        </div>

        <div className="contact-content">

          {/* Contact Information */}

          <div className="contact-info">

            <h3>Let's connect</h3>

            <p className="contact-intro">
              I'm open to Java Developer and MERN Stack
              Developer opportunities. Feel free to reach out!
            </p>

            <div className="contact-info-item">
              <div className="contact-icon">✉</div>
              <div>
                <span>Email</span>
                <p>12.1.2004monika@gmail.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">⌖</div>
              <div>
                <span>Location</span>
                <p>Dindigul, Tamil Nadu, India</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">⌘</div>
              <div>
                <span>GitHub</span>
                <a
                  href="https://github.com/monirajemdran"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/monirajemdran
                </a>
              </div>
            </div>

            

            <a
              className="whatsapp-button"
              href="https://wa.me/8110086921"
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp ↗
            </a>

          </div>

          {/* Contact Form */}

          <form className="contact-form" onSubmit={handleSubmit}>

            <h3>Send me a message</h3>

            <div className="contact-input-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Your Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Message</label>
              <textarea
                name="message"
                placeholder="Write your message..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message <span>➤</span>
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
