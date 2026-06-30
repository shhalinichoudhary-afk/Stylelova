import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Clock, MapPin, Send, CheckCircle, HelpCircle } from 'lucide-react';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [contactData, setContactData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactData.name || !contactData.email || !contactData.message) return;
    setFormSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContactData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact-section" className="bg-brand-bg py-20 border-b border-brand-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-muted block mb-2">06 / Connect with Us</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark font-medium leading-tight">Let’s Bring Your Concepts to Life</h2>
          <div className="w-16 h-[1.5px] bg-brand-dark/25 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Info Card list & Visual Stylized Map */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Info Cards */}
            <div className="bg-white border border-brand-dark/10 rounded-none p-6 space-y-5 shadow-none">
              <h3 className="text-base font-serif font-medium text-brand-dark pb-3 border-b border-brand-dark/10">Contact Information</h3>
              
              <div className="flex items-start gap-3.5 text-xs text-brand-muted font-sans">
                <Mail className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-brand-dark block font-serif">Studio Email</span>
                  <a href="mailto:shhalinichoudhary@gmail.com" className="hover:text-brand-orange transition-colors">shhalinichoudhary@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-xs text-brand-muted font-sans">
                <Phone className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-brand-dark block font-serif">Direct Studio Line</span>
                  <a href="tel:+15551234567" className="hover:text-brand-orange transition-colors">+1 (555) 123-4567</a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-xs text-brand-muted font-sans">
                <Clock className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-brand-dark block font-serif">Studio Hours</span>
                  <span>Monday – Friday: 09:00 AM – 06:00 PM (PST)</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-xs text-brand-muted font-sans">
                <MapPin className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-brand-dark block font-serif">Aesthetic Headquarters</span>
                  <span>742 Premium Design Way, San Francisco, CA 94103</span>
                </div>
              </div>
            </div>

            {/* Beautiful Stylized Vector Map */}
            <div className="bg-white border border-brand-dark/10 rounded-none p-4 shadow-none relative overflow-hidden h-60">
              <div className="absolute inset-0 bg-[#FAF8F5] flex items-center justify-center">
                {/* Simulated high-end schematic map using grid lines and vector styles */}
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-15 pointer-events-none">
                  {[...Array(24)].map((_, i) => (
                    <div key={i} className="border border-brand-dark/10" />
                  ))}
                </div>
                {/* Schematic lines */}
                <svg className="w-full h-full absolute inset-0 text-brand-dark/5 stroke-current" fill="none" strokeWidth="2">
                  <path d="M 0 50 L 300 200 M 50 0 L 120 300 M 0 180 Q 150 180 350 100" />
                </svg>
                {/* Pin indicator */}
                <div className="relative flex items-center justify-center flex-col z-10">
                  <div className="w-4 h-4 bg-brand-dark rounded-none animate-ping absolute" />
                  <div className="w-5 h-5 bg-brand-orange rounded-none border-2 border-white flex items-center justify-center text-white relative shadow-md">
                    <MapPin className="w-3 h-3 text-white" />
                  </div>
                  <span className="mt-2 text-[9px] font-mono uppercase tracking-widest font-bold text-brand-dark bg-brand-bg border border-brand-dark/15 px-2.5 py-0.5 rounded-none shadow-none">
                    StyleLova Studio
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Active Contact Form */}
          <div className="lg:col-span-7 bg-white border border-brand-dark/10 rounded-none p-6 sm:p-10 shadow-none">
            {!formSubmitted ? (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <h3 className="text-base font-serif font-medium text-brand-dark pb-3 border-b border-brand-dark/10">Send a Message</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Your Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={contactData.name}
                      onChange={handleChange}
                      placeholder="Alexander West"
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={contactData.email}
                      onChange={handleChange}
                      placeholder="alexander@brandco.com"
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={contactData.subject}
                    onChange={handleChange}
                    placeholder="Inquiry about lehenga couture illustration cycle..."
                    className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    value={contactData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Briefly tell us about your brand guidelines, t-shirt launch or personal styling needs..."
                    className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark resize-none font-sans"
                  />
                </div>

                <button
                  id="contact-submit-btn"
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-brand-dark text-white font-mono font-bold text-[10px] uppercase tracking-widest px-6 py-4 hover:bg-brand-orange transition-colors w-full sm:w-auto rounded-none cursor-pointer"
                >
                  Send Message
                  <Send className="w-4 h-4 text-brand-orange" />
                </button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-brand-light border border-brand-dark/10 rounded-none flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-brand-orange" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-brand-dark mb-2 font-medium">Message Dispatched!</h3>
                  <p className="text-xs text-brand-muted max-w-md mx-auto leading-relaxed font-sans">
                    Thanks for connecting, <strong className="text-brand-dark">{contactData.name}</strong>. Shhalini and the StyleLova creative lead team will review your subject: "<strong>{contactData.subject || 'General Design Inquiry'}</strong>" and reply back via email shortly.
                  </p>
                </div>
                <button
                  id="send-another-msg"
                  onClick={() => { setContactData({ name: '', email: '', subject: '', message: '' }); setFormSubmitted(false); }}
                  className="px-5 py-3 rounded-none border border-brand-dark/15 bg-brand-bg text-[10px] font-mono font-bold uppercase tracking-widest text-brand-dark hover:bg-brand-light transition-colors cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
