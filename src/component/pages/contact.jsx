import React, { useState } from 'react'
import '../ProfileSection.css'
import emailjs from '@emailjs/browser';

// Contact content container for the right detailSection only (no layout wrapper)
const Contact = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) =>{
    e.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      from_name: name,
      from_email: email,
      to_name: 'Durgesh',
      message: message,
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
    .then((response) => {
      console.log('Email sent successfully', response);
      setName('');
      setEmail('');
      setMessage('');
    })
    .catch((error) => {
      console.error('Error sending email:', error);
    });

  }

  return (
    <>
      <h1 className="ps-title">Contact</h1>
      <div className="ps-title-underline" />
      <div className="ct-map">
        <iframe
          title="map"
          src="https://www.google.com/maps?q=BTM%20Layout%20Stage%201,%20Bengaluru,%20Karnataka,%20India&output=embed"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <h2 className="ps-subtitle">Contact Form</h2>
      <form className="ct-form" onSubmit={handleSubmit}>
        <div className="ct-row">
          <input 
          className="ct-input" 
          type="text" 
          placeholder="Full name" 
          
          value={name}
          onChange={(e) => setName(e.target.value)}
          />
          <input 
          className="ct-input" 
          type="email" 
          placeholder="Email address" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          
          />
        </div>
        <div className="ct-row">
          <textarea 
          className="ct-textarea" 
          placeholder="Your Message" 
          value={message}
          rows={6} 
          onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <div className="ct-actions">
          <button className="ct-send" type="submit">
            <span aria-hidden>✈️</span>
            <span>Send Message</span>
          </button>
        </div>
      </form>
    </>
  )
}

export default Contact
