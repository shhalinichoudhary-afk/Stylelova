import { useState } from 'react';
import { Sparkles, Menu, X, User, Shield, Compass, BookOpen, Calendar, HelpCircle, FileText } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserProfile;
  toggleUserRole: () => void;
}

export default function Navbar({ activeTab, setActiveTab, currentUser, toggleUserRole }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'services', label: 'Services', icon: Sparkles },
    { id: 'portfolio', label: 'Portfolio', icon: FileText },
    { id: 'blogs', label: 'Fashion Tips', icon: BookOpen },
    { id: 'bookings', label: 'Book Consultation', icon: Calendar },
    { id: 'request', label: 'Custom Request', icon: HelpCircle },
    { id: 'dashboard', label: 'Dashboard', icon: User },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  return (
    <nav id="app-navbar" className="sticky top-0 z-50 bg-white border-b border-brand-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo & Brand Name */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-dark text-white flex items-center justify-center font-serif font-bold text-lg tracking-wider">
                S
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-serif tracking-tighter font-bold text-brand-dark block uppercase">
                  StyleLova
                </span>
                <span className="text-[8px] font-mono tracking-[0.25em] uppercase text-brand-muted block -mt-1">
                  Design &amp; Fashion Hub
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  id={`nav-item-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 text-[10px] uppercase tracking-[0.18em] font-medium transition-all duration-300 relative ${
                    isActive
                      ? 'text-brand-dark font-semibold'
                      : 'text-brand-muted hover:text-brand-dark'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-brand-dark" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Role Swapper & Mobile Menu Trigger */}
          <div className="flex items-center gap-4">
            {/* Quick Role Toggle (Interactive Prototype Feature) */}
            <button
              id="role-toggle-btn"
              onClick={toggleUserRole}
              title={`Switch to ${currentUser.role === 'admin' ? 'User' : 'Admin'} Dashboard View`}
              className="flex items-center gap-2 px-4 py-2 border border-brand-dark/10 bg-brand-bg hover:bg-brand-light text-[9px] font-mono font-semibold tracking-widest uppercase text-brand-dark transition-colors cursor-pointer"
            >
              <Shield className={`w-3.5 h-3.5 ${currentUser.role === 'admin' ? 'text-brand-orange' : 'text-brand-muted'}`} />
              <span className="hidden sm:inline">Role:</span>
              <span className={currentUser.role === 'admin' ? 'text-brand-orange font-bold' : 'text-brand-dark'}>
                {currentUser.role}
              </span>
            </button>

            {/* Mobile Menu Icon */}
            <div className="flex items-center lg:hidden">
              <button
                id="mobile-menu-trigger"
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 text-brand-dark hover:bg-brand-light transition-colors focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div id="mobile-nav-panel" className="lg:hidden bg-brand-bg border-b border-brand-dark/10 px-4 pt-2 pb-6 space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                id={`mobile-nav-item-${item.id}`}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-3 w-full px-4 py-3 text-xs uppercase tracking-widest font-medium transition-all ${
                  isActive
                    ? 'bg-brand-dark text-white font-semibold'
                    : 'text-brand-dark/75 hover:bg-brand-light'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
