import React from 'react';
import './Contact.css';

export default function Contact() {
  return (
    <div className="contact-wrapper">
      <h2>Get in Touch</h2>

      <p>
        I’m open to freelance projects, internships, or just tech chats.
        Drop a message and I’ll reply within 24 hours!
      </p>

      <form
        className="contact-form"
        action="https://formspree.io/f/yourFormID" /* Formspree or your backend */
        method="POST"
      >
        <input type="text" name="name" placeholder="Name" required />
        <input type="email" name="_replyto" placeholder="Email" required />
        <textarea name="message" rows="4" placeholder="Your message…" required />
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}
