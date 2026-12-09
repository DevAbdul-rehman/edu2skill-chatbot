import type { FC, FormEvent } from 'react';
import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

export const Contact: FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="page-content contact-page">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Have questions about courses or technical tracks? Get in touch with our team.</p>
      </div>

      <div className="contact-container">
        <div className="contact-info-panel">
          <h3>Reach Out Directly</h3>
          <div className="info-item">
            <Mail size={18} />
            <div>
              <strong>Email</strong>
              <p>chromatic753@gmail.com</p>
            </div>
          </div>
          <div className="info-item">
            <MapPin size={18} />
            <div>
              <strong>Location</strong>
              <p>Gujrat, Pakistan</p>
            </div>
          </div>
        </div>

        <div className="contact-form-panel">
          {submitted ? (
            <div className="success-message">
              <CheckCircle2 size={36} color="#0f766e" />
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. We will respond to your query shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <button type="submit" className="btn-primary">
                Send Message <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};