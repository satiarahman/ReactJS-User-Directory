import React from 'react';
import { useContact } from '../../packages/domain/contact/hooks/useContact';
import { ContactForm } from '../../packages/ui-components/ContactForm/ContactForm';

export const ContactUsPage: React.FC = () => {
  const { status, response, error, submitForm, resetForm } = useContact();

  return (
    <div className="page-container">
      <header className="app-header">
        <h1 className="app-title">Contact Us</h1>
        <p className="app-subtitle">
          Have a question or feedback? Reach out to us by filling out the form below. 
          We'll get back to you as soon as possible.
        </p>
      </header>

      <main style={{ display: 'flex', justifyContent: 'center' }}>
        <ContactForm
          onSubmit={submitForm}
          onReset={resetForm}
          status={status}
          error={error}
          response={response}
        />
      </main>
    </div>
  );
};

export default ContactUsPage;
