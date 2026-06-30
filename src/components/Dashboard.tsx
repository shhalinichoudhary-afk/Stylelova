import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  User, Clipboard, Calendar, Bookmark, Heart, Send, CheckCircle,
  TrendingUp, RefreshCw, BarChart2, Plus, MessageSquare, Briefcase, FileText
} from 'lucide-react';
import { UserProfile, DesignRequest, Booking, BlogPost, PortfolioItem } from '../types';

interface DashboardProps {
  currentUser: UserProfile;
  designRequests: DesignRequest[];
  bookings: Booking[];
  blogs: BlogPost[];
  portfolio: PortfolioItem[];
  savedBlogIds: string[];
  onAddBlogPost: (post: Omit<BlogPost, 'id' | 'likes' | 'comments'>) => void;
  onAddPortfolioItem: (item: Omit<PortfolioItem, 'id' | 'likes'>) => void;
  onUpdateOrderStatus: (id: string, status: DesignRequest['status'], feedback?: string) => void;
}

export default function Dashboard({
  currentUser,
  designRequests,
  bookings,
  blogs,
  portfolio,
  savedBlogIds,
  onAddBlogPost,
  onAddPortfolioItem,
  onUpdateOrderStatus
}: DashboardProps) {
  // Navigation inside Dashboard
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'bookings' | 'saved' | 'chat'>('orders');
  
  // Chat state
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'designer'; text: string; time: string }[]>([
    { sender: 'designer', text: 'Hello! I am Shhalini. Thanks for choosing StyleLova. How can I help you with your branding illustrations or clothing sketches today?', time: '9:30 AM' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  // Admin states
  const [adminSection, setAdminSection] = useState<'analytics' | 'orders' | 'portfolio' | 'blog'>('analytics');
  
  // Form values for admin creation
  const [newBlog, setNewBlog] = useState({ title: '', category: 'trends' as BlogPost['category'], summary: '', content: '', image: '' });
  const [newPort, setNewPort] = useState({ title: '', category: 'logo' as PortfolioItem['category'], description: '', image: '', client: '' });
  const [adminFeedback, setAdminFeedback] = useState<{ [reqId: string]: string }>({});
  const [localNotification, setLocalNotification] = useState('');

  const savedBlogs = blogs.filter(b => savedBlogIds.includes(b.id));

  // Clear notification automatically
  useEffect(() => {
    if (localNotification) {
      const timer = setTimeout(() => {
        setLocalNotification('');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [localNotification]);

  // Chat message submit
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const userMsg = newMessage.trim();
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg, time: nowStr }]);
    setNewMessage('');

    // Simulate instant response from Shhalini the designer
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'designer',
          text: `Thanks for your feedback! I am actively working on refining the concepts. I have logged your message: "${userMsg.slice(0, 40)}${userMsg.length > 40 ? '...' : ''}" into your active project brief. I will send an update shortly!`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1200);
  };

  // Admin add blog
  const handleCreateBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlog.title || !newBlog.content || !newBlog.image) return;
    onAddBlogPost({
      ...newBlog,
      author: 'Shhalini (Admin)',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readTime: '4 min read'
    });
    setNewBlog({ title: '', category: 'trends', summary: '', content: '', image: '' });
    setLocalNotification('Fashion editorial published successfully!');
  };

  // Admin add portfolio
  const handleCreatePort = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPort.title || !newPort.description || !newPort.image) return;
    onAddPortfolioItem({
      ...newPort,
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    });
    setNewPort({ title: '', category: 'logo', description: '', image: '', client: '' });
    setLocalNotification('New project added to showcase portfolio!');
  };

  // Filter requests based on role
  const userRequests = currentUser.role === 'admin'
    ? designRequests
    : designRequests.filter(req => req.userId === currentUser.uid);

  const userBookings = currentUser.role === 'admin'
    ? bookings
    : bookings.filter(b => b.userId === currentUser.uid);

  // Status mapping colors
  const statusColors = (status: DesignRequest['status']) => {
    switch (status) {
      case 'review': return 'bg-brand-light text-brand-orange border-brand-dark/10';
      case 'progress': return 'bg-brand-bg text-brand-dark border-brand-dark/20';
      case 'concept': return 'bg-brand-orange text-white border-brand-orange';
      case 'completed': return 'bg-brand-olive text-white border-brand-olive';
    }
  };

  return (
    <div id="dashboard-hub" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-brand-bg">
      
      {/* Banner / Identity */}
      <div className="bg-brand-dark rounded-none p-6 sm:p-10 text-white flex flex-col md:flex-row justify-between items-center gap-6 mb-12 border border-brand-dark/15 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
          <BarChart2 className="w-96 h-96 -mr-16 -mb-16" />
        </div>
        <div className="flex items-center gap-4 z-10">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-16 h-16 rounded-none border-2 border-brand-orange object-cover"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="text-[9px] font-mono tracking-widest text-brand-orange uppercase">
              Authenticated Account ({currentUser.role})
            </div>
            <h2 className="text-2xl font-serif text-white tracking-wide font-medium">
              Welcome Back, {currentUser.name}
            </h2>
            <p className="text-[11px] text-slate-300 font-mono">
              Email: {currentUser.email} • ID: <span>{currentUser.uid}</span>
            </p>
          </div>
        </div>

        {/* Action summary cards */}
        <div className="flex gap-4 z-10">
          <div className="bg-white/5 border border-white/10 px-5 py-3 rounded-none text-center min-w-24">
            <div className="text-[9px] font-mono text-slate-300 uppercase tracking-widest">Requests</div>
            <div className="text-xl font-bold font-mono text-brand-orange">{userRequests.length}</div>
          </div>
          <div className="bg-white/5 border border-white/10 px-5 py-3 rounded-none text-center min-w-24">
            <div className="text-[9px] font-mono text-slate-300 uppercase tracking-widest">Bookings</div>
            <div className="text-xl font-bold font-mono text-brand-orange">{userBookings.length}</div>
          </div>
        </div>
      </div>

      {/* Local system updates banner if any */}
      {localNotification && (
        <div className="mb-6 bg-brand-dark text-brand-orange border border-brand-orange px-4 py-3 text-xs font-mono uppercase tracking-wider flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          {localNotification}
        </div>
      )}

      {currentUser.role === 'admin' ? (
        /* ==================== ADMIN VIEW ==================== */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Admin sidebar controls */}
          <div className="lg:col-span-3 flex flex-col gap-2">
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-muted font-bold px-4 mb-2">
              Admin Controls
            </div>
            {[
              { id: 'analytics', label: 'Dashboard Analytics', icon: TrendingUp },
              { id: 'orders', label: 'Manage Order Briefs', icon: Briefcase },
              { id: 'portfolio', label: 'Publish Portfolio', icon: FileText },
              { id: 'blog', label: 'Publish Fashion Tip', icon: Plus }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  id={`admin-tab-${tab.id}`}
                  key={tab.id}
                  onClick={() => { setAdminSection(tab.id as any); setLocalNotification(''); }}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-none text-[10px] font-mono font-bold uppercase tracking-widest text-left transition-colors cursor-pointer border ${
                    adminSection === tab.id
                      ? 'bg-brand-dark text-white border-brand-dark'
                      : 'bg-white border-brand-dark/10 text-brand-muted hover:bg-brand-light'
                  }`}
                >
                  <Icon className="w-4 h-4 text-brand-orange" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Admin content viewport */}
          <div className="lg:col-span-9 bg-white border border-brand-dark/10 rounded-none p-6 sm:p-8">
            
            {/* 1. ANALYTICS */}
            {adminSection === 'analytics' && (
              <div className="space-y-8 animate-fadeIn">
                <h3 className="text-xl font-serif text-brand-dark font-medium">System &amp; Conversions Analytics</h3>
                
                {/* Micro metrics bento */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  {[
                    { title: 'Commission Requests', val: designRequests.length, desc: 'Logged Design briefs' },
                    { title: 'Total Bookings', val: bookings.length, desc: 'Scheduled calendar appointments' },
                    { title: 'Active Portfolio', val: portfolio.length, desc: 'Showcased creative works' },
                    { title: 'Fashion Articles', val: blogs.length, desc: 'Published tips & trends' }
                  ].map((met, i) => (
                    <div key={i} className="bg-brand-bg p-5 rounded-none border border-brand-dark/10">
                      <div className="text-[9px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-semibold">{met.title}</div>
                      <div className="text-3xl font-bold font-mono text-brand-dark mb-1">{met.val}</div>
                      <p className="text-[11px] text-brand-muted font-sans leading-snug">{met.desc}</p>
                    </div>
                  ))}
                </div>

                {/* SVG Visual Chart */}
                <div className="bg-brand-bg p-6 rounded-none border border-brand-dark/10">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h4 className="text-sm font-serif text-brand-dark font-medium">Interactive Platform Traffic</h4>
                      <p className="text-xs text-brand-muted font-sans mt-0.5">Monthly engagement across services (Illustrations, Garments, Tips)</p>
                    </div>
                    <span className="text-[9px] font-mono bg-brand-dark px-2.5 py-1 text-white uppercase tracking-widest rounded-none">Live Stream Node</span>
                  </div>

                  {/* Render simulated bar chart in SVG for high fidelity */}
                  <div className="h-60 flex items-end gap-3 px-4 pt-4 border-b border-brand-dark/10 bg-white">
                    {[
                      { label: 'Jan', val: 40 },
                      { label: 'Feb', val: 55 },
                      { label: 'Mar', val: 75 },
                      { label: 'Apr', val: 65 },
                      { label: 'May', val: 90 },
                      { label: 'Jun', val: 120 }
                    ].map((bar, idx) => (
                      <div key={idx} className="flex-grow flex flex-col items-center gap-2">
                        <div className="w-full bg-brand-dark transition-all duration-500 hover:bg-brand-orange rounded-none" style={{ height: `${bar.val * 1.5}px` }} />
                        <span className="text-[9px] font-mono text-brand-muted">{bar.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-right text-[10px] font-mono text-brand-orange mt-3 uppercase tracking-wider">
                    ▲ Upward growth: +34% MoM engagement
                  </div>
                </div>
              </div>
            )}

            {/* 2. MANAGE ORDERS */}
            {adminSection === 'orders' && (
              <div className="space-y-6 animate-fadeIn">
                <h3 className="text-xl font-serif text-brand-dark font-medium">Manage Briefs &amp; Change Milestones</h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-sans">
                    <thead className="bg-brand-bg text-brand-dark uppercase font-mono tracking-wider text-[9px] border-b border-brand-dark/15">
                      <tr>
                        <th className="p-3">Client</th>
                        <th className="p-3">Project Type</th>
                        <th className="p-3">Budget</th>
                        <th className="p-3">Deadline</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-dark/5">
                      {userRequests.map((req) => (
                        <tr key={req.id}>
                          <td className="p-3">
                            <span className="font-semibold text-brand-dark block">{req.userName}</span>
                            <span className="text-[10px] block text-brand-muted font-mono">{req.email}</span>
                          </td>
                          <td className="p-3 font-medium text-brand-dark">{req.projectType}</td>
                          <td className="p-3 font-mono text-brand-orange font-semibold">{req.budget}</td>
                          <td className="p-3 text-brand-muted">{req.deadline}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 border text-[9px] font-mono uppercase font-bold rounded-none ${statusColors(req.status)}`}>
                              {req.status}
                            </span>
                          </td>
                          <td className="p-3 space-y-3">
                            <div className="flex flex-wrap gap-1.5">
                              {req.status === 'review' && (
                                <button
                                  id={`admin-btn-progress-${req.id}`}
                                  onClick={() => onUpdateOrderStatus(req.id, 'progress')}
                                  className="px-2 py-1 bg-brand-dark text-white hover:bg-brand-orange transition-colors text-[9px] font-mono uppercase tracking-wider rounded-none cursor-pointer"
                                >
                                  Accept &amp; Progress
                                </button>
                              )}
                              {req.status === 'progress' && (
                                <button
                                  id={`admin-btn-concept-${req.id}`}
                                  onClick={() => onUpdateOrderStatus(req.id, 'concept')}
                                  className="px-2 py-1 bg-brand-dark text-white hover:bg-brand-orange transition-colors text-[9px] font-mono uppercase tracking-wider rounded-none cursor-pointer"
                                >
                                  Deliver Concept
                                </button>
                              )}
                              {req.status === 'concept' && (
                                <button
                                  id={`admin-btn-complete-${req.id}`}
                                  onClick={() => onUpdateOrderStatus(req.id, 'completed')}
                                  className="px-2 py-1 bg-brand-dark text-white hover:bg-brand-orange transition-colors text-[9px] font-mono uppercase tracking-wider rounded-none cursor-pointer"
                                >
                                  Complete Project
                                </button>
                              )}
                            </div>

                            {/* Custom feedback input */}
                            <div className="flex gap-1.5 items-center">
                              <input
                                id={`feedback-input-${req.id}`}
                                type="text"
                                placeholder="Add revisions..."
                                value={adminFeedback[req.id] || ''}
                                onChange={(e) => setAdminFeedback({ ...adminFeedback, [req.id]: e.target.value })}
                                className="bg-brand-bg border border-brand-dark/15 rounded-none px-2 py-1 text-[10px] text-brand-dark focus:outline-none focus:border-brand-dark w-32 font-sans"
                              />
                              <button
                                id={`send-feedback-${req.id}`}
                                onClick={() => {
                                  if (!adminFeedback[req.id]?.trim()) return;
                                  onUpdateOrderStatus(req.id, req.status, adminFeedback[req.id].trim());
                                  setAdminFeedback({ ...adminFeedback, [req.id]: '' });
                                  setLocalNotification('Feedback dispatched directly to client dashboard!');
                                }}
                                className="px-2 py-1 bg-brand-dark text-white text-[9px] font-mono uppercase tracking-wider hover:bg-brand-orange rounded-none cursor-pointer"
                              >
                                Send
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {userRequests.length === 0 && (
                        <tr>
                          <td colSpan={6} className="text-center py-10 text-xs italic text-brand-muted">No custom briefs submitted yet.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

            {/* 3. PUBLISH PORTFOLIO */}
            {adminSection === 'portfolio' && (
              <form onSubmit={handleCreatePort} className="space-y-5 animate-fadeIn">
                <h3 className="text-xl font-serif text-brand-dark font-medium">Publish Project to Portfolio</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-bold">Project Title *</label>
                    <input
                      id="admin-port-title"
                      type="text"
                      required
                      value={newPort.title}
                      onChange={(e) => setNewPort({ ...newPort, title: e.target.value })}
                      placeholder="e.g. Amber Vintage Logo"
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-bold">Client Name</label>
                    <input
                      id="admin-port-client"
                      type="text"
                      value={newPort.client}
                      onChange={(e) => setNewPort({ ...newPort, client: e.target.value })}
                      placeholder="e.g. Amber Vintage Co."
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-bold">Category *</label>
                    <select
                      id="admin-port-cat"
                      value={newPort.category}
                      onChange={(e) => setNewPort({ ...newPort, category: e.target.value as any })}
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    >
                      <option value="logo">Logo Collection</option>
                      <option value="branding">Branding Projects</option>
                      <option value="graphics">Graphic Designs</option>
                      <option value="clothing">Clothing Designs</option>
                      <option value="sketches">Fashion Sketches</option>
                      <option value="client">Client Projects</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-bold">Visual Image URL *</label>
                    <input
                      id="admin-port-img"
                      type="text"
                      required
                      value={newPort.image}
                      onChange={(e) => setNewPort({ ...newPort, image: e.target.value })}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-bold">Project Description *</label>
                  <textarea
                    id="admin-port-desc"
                    required
                    value={newPort.description}
                    onChange={(e) => setNewPort({ ...newPort, description: e.target.value })}
                    rows={4}
                    placeholder="Provide details about design aesthetics, color systems, couture motifs..."
                    className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark resize-none font-sans"
                  />
                </div>

                <button
                  id="admin-publish-port-btn"
                  type="submit"
                  className="bg-brand-dark text-white hover:bg-brand-orange transition-colors text-[10px] font-mono font-bold uppercase tracking-widest px-6 py-3.5 rounded-none cursor-pointer"
                >
                  Publish to Portfolio
                </button>
              </form>
            )}

            {/* 4. PUBLISH BLOG */}
            {adminSection === 'blog' && (
              <form onSubmit={handleCreateBlog} className="space-y-5 animate-fadeIn">
                <h3 className="text-xl font-serif text-brand-dark font-medium">Publish Editorial Fashion Tip / Blog</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-bold">Article Title *</label>
                    <input
                      id="admin-blog-title"
                      type="text"
                      required
                      value={newBlog.title}
                      onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                      placeholder="e.g. Wardrobe Color Coordination Guide"
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-bold">Category *</label>
                    <select
                      id="admin-blog-cat"
                      value={newBlog.category}
                      onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value as any })}
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    >
                      <option value="trends">Fashion Trends</option>
                      <option value="branding">Branding &amp; Design</option>
                      <option value="styling">Styling Guides</option>
                      <option value="color">Color Psychology</option>
                      <option value="tips">Fashion Tips</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-bold">Header Image URL *</label>
                    <input
                      id="admin-blog-img"
                      type="text"
                      required
                      value={newBlog.image}
                      onChange={(e) => setNewBlog({ ...newBlog, image: e.target.value })}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-bold">One-sentence Summary *</label>
                    <input
                      id="admin-blog-summary"
                      type="text"
                      required
                      value={newBlog.summary}
                      onChange={(e) => setNewBlog({ ...newBlog, summary: e.target.value })}
                      placeholder="A brief teaser to show on article listing card..."
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-orange mb-1 font-bold">Article Content *</label>
                  <textarea
                    id="admin-blog-content"
                    required
                    value={newBlog.content}
                    onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                    rows={6}
                    placeholder="Write your beautiful, high-fidelity article paragraphs here..."
                    className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark resize-none font-sans"
                  />
                </div>

                <button
                  id="admin-publish-blog-btn"
                  type="submit"
                  className="bg-brand-dark text-white hover:bg-brand-orange transition-colors text-[10px] font-mono font-bold uppercase tracking-widest px-6 py-3.5 rounded-none cursor-pointer"
                >
                  Publish Article
                </button>
              </form>
            )}

          </div>

        </div>
      ) : (
        /* ==================== USER VIEW ==================== */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* User tab switcher */}
          <div className="lg:col-span-3 flex flex-col gap-2">
            {[
              { id: 'orders', label: 'My Custom Request Briefs', icon: Clipboard },
              { id: 'bookings', label: 'My Consultation Bookings', icon: Calendar },
              { id: 'saved', label: 'Saved Blogs & Wishlist', icon: Bookmark },
              { id: 'chat', label: 'Chat with Designer', icon: MessageSquare }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  id={`user-dash-tab-${tab.id}`}
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-none text-[10px] font-mono font-bold uppercase tracking-widest text-left transition-colors cursor-pointer border ${
                    activeTab === tab.id
                      ? 'bg-brand-dark text-white border-brand-dark'
                      : 'bg-white border-brand-dark/10 text-brand-muted hover:bg-brand-light'
                  }`}
                >
                  <Icon className="w-4 h-4 text-brand-orange" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* User dashboard content viewport */}
          <div className="lg:col-span-9 bg-white border border-brand-dark/10 rounded-none p-6 sm:p-8">
            
            {/* 1. ORDERS / REQUEST BRIEFS */}
            {activeTab === 'orders' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center pb-4 border-b border-brand-dark/10">
                  <h3 className="text-xl font-serif text-brand-dark font-medium">Submitted Design Briefs</h3>
                  <span className="text-[9px] font-mono text-brand-orange uppercase">Node Sync Live</span>
                </div>

                <div className="space-y-4">
                  {userRequests.map((req) => (
                    <div id={`request-card-${req.id}`} key={req.id} className="border border-brand-dark/10 rounded-none p-5 hover:border-brand-dark/30 transition-colors bg-white">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                        <div>
                          <h4 className="text-base font-serif font-medium text-brand-dark">{req.projectType}</h4>
                          <span className="text-[9px] font-mono text-brand-muted">Brief ID: {req.id} • Submitted: {new Date(req.createdAt).toLocaleDateString()}</span>
                        </div>
                        <span className={`px-2.5 py-0.5 border text-[9px] font-mono font-bold uppercase rounded-none ${statusColors(req.status)}`}>
                          {req.status}
                        </span>
                      </div>

                      {/* Timeline status indicator */}
                      <div className="my-5 grid grid-cols-4 gap-2 text-center text-[10px] font-mono uppercase tracking-wider text-brand-muted">
                        {[
                          { key: 'review', label: '1. In Review' },
                          { key: 'progress', label: '2. Designing' },
                          { key: 'concept', label: '3. Concept Ready' },
                          { key: 'completed', label: '4. Finalized' }
                        ].map((step, idx) => {
                          const isActive = req.status === step.key;
                          // Check if step is past
                          const order = ['review', 'progress', 'concept', 'completed'];
                          const currentIdx = order.indexOf(req.status);
                          const isDone = currentIdx >= idx;
                          return (
                            <div key={idx} className="flex flex-col items-center gap-1.5">
                              <div className={`w-3.5 h-3.5 rounded-none border-2 ${isDone ? 'bg-brand-orange border-brand-orange' : 'bg-white border-brand-dark/15'}`} />
                              <span className={`uppercase tracking-widest text-[8px] sm:text-[9px] font-mono font-bold ${isActive ? 'text-brand-orange' : 'text-brand-muted opacity-70'}`}>
                                {step.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="bg-brand-bg p-4 border border-brand-dark/10 text-xs text-brand-muted space-y-2 rounded-none font-sans leading-relaxed">
                        <p><strong className="text-brand-dark font-semibold">Details:</strong> {req.description}</p>
                        {req.feedback && (
                          <div className="mt-3 pt-3 border-t border-brand-dark/10 text-brand-orange font-mono text-[11px] leading-relaxed">
                            <strong>Designer Note:</strong> "{req.feedback}"
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {userRequests.length === 0 && (
                    <div className="text-center py-12 border border-brand-dark/10 rounded-none bg-brand-bg">
                      <p className="text-xs text-brand-muted font-sans italic">You have not submitted any custom design briefs yet.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. BOOKINGS */}
            {activeTab === 'bookings' && (
              <div className="space-y-6 animate-fadeIn">
                <h3 className="text-xl font-serif text-brand-dark font-medium pb-4 border-b border-brand-dark/10">My Consultation Bookings</h3>
                
                <div className="space-y-4">
                  {userBookings.map((b) => (
                    <div id={`booking-card-${b.id}`} key={b.id} className="border border-brand-dark/10 p-4 rounded-none flex justify-between items-center gap-4 hover:border-brand-dark/30 transition-colors bg-white">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-brand-light text-brand-dark border border-brand-dark/10 rounded-none">
                          <Calendar className="w-5 h-5 text-brand-orange" />
                        </div>
                        <div>
                          <h4 className="text-sm font-serif font-medium text-brand-dark">{b.serviceName}</h4>
                          <p className="text-xs text-brand-muted font-mono">{b.date} at {b.time} (US Pacific)</p>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded-none bg-brand-light text-brand-dark border border-brand-dark/10">
                        {b.status}
                      </span>
                    </div>
                  ))}

                  {userBookings.length === 0 && (
                    <p className="text-xs text-brand-muted text-center py-12 italic font-sans border border-brand-dark/10 rounded-none bg-brand-bg">No scheduled video styling calls yet.</p>
                  )}
                </div>
              </div>
            )}

            {/* 3. SAVED BLOGS & WISHLIST */}
            {activeTab === 'saved' && (
              <div className="space-y-6 animate-fadeIn">
                <h3 className="text-xl font-serif text-brand-dark font-medium pb-4 border-b border-brand-dark/10">Bookmarked Fashion Insights</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedBlogs.map((b) => (
                    <div id={`saved-blog-card-${b.id}`} key={b.id} className="bg-brand-bg p-4 rounded-none border border-brand-dark/10 space-y-2">
                      <h4 className="text-sm font-serif font-medium text-brand-dark line-clamp-1">{b.title}</h4>
                      <p className="text-xs text-brand-muted line-clamp-2 font-sans">{b.summary}</p>
                    </div>
                  ))}

                  {savedBlogs.length === 0 && (
                    <p className="text-xs text-brand-muted col-span-2 text-center py-12 italic font-sans border border-brand-dark/10 rounded-none bg-brand-bg">No saved blogs yet.</p>
                  )}
                </div>
              </div>
            )}

            {/* 4. CHAT WITH DESIGNER */}
            {activeTab === 'chat' && (
              <div className="space-y-4 animate-fadeIn flex flex-col h-[500px]">
                <div className="flex items-center gap-3 pb-3 border-b border-brand-dark/10">
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100"
                      alt="Shhalini"
                      className="w-10 h-10 rounded-none object-cover border border-brand-dark/10"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-brand-olive border-2 border-white rounded-none" />
                  </div>
                  <div>
                    <h4 className="text-sm font-serif font-medium text-brand-dark">Shhalini</h4>
                    <span className="text-[9px] text-brand-muted font-mono uppercase tracking-widest block">Lead Designer • Active Now</span>
                  </div>
                </div>

                {/* Chat Log Message bubble list */}
                <div className="flex-grow overflow-y-auto space-y-4 p-4 bg-brand-bg rounded-none border border-brand-dark/10 max-h-[340px]">
                  {chatMessages.map((msg, idx) => {
                    const isUser = msg.sender === 'user';
                    return (
                      <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] rounded-none p-3.5 shadow-none text-xs leading-relaxed ${
                          isUser
                            ? 'bg-brand-dark text-white border border-brand-dark'
                            : 'bg-white border border-brand-dark/10 text-brand-dark'
                        }`}>
                          <p className="font-sans">{msg.text}</p>
                          <span className="block text-[9px] opacity-75 text-right mt-1.5 font-mono uppercase tracking-wider">{msg.time}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Chat Input form */}
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    id="chat-input-text"
                    type="text"
                    placeholder="Type your design query..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-grow bg-white border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                  />
                  <button
                    id="send-chat-msg-btn"
                    type="submit"
                    className="p-3.5 bg-brand-dark hover:bg-brand-orange text-white border border-brand-dark rounded-none transition-colors cursor-pointer flex items-center justify-center"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
