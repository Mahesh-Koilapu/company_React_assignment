import React, { useState } from "react";
import "./ContactUs.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <main className="contact-us">
      <div className="container">
        <h1 className="contact-us__title">Contact Us</h1>
        <p className="contact-us__subtitle">
          We'd love to hear from you. Get in touch with our team.
        </p>

        <div className="contact-us__content">
          {/* Contact Information */}
          <section className="contact-us__info">
            <h2>Get in Touch</h2>

            <div className="contact-us__item">
              <h3>📍 Address</h3>
              <p>123 Lumina Street<br />Tech City, TC 12345<br />United States</p>
            </div>

            <div className="contact-us__item">
              <h3>📞 Phone</h3>
              <p>+1 (555) 123-4567<br />Monday - Friday: 9AM - 6PM EST</p>
            </div>

            <div className="contact-us__item">
              <h3>📧 Email</h3>
              <p>support@luminastore.com<br />info@luminastore.com</p>
            </div>

            <div className="contact-us__item">
              <h3>🌐 Social Media</h3>
              <p>Follow us on social media for updates and promotions:</p>
              <div className="contact-us__social">
                <a href="#facebook" aria-label="Facebook">Facebook</a>
                <a href="#twitter" aria-label="Twitter">Twitter</a>
                <a href="#instagram" aria-label="Instagram">Instagram</a>
                <a href="#linkedin" aria-label="LinkedIn">LinkedIn</a>
              </div>
            </div>
          </section>

          {/* Contact Form */}
          <section className="contact-us__form-section">
            <h2>Send us a Message</h2>

            {submitted && (
              <div className="contact-us__success-message">
                ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-us__form">
              <div className="contact-us__form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="contact-us__form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="contact-us__form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className="contact-us__form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                />
              </div>

              <div className="contact-us__form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-us__btn">
                Send Message
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
};

export default ContactUs;
