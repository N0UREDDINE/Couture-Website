import { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, MessageCircle, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message. We will get back to you shortly.");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">

      {/* Page Header */}
      <div className="page-header">
        <div className="container text-center">
          <h1>Contact Us</h1>
          <p className="text-muted">We'd love to hear from you. Reach out for orders, questions, or collaborations.</p>
        </div>
      </div>

      <div className="container section">
        <div className="contact-wrapper">

          {/* Info Cards Row */}
          <div className="contact-info-grid">
            <div className="contact-info-card">
              <MapPin size={22} className="contact-card-icon" />
              <div>
                <h4>Our Atelier</h4>
                <p>Hay Al Wifaq<br />Agadir 80000, Morocco</p>
              </div>
            </div>
            <div className="contact-info-card">
              <Phone size={22} className="contact-card-icon" />
              <div>
                <h4>Phone & WhatsApp</h4>
                <p>+212 618 011 767</p>
                <a href="https://wa.me/212618011767" className="btn btn-whatsapp sm-btn" target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={15} /> Chat on WhatsApp
                </a>
              </div>
            </div>
            <div className="contact-info-card">
              <Clock size={22} className="contact-card-icon" />
              <div>
                <h4>Working Hours</h4>
                <p>Mon – Sat: 10am – 7pm<br />(GMT+1)</p>
              </div>
            </div>
            <div className="contact-info-card">
              <Mail size={22} className="contact-card-icon" />
              <div>
                <h4>Email</h4>
                <p><a href="mailto:noureddineelfaqir9@gmail.com" className="contact-email-link">noureddineelfaqir9@gmail.com</a></p>
              </div>
            </div>
            <div className="contact-info-card">
              <Instagram size={22} className="contact-card-icon" />
              <div>
                <h4>Instagram</h4>
                <p><a href="https://www.instagram.com/zineb_bouzekri_couture/" className="contact-email-link" target="_blank" rel="noopener noreferrer">@zineb_bouzekri_couture</a></p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="contact-divider">
            <span>Send Us a Message</span>
          </div>

          {/* Form */}
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="form-control" placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="form-control" placeholder="your@email.com" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select id="subject" name="subject" value={formData.subject} onChange={handleChange} className="form-control">
                  <option value="">Select a Subject</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Custom Order">Custom Order / Bespoke</option>
                  <option value="Rental">Rental Inquiry</option>
                  <option value="Press">Press & Media</option>
                  <option value="Wholesale">Wholesale</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required className="form-control" placeholder="Tell us how we can help…"></textarea>
              </div>

              <button type="submit" className="btn btn-primary form-submit-btn">Send Message</button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
