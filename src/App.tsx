import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import BookingSystem from './components/BookingSystem';
import RequestForm from './components/RequestForm';
import BlogSection from './components/BlogSection';
import Dashboard from './components/Dashboard';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Types and mock data
import { UserProfile, DesignRequest, Booking, BlogPost, PortfolioItem, Review } from './types';
import {
  INITIAL_SERVICES,
  INITIAL_PORTFOLIO,
  INITIAL_BLOGS,
  INITIAL_REVIEWS
} from './data/mockData';

// User & Admin identity templates for quick prototyping
const MOCK_USER: UserProfile = {
  uid: 'usr_jane_doe_88',
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  role: 'user',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
  bio: 'Startup Founder looking for an aesthetic brand identity system and streetwear sketches.',
  phone: '+1 (555) 321-7654'
};

const MOCK_ADMIN: UserProfile = {
  uid: 'adm_shhalini',
  name: 'Shhalini',
  email: 'shhalinichoudhary@gmail.com', // User email from runtime as admin
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100',
  bio: 'Lead Graphic Designer, Illustrator & Couture Fashion Consultant at StyleLova.',
  phone: '+1 (555) 123-4567'
};

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<string>('home');

  // Interactive local states, with localStorage hydration
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('stylelova_user');
    return saved ? JSON.parse(saved) : MOCK_USER;
  });

  const [designRequests, setDesignRequests] = useState<DesignRequest[]>(() => {
    const saved = localStorage.getItem('stylelova_requests');
    if (saved) return JSON.parse(saved);

    // Initial initial state: Let's populate one initial review request for Jane Doe
    return [
      {
        id: 'req_8231',
        userId: MOCK_USER.uid,
        userName: MOCK_USER.name,
        email: MOCK_USER.email,
        phone: MOCK_USER.phone || '',
        projectType: 'Brand Identity System',
        budget: '₹80,000 - ₹2,00,000',
        deadline: '2026-07-20',
        description: 'Boutique organic skincare brand identity, seeking hand-crafted vector logos and pastel branding guidelines.',
        status: 'review',
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('stylelova_bookings');
    if (saved) return JSON.parse(saved);

    return [
      {
        id: 'bk_4123',
        userId: MOCK_USER.uid,
        userName: MOCK_USER.name,
        serviceId: 'personal-styling',
        serviceName: '1-on-1 Personal Styling Consultation',
        date: '2026-07-04',
        time: '10:30 AM',
        status: 'confirmed',
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('stylelova_portfolio');
    return saved ? JSON.parse(saved) : INITIAL_PORTFOLIO;
  });

  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('stylelova_blogs');
    return saved ? JSON.parse(saved) : INITIAL_BLOGS;
  });

  const [savedBlogIds, setSavedBlogIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('stylelova_saved_blogs');
    return saved ? JSON.parse(saved) : ['blog-2'];
  });

  // Sync to local storage on changes
  useEffect(() => {
    localStorage.setItem('stylelova_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('stylelova_requests', JSON.stringify(designRequests));
  }, [designRequests]);

  useEffect(() => {
    localStorage.setItem('stylelova_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('stylelova_portfolio', JSON.stringify(portfolio));
  }, [portfolio]);

  useEffect(() => {
    localStorage.setItem('stylelova_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('stylelova_saved_blogs', JSON.stringify(savedBlogIds));
  }, [savedBlogIds]);

  // Actions
  const [toast, setToast] = useState<string | null>(null);

  const handleToggleUserRole = () => {
    const nextUser = currentUser.role === 'admin' ? MOCK_USER : MOCK_ADMIN;
    setCurrentUser(nextUser);
    setToast(`Switched to ${nextUser.name} (${nextUser.role === 'admin' ? 'Designer/Admin View' : 'Client View'})!`);
    setTimeout(() => setToast(null), 4000);
  };

  const handleAddRequest = (requestData: Omit<DesignRequest, 'id' | 'userId' | 'userName' | 'status' | 'createdAt'>) => {
    const newReq: DesignRequest = {
      ...requestData,
      id: `req_${Math.floor(Math.random() * 9000 + 1000)}`,
      userId: currentUser.uid,
      userName: currentUser.name,
      status: 'review',
      createdAt: new Date().toISOString()
    };
    setDesignRequests(prev => [newReq, ...prev]);
  };

  const handleAddBooking = (bookingData: { serviceId: string; serviceName: string; date: string; time: string }) => {
    const newBooking: Booking = {
      id: `bk_${Math.floor(Math.random() * 9000 + 1000)}`,
      userId: currentUser.uid,
      userName: currentUser.name,
      ...bookingData,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    setBookings(prev => [newBooking, ...prev]);
  };

  const handleLikePortfolioItem = (id: string) => {
    setPortfolio(prev =>
      prev.map(item => item.id === id ? { ...item, likes: item.likes + 1 } : item)
    );
  };

  const handleLikeBlogPost = (id: string) => {
    setBlogs(prev =>
      prev.map(post => post.id === id ? { ...post, likes: post.likes + 1 } : post)
    );
  };

  const handleAddComment = (id: string, content: string) => {
    const newComment = {
      id: `c_${Math.random().toString(36).substr(2, 9)}`,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      content,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setBlogs(prev =>
      prev.map(post => {
        if (post.id === id) {
          return {
            ...post,
            comments: [...post.comments, newComment]
          };
        }
        return post;
      })
    );
  };

  const handleToggleBookmark = (id: string) => {
    setSavedBlogIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Admin capabilities
  const handleAddBlogPost = (post: Omit<BlogPost, 'id' | 'likes' | 'comments'>) => {
    const newPost: BlogPost = {
      ...post,
      id: `blog-${Math.random().toString(36).substr(2, 9)}`,
      likes: 0,
      comments: []
    };
    setBlogs(prev => [newPost, ...prev]);
  };

  const handleAddPortfolioItem = (item: Omit<PortfolioItem, 'id' | 'likes'>) => {
    const newItem: PortfolioItem = {
      ...item,
      id: `port-${Math.random().toString(36).substr(2, 9)}`,
      likes: 0
    };
    setPortfolio(prev => [newItem, ...prev]);
  };

  const handleUpdateOrderStatus = (id: string, status: DesignRequest['status'], feedback?: string) => {
    setDesignRequests(prev =>
      prev.map(req => {
        if (req.id === id) {
          return {
            ...req,
            status,
            feedback: feedback || req.feedback
          };
        }
        return req;
      })
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-dark font-sans antialiased selection:bg-brand-orange selection:text-white">
      {/* Navigation Topbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        toggleUserRole={handleToggleUserRole}
      />

      {/* Main Orchestration Body Viewport */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <>
            <Hero onNavigate={setActiveTab} />
            
            {/* Embedded Mini Review Showcase for high-fidelity PRD requirement */}
            <section id="reviews-section" className="bg-white py-20 border-y border-brand-dark/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-muted block mb-2">02 / Customer Testimonials</span>
                  <h3 className="text-3xl font-serif text-brand-dark">What Creative Founders Say</h3>
                  <div className="w-16 h-[1.5px] bg-brand-dark/25 mx-auto mt-4"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-l border-brand-dark/10 max-w-5xl mx-auto">
                  {INITIAL_REVIEWS.filter(r => r.isFeatured).map((rev) => (
                    <div key={rev.id} className="bg-white p-8 border-r border-b border-brand-dark/10 space-y-6 rounded-none flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex gap-1 text-brand-orange text-xs">
                          {[...Array(rev.rating)].map((_, i) => <span key={i}>★</span>)}
                        </div>
                        <p className="text-xs text-brand-muted leading-relaxed italic font-sans">
                          "{rev.comment}"
                        </p>
                      </div>
                      <div className="flex items-center gap-3 pt-4 border-t border-brand-dark/5">
                        <img src={rev.avatar} alt={rev.name} className="w-9 h-9 rounded-none border border-brand-dark/10 object-cover" />
                        <div>
                          <span className="font-semibold text-xs text-brand-dark block">{rev.name}</span>
                          <span className="text-[9px] font-mono text-brand-orange uppercase tracking-wider block">{rev.role}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'services' && (
          <ServicesSection
            services={INITIAL_SERVICES}
            onNavigateToBooking={() => setActiveTab('bookings')}
            onNavigateToRequest={() => setActiveTab('request')}
          />
        )}

        {activeTab === 'portfolio' && (
          <PortfolioSection
            portfolio={portfolio}
            onLikeItem={handleLikePortfolioItem}
            onNavigateToRequest={() => setActiveTab('request')}
          />
        )}

        {activeTab === 'blogs' && (
          <BlogSection
            blogs={blogs}
            onLikePost={handleLikeBlogPost}
            onAddComment={handleAddComment}
            savedBlogIds={savedBlogIds}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {activeTab === 'bookings' && (
          <BookingSystem
            services={INITIAL_SERVICES}
            onSubmitBooking={handleAddBooking}
          />
        )}

        {activeTab === 'request' && (
          <RequestForm
            onSubmitRequest={handleAddRequest}
          />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            currentUser={currentUser}
            designRequests={designRequests}
            bookings={bookings}
            blogs={blogs}
            portfolio={portfolio}
            savedBlogIds={savedBlogIds}
            onAddBlogPost={handleAddBlogPost}
            onAddPortfolioItem={handleAddPortfolioItem}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={setActiveTab} />

      {/* Floating Geometric Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-brand-dark text-white border border-white/10 px-5 py-3 shadow-2xl flex items-center gap-3 max-w-xs rounded-none">
          <div className="w-2 h-2 bg-brand-orange animate-pulse"></div>
          <span className="text-[10px] font-mono tracking-widest uppercase">{toast}</span>
        </div>
      )}
    </div>
  );
}
