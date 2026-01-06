"use client";

import { useState } from 'react';
import { Phone, Mail, Linkedin, Github, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Using Web3Forms - FREE and reliable email service
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'db611992-042c-414d-8d54-7edc247137c6', // Replace this with your key
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: 'Portfolio Contact Form',
          to_email: 'a.rabie.eissa@gmail.com'
        })
      });

      const result = await response.json();

      if (result.success) {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setFormStatus(''), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus(''), 5000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 5000);
    }
    
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, rgba(59, 130, 246, 0.1) 0px, transparent 1px, transparent 40px),
                          repeating-linear-gradient(90deg, rgba(59, 130, 246, 0.1) 0px, transparent 1px, transparent 40px)`
        }}></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Let&apos;s Work Together</h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
        <p className="text-xl mb-12 text-center text-gray-300 max-w-2xl mx-auto">
          Have a project in mind? Let&apos;s discuss how I can help transform your communication infrastructure.
        </p>
        
        {/* Contact Form */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-12 border border-white/10">
          <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 font-medium mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 font-medium mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-gray-300 font-medium mb-2">Subject *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                placeholder="What's this about?"
              />
            </div>
            
            <div>
              <label className="block text-gray-300 font-medium mb-2">Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                placeholder="Tell me about your project or inquiry..."
              ></textarea>
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>Processing...</>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </>
              )}
            </button>
            
            {formStatus === 'success' && (
              <div className="bg-green-500/20 border border-green-500 text-green-300 p-4 rounded-lg text-center flex items-center justify-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                Message sent successfully! I&apos;ll get back to you soon.
              </div>
            )}
            {formStatus === 'error' && (
              <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-lg text-center">
                Failed to send message. Please try again or email me directly.
              </div>
            )}
          </form>
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-2 gap-6">
          
          <a  href="mailto:a.rabie.eissa@gmail.com"
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 hover:bg-white/20 transition flex items-center justify-center group"
          >
            <Mail className="w-6 h-6 mr-3 text-blue-400 group-hover:scale-110 transition" />
            <span className="font-semibold">a.rabie.eissa@gmail.com</span>
          </a>
          
          
            <a href="tel:+201001791697"
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 hover:bg-white/20 transition flex items-center justify-center group"
          >
            <Phone className="w-6 h-6 mr-3 text-blue-400 group-hover:scale-110 transition" />
            <span className="font-semibold">+201001791697</span>
          </a>
          
          
       <a href="https://www.linkedin.com/in/ahmed-rabie-me/overlay/about-this-profile/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BbTRz1Ew%2BTR63q0m9BuSPGQ%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 hover:bg-white/20 transition flex items-center justify-center group"
          >
            <Linkedin className="w-6 h-6 mr-3 text-blue-400 group-hover:scale-110 transition" />
            <span className="font-semibold">LinkedIn Profile</span>
          </a>
          
          
          <a  href="https://github.com/AhmedRabiea"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6 hover:bg-white/20 transition flex items-center justify-center group"
          >
            <Github className="w-6 h-6 mr-3 text-blue-400 group-hover:scale-110 transition" />
            <span className="font-semibold">GitHub Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
}