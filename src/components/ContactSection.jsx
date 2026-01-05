// src/components/ContactSection.jsx
import React, { useState } from 'react';
import PixelButton from './PixelButton';

const ContactSection = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic would go here
    alert(`Thanks for reaching out, ${formState.name}! This is a demo, so your message won't actually be sent.`);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h3 className="text-2xl font-pixelHeader text-pixel-accent mb-4">Get in Touch</h3>
        <p className="mb-4">
          Have a project in mind or just want to say hello? Fill out the form and I'll get back to you as soon as possible.
        </p>
        
        <div className="my-6">
          <h4 className="text-xl font-pixelHeader text-pixel-accent mb-2">Find Me Online</h4>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="pixel-social-icon" aria-label="Twitter">
              <div className="w-10 h-10 bg-dark-accent hover:bg-pixel-accent transition-colors duration-200 pixel-borders flex items-center justify-center">
                <span className="text-lg">𝕏</span>
              </div>
            </a>
            <a href="#" className="pixel-social-icon" aria-label="Instagram">
              <div className="w-10 h-10 bg-dark-accent hover:bg-pixel-accent transition-colors duration-200 pixel-borders flex items-center justify-center">
                <span className="text-lg">📷</span>
              </div>
            </a>
            <a href="#" className="pixel-social-icon" aria-label="Artstation">
              <div className="w-10 h-10 bg-dark-accent hover:bg-pixel-accent transition-colors duration-200 pixel-borders flex items-center justify-center">
                <span className="text-lg">🎨</span>
              </div>
            </a>
            <a href="#" className="pixel-social-icon" aria-label="Behance">
              <div className="w-10 h-10 bg-dark-accent hover:bg-pixel-accent transition-colors duration-200 pixel-borders flex items-center justify-center">
                <span className="text-lg">🅱️</span>
              </div>
            </a>
          </div>
        </div>
        
        <div className="pixel-decoration-rocket-large w-32 h-32 opacity-20 ml-12"></div>
      </div>
      
      <div className="pixel-frame p-2 bg-dark-accent">
        <div className="pixel-inner-frame p-4 bg-dark-bg">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="name" className="block text-sm font-pixelHeader text-pixel-accent mb-1">NAME</label>
              <input 
                type="text" 
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                required
                className="w-full bg-dark-accent border-none text-pixel-light p-3 focus:outline-none focus:ring-2 focus:ring-pixel-accent pixel-borders"
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-pixelHeader text-pixel-accent mb-1">EMAIL</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                value={formState.email}
                onChange={handleChange}
                required
                className="w-full bg-dark-accent border-none text-pixel-light p-3 focus:outline-none focus:ring-2 focus:ring-pixel-accent pixel-borders"
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="message" className="block text-sm font-pixelHeader text-pixel-accent mb-1">MESSAGE</label>
              <textarea 
                id="message" 
                name="message"
                value={formState.message}
                onChange={handleChange}
                rows="5" 
                required
                className="w-full bg-dark-accent border-none text-pixel-light p-3 focus:outline-none focus:ring-2 focus:ring-pixel-accent pixel-borders"
              ></textarea>
            </div>
            
            <div className="text-right">
              <PixelButton type="submit">
                SEND MESSAGE
              </PixelButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;