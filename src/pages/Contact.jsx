import { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, MessageCircle } from 'lucide-react';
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
    // Simulate sending an email
    alert("Thank you for your message. We will get back to you shortly.");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container text-center">
          <h1>Contact Us</h1>
          <p className="text-muted">We are here to assist you with any inquiries or bespoke orders.</p>
        </div>
      </div>

      <div className="container section pt-0">
        <div className="grid grid-cols-2 contact-layout">
          
          {/* Contact Info */}
          <div className="contact-info-section">
            <h2>Get In Touch</h2>
            <p className="contact-intro">Whether you require assistance with an existing order, wish to discuss a custom caftan, or simply have a question, our dedicated team is at your service.</p>
            
            <div className="info-blocks">
              <div className="info-block">
                <MapPin size={24} className="info-icon" />
                <div>
                  <h3>Our Atelier</h3>
                  <p>hay al WifaQ<br/>AGADIR, 80000<br/>Morocco</p>
                </div>
              </div>

              <div className="info-block">
                <Phone size={24} className="info-icon" />
                <div>
                  <h3>Phone / WhatsApp</h3>
                  <p>+212 618 011 767<br/>Mon-Sat: 10am - 7pm (GMT+1)</p>
                  <a href="https://wa.me/212618011767" className="btn btn-whatsapp sm-btn" target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} /> Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="info-block">
                <Mail size={24} className="info-icon" />
                <div>
                  <h3>Email</h3>
                  <p>noureddineelfaqir9@gmail.com<br/>noureddineelfaqir9@gmail.com</p>
                </div>
              </div>
              
              <div className="info-block">
                <Instagram size={24} className="info-icon" />
                <div>
                  <h3>Social Media</h3>
                  <a href="https://www.instagram.com/zineb_bouzekri_couture/" className="social-link" target="_blank" rel="noopener noreferrer">@zineb_bouzekri_couture</a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <h2>Send a Message</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select 
                  id="subject" 
                  name="subject" 
                  value={formData.subject} 
                  onChange={handleChange} 
                  className="form-control"
                >
                  <option value="">Select a Subject</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Custom Order">Custom Order / Bespoke</option>
                  <option value="Press">Press & Media</option>
                  <option value="Wholesale">Wholesale</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="6" 
                  value={formData.message} 
                  onChange={handleChange} 
                  required 
                  className="form-control"
                ></textarea>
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
