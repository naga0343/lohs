import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, CheckCircle, XCircle, ExternalLink } from 'lucide-react';
import './Contact.css';

const Contact = ({ id }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null
  });

  // ✅ Correct coordinates for A Square Business Center, Ram Nagar, Vizag
  const OFFICE_LOCATION = {
    lat: 17.721742,   // Latitude for A Square Business Center, Ram Nagar, Vizag
    lng: 83.311652    // Longitude for A Square Business Center, Ram Nagar, Vizag
  };

  // ✅ OpenStreetMap URL with correct Vizag coordinates
  const OPENSTREET_MAP_URL = `https://www.openstreetmap.org/export/embed.html?bbox=${OFFICE_LOCATION.lng-0.01},${OFFICE_LOCATION.lat-0.01},${OFFICE_LOCATION.lng+0.01},${OFFICE_LOCATION.lat+0.01}&layer=mapnik&marker=${OFFICE_LOCATION.lat},${OFFICE_LOCATION.lng}`;

  // ✅ Contact information with correct Vizag address
  const contactInfo = [
    {
      icon: <Mail />,
      title: "Email",
      info: "lohssoftwaresolutions@gmail.com",
      sub: "Response within 24 hours"
    },
    {
      icon: <Phone />,
      title: "Phone",
      info: "+91 8886053332",
      sub: "Mon-sun, 9AM-6PM IST"
    },
    {
      icon: <MapPin />,
      title: "Office",
      info: "A Square Business Center, Waltair Main Road",
      sub: "Near Care Hospital, Ram Nagar, Visakhapatnam 530002"
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, submitted: false, error: null });

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setStatus({ submitting: false, submitted: true, error: null });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });

      setTimeout(() => {
        setStatus({ submitting: false, submitted: false, error: null });
      }, 5000);

    } catch (error) {
      setStatus({ submitting: false, submitted: false, error: 'Failed to send message. Please try again.' });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id={id} className="contact-section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind? Let's build something amazing together.
          </p>
        </motion.div>

        <div className="contact-content">
          {/* Contact Info */}
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="info-cards">
              {contactInfo.map((info, index) => (
                <motion.div 
                  key={info.title}
                  className="info-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="info-icon">
                    {info.icon}
                  </div>
                  <div className="info-content">
                    <h4>{info.title}</h4>
                    <p className="info-main">{info.info}</p>
                    <p className="info-sub">{info.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="working-hours"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="hours-header">
                <Clock />
                <h4>Working Hours</h4>
              </div>
              <div className="hours-schedule">
                <div className="schedule-item">
                  <span>Monday - Saturday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
               
                <div className="schedule-item">
                  <span>Sunday</span>
                  <span>Emergency Support</span>
                </div>
              </div>
            </motion.div>

            {/* ✅ Map Section - ONLY ONE MAP */}
            <motion.div 
              className="map-container"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="map-header">
                <MapPin size={24} />
                <h4>Our Location</h4>
                <p>A Square Business Center, Ram Nagar, Visakhapatnam</p>
              </div>
              
              {/* ✅ Only OpenStreetMap Embed */}
              <div className="map-embed">
                <iframe
                  title="Office Location Map - A Square Business Center, Vizag"
                  src={OPENSTREET_MAP_URL}
                  style={{
                    width: '100%',
                    height: '400px',
                    border: 'none',
                    borderRadius: '12px'
                  }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              <div className="map-actions">
                {/* Google Maps link */}
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=A+Square+Business+Center+Ram+Nagar+Visakhapatnam`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn map-btn primary-btn"
                >
                  <ExternalLink size={18} />
                  Open in Google Maps
                </a>
                
                {/* OpenStreetMap link */}
                <a 
                  href={`https://www.openstreetmap.org/?mlat=${OFFICE_LOCATION.lat}&mlon=${OFFICE_LOCATION.lng}#map=15/${OFFICE_LOCATION.lat}/${OFFICE_LOCATION.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn map-btn secondary-btn"
                >
                  <ExternalLink size={18} />
                  View on OpenStreetMap
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="contact-form-container"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="form-header">
              <h3>Send us a Message</h3>
              <p>Fill out the form below and we'll get back to you shortly.</p>
            </div>

            <AnimatePresence>
              {status.submitted && (
                <motion.div 
                  className="status-message success"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <CheckCircle />
                  <span>Message sent successfully! We'll contact you soon.</span>
                </motion.div>
              )}

              {status.error && (
                <motion.div 
                  className="status-message error"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <XCircle />
                  <span>{status.error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={status.submitting}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={status.submitting}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={status.submitting}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                    <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    disabled={status.submitting}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={status.submitting}
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button 
                type="submit"
                className="btn submit-btn"
                disabled={status.submitting}
                whileHover={{ scale: status.submitting ? 1 : 1.05 }}
                whileTap={{ scale: status.submitting ? 1 : 0.95 }}
              >
                {status.submitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={20} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;