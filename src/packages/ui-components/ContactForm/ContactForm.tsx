import React, { useState } from 'react';
import type { ContactFormInput, ContactResponse } from '../../domain/contact/types';
import type { FormStatus } from '../../domain/contact/hooks/useContact';

interface ContactFormProps {
  onSubmit: (data: ContactFormInput) => void;
  onReset: () => void;
  status: FormStatus;
  error: string | null;
  response: ContactResponse | null;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  onSubmit,
  onReset,
  status,
  error,
  response,
}) => {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formValidationError, setFormValidationError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear validation error when user types
    if (formValidationError) {
      setFormValidationError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setFormValidationError('All fields are required.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormValidationError('Please enter a valid email address.');
      return;
    }

    onSubmit(formData);
  };

  const handleSendAnother = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
    setFormValidationError(null);
    onReset();
  };

  // Success view
  if (status === 'success' && response) {
    return (
      <div className="contact-success-card" data-testid="contact-success">
        <div className="success-icon-wrapper">
          <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
            <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
            <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
          </svg>
        </div>
        <h2 className="success-title">Message Sent!</h2>
        <p className="success-description">
          {response.message}
        </p>
        {response.id && (
          <div className="reference-badge">
            Reference ID: <span>#{response.id}</span>
          </div>
        )}
        <button className="btn" onClick={handleSendAnother} style={{ marginTop: '2.5rem' }}>
          <span>✉️</span> Send Another Message
        </button>
      </div>
    );
  }

  const isSubmitting = status === 'loading';
  const showErrorMessage = formValidationError || error;

  return (
    <div className="contact-form-card" data-testid="contact-form-container">
      <form onSubmit={handleSubmit} noValidate>
        {showErrorMessage && (
          <div className="form-error-banner" role="alert" data-testid="form-error">
            <span className="error-icon">⚠️</span>
            <div className="error-text">
              {formValidationError || error}
            </div>
          </div>
        )}

        <div className="form-group-row">
          <div className="form-group">
            <label htmlFor="contact-name">Full Name</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="John Doe"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">Email Address</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={isSubmitting}
              placeholder="john@example.com"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-subject">Subject</label>
          <input
            type="text"
            id="contact-subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            disabled={isSubmitting}
            placeholder="How can we help you?"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            disabled={isSubmitting}
            rows={5}
            placeholder="Write your message here..."
            required
          />
        </div>

        <button 
          type="submit" 
          className={`btn form-submit-btn ${isSubmitting ? 'loading' : ''}`}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner"></span> Sending...
            </>
          ) : (
            <>
              <span>🚀</span> Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
};
