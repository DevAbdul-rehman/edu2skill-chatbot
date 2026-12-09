import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const inputStyle: React.CSSProperties = {
  display: 'block',
  width: '100%',
  minHeight: '44px',
  padding: '0.7rem 0.9rem',
  borderRadius: '8px',
  border: '1px solid #cbd5e1',
  backgroundColor: '#ffffff',
  fontSize: '0.95rem',
  color: '#0f172a',
  boxSizing: 'border-box',
};

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const formspreeEndpoint =
      import.meta.env.VITE_FORMSPREE_URL || 'https://formspree.io/f/xgayovan';

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        const data = await response.json();
        setStatus('error');
        if (data?.errors && Array.isArray(data.errors)) {
          setErrorMessage(
            data.errors.map((err: { message: string }) => err.message).join(', ')
          );
        } else {
          setErrorMessage('Failed to send message. Please try again.');
        }
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <section
      style={{
        maxWidth: '1050px',
        margin: '0 auto',
        padding: '3rem 1.5rem',
      }}
    >
      <style>{`
        #edu2skill-contact-form input[type="text"],
        #edu2skill-contact-form input[type="email"] {
          display: block !important;
          width: 100% !important;
          min-height: 44px !important;
          padding: 0.7rem 0.9rem !important;
          border: 1px solid #cbd5e1 !important;
          border-radius: 8px !important;
          background-color: #ffffff !important;
          font-size: 0.95rem !important;
          color: #0f172a !important;
          box-sizing: border-box !important;
        }
        #edu2skill-contact-form input[type="text"]:focus,
        #edu2skill-contact-form input[type="email"]:focus,
        #edu2skill-contact-form textarea:focus {
          outline: none !important;
          border-color: #0f766e !important;
          box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.15) !important;
        }
      `}</style>

      {/* Page Heading */}
      <div style={{ marginBottom: '2rem' }}>
        <h1
          style={{
            fontSize: '2.25rem',
            fontWeight: 800,
            color: '#0f172a',
            marginBottom: '0.5rem',
          }}
        >
          Contact Us
        </h1>
        <p style={{ color: '#64748b', fontSize: '1rem', margin: 0 }}>
          Have questions about courses or technical tracks? Get in touch with our team.
        </p>
      </div>

      {/* Main Two-Column Card */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem',
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '2.25rem',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.04)',
        }}
      >
        {/* Left Column: Direct Info */}
        <div>
          <h2
            style={{
              fontSize: '1.35rem',
              fontWeight: 700,
              color: '#0f172a',
              marginBottom: '1.5rem',
            }}
          >
            Reach Out Directly
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
              <Mail size={20} color="#0f766e" style={{ marginTop: '3px', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.95rem' }}>
                  Email
                </div>
                <a
                  href="mailto:chromatic753@gmail.com"
                  style={{ color: '#475569', textDecoration: 'none', fontSize: '0.95rem' }}
                >
                  chromatic753@gmail.com
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
              <MapPin size={20} color="#0f766e" style={{ marginTop: '3px', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.95rem' }}>
                  Location
                </div>
                <div style={{ color: '#475569', fontSize: '0.95rem' }}>Gujrat, Pakistan</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div
          style={{
            backgroundColor: '#f1f5f9',
            borderRadius: '12px',
            padding: '1.75rem',
          }}
        >
          <form
            id="edu2skill-contact-form"
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}
          >
            <div>
              <label
                htmlFor="name"
                style={{
                  display: 'block',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  color: '#0f172a',
                  marginBottom: '0.4rem',
                }}
              >
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                style={inputStyle}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                style={{
                  display: 'block',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  color: '#0f172a',
                  marginBottom: '0.4rem',
                }}
              >
                Your Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                style={inputStyle}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                style={{
                  display: 'block',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  color: '#0f172a',
                  marginBottom: '0.4rem',
                }}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Write your message here..."
                style={{
                  ...inputStyle,
                  minHeight: '110px',
                  resize: 'vertical',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  backgroundColor: status === 'submitting' ? '#115e59' : '#0f766e',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  padding: '0.75rem 1.4rem',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: status === 'submitting' ? 'not-allowed' : 'pointer',
                }}
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
                <Send size={16} />
              </button>
            </div>

            {status === 'success' && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#0f766e',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                }}
              >
                <CheckCircle2 size={18} />
                <span>Message sent successfully! We will reply shortly.</span>
              </div>
            )}

            {status === 'error' && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#dc2626',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                }}
              >
                <AlertCircle size={18} />
                <span>{errorMessage}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;