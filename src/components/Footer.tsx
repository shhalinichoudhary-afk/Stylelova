import React, { useState } from 'react';
import { Mail, Compass, Star, Instagram, FileText } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setSubscribed(true);
    setNewsEmail('');
  };

  const footerLinks = [
    { label: 'Branding Showcase', tab: 'portfolio' },
    { label: 'Couture Sketches', tab: 'portfolio' },
    { label: 'Fashion Consultation', tab: 'bookings' },
    { label: 'Latest Style Tips', tab: 'blogs' },
    { label: 'Custom Design Commission', tab: 'request' }
  ];

  return (
    <footer id="app-footer" className="bg-brand-dark text-white pt-16 pb-12 border-t border-brand-dark/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Logo Brand Descriptor */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-10 h-10 bg-white rounded-none flex items-center justify-center text-brand-dark font-mono font-bold text-lg tracking-wider border border-brand-dark/15">
                S
              </div>
              <div>
                <span className="text-2xl font-serif tracking-[0.1em] font-medium text-white block uppercase leading-none">
                  StyleLova
                </span>
                <span className="text-[9px] font-mono tracking-widest uppercase text-brand-orange block mt-1">
                  Design &amp; Fashion Hub
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm font-sans">
              We craft world-class business illustrations, logos, social banners, couture drawings, garment patterns, and deliver tailored fashion consultations for global clients.
            </p>
            {/* Social links */}
            <div className="flex gap-3 text-slate-400">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-brand-orange transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-brand-orange transition-colors">
                <Compass className="w-4 h-4" />
              </a>
              <a href="https://behance.net" target="_blank" rel="noreferrer" className="hover:text-brand-orange transition-colors">
                <FileText className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange font-bold">Creative Hub</h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {footerLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(link.tab)}
                    className="hover:text-brand-orange transition-colors text-left font-sans cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter subscription form */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange font-bold">Join the StyleLova Newsletter</h4>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm font-sans">
              Subscribe for weekly trend forecasts, seasonal capsule outfit guides, color psychology analyses, and promotional offers directly to your inbox.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Enter your professional email..."
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-none px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-brand-orange flex-grow font-sans"
                />
                <button
                  id="newsletter-subscribe-btn"
                  type="submit"
                  className="bg-brand-orange hover:bg-white hover:text-brand-dark text-white px-4 py-2.5 text-[10px] font-mono font-bold uppercase tracking-widest rounded-none transition-all cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2 text-brand-orange text-xs font-semibold font-sans">
                <Star className="w-4 h-4 fill-current text-brand-orange" />
                <span>Subscription confirmed! Welcome to StyleLova weekly.</span>
              </div>
            )}
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[9px] font-mono uppercase tracking-widest text-slate-400 gap-4">
          <div>
            © 2026 StyleLova Studio. All Rights Reserved.
          </div>
          <div className="flex gap-4">
            <a href="#terms" className="hover:text-brand-orange transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-brand-orange transition-colors">Terms of Commission</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
