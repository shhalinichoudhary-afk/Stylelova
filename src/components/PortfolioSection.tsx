import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, ExternalLink, ArrowRight, X, Sparkles, Sliders } from 'lucide-react';
import { PortfolioItem, PortfolioCategory } from '../types';

interface PortfolioSectionProps {
  portfolio: PortfolioItem[];
  onLikeItem: (id: string) => void;
  onNavigateToRequest: () => void;
}

export default function PortfolioSection({ portfolio, onLikeItem, onNavigateToRequest }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  // Before-After Slider local state
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0-100)
  const [isResizing, setIsResizing] = useState(false);

  const categories: { id: PortfolioCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'logo', label: 'Logos' },
    { id: 'branding', label: 'Branding Systems' },
    { id: 'graphics', label: 'Graphic Designs' },
    { id: 'clothing', label: 'Clothing Collections' },
    { id: 'sketches', label: 'Fashion Sketches' },
    { id: 'client', label: 'Client Showcases' }
  ];

  const filteredPortfolio = portfolio.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.client && item.client.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleSliderMove = (clientX: number, containerRect: DOMRect) => {
    const x = clientX - containerRect.left;
    const percentage = Math.max(0, Math.min(100, (x / containerRect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    if (e.touches[0]) {
      handleSliderMove(e.touches[0].clientX, rect);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isResizing || e.buttons === 1) {
      const container = e.currentTarget;
      const rect = container.getBoundingClientRect();
      handleSliderMove(e.clientX, rect);
    }
  };

  // Find an item with before & after image for our showcase section
  const beforeAfterItem = portfolio.find(item => item.beforeImage && item.afterImage) || portfolio[0];

  return (
    <section id="portfolio-section" className="bg-brand-bg py-20 border-b border-brand-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header and Title */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-muted block mb-2">02 / Our Creative Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark">
            Curated Business Designs &amp; Couture Concepts
          </h2>
          <div className="w-16 h-[1.5px] bg-brand-dark/25 mx-auto mt-4" />
        </div>

        {/* Before & After Interaction Showcase Box */}
        {beforeAfterItem && beforeAfterItem.beforeImage && beforeAfterItem.afterImage && (
          <div className="mb-20 bg-white border border-brand-dark/10 p-6 sm:p-10 rounded-none max-w-5xl mx-auto">
            <div className="lg:grid lg:grid-cols-12 lg:gap-10 items-center">
              <div className="lg:col-span-5 mb-8 lg:mb-0">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-brand-bg text-[9px] font-mono font-bold tracking-widest text-brand-orange border border-brand-dark/10 mb-4 uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  Visual Transformation
                </div>
                <h3 className="text-2xl font-serif text-brand-dark mb-3 font-medium">
                  Concept Sketch to Polished Brand
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed mb-6 font-sans">
                  Experience how we translate raw concepts, hand-drawn fashion templates, and design sketches into production-ready graphics, logos, and clothing deliverables. Drag the slider to compare the sketch with the final asset.
                </p>
                <div className="space-y-3 font-mono text-[10px] tracking-wider uppercase text-brand-muted">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-brand-muted" />
                    <span className="text-brand-dark font-semibold">Before:</span>
                    <span>Raw exploratory sketch</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-brand-orange" />
                    <span className="text-brand-dark font-semibold">After:</span>
                    <span>High-fidelity vector asset</span>
                  </div>
                </div>
              </div>

              {/* Slider Component */}
              <div className="lg:col-span-7">
                <div
                  className="relative h-80 sm:h-96 rounded-none overflow-hidden select-none border border-brand-dark/10 cursor-ew-resize bg-brand-bg"
                  onMouseMove={handleMouseMove}
                  onTouchMove={handleTouchMove}
                  onMouseDown={() => setIsResizing(true)}
                  onMouseUp={() => setIsResizing(false)}
                  onMouseLeave={() => setIsResizing(false)}
                >
                  {/* Before Image (Behind) */}
                  <img
                    src={beforeAfterItem.beforeImage}
                    alt="Before Sketch"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-brand-dark text-white px-2.5 py-1 rounded-none text-[9px] font-mono uppercase tracking-widest z-10">
                    Before (Sketch)
                  </div>

                  {/* After Image (Foreground with Clip Path) */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
                    }}
                  >
                    <img
                      src={beforeAfterItem.afterImage}
                      alt="After Vector"
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute top-4 right-4 bg-brand-orange text-white px-2.5 py-1 rounded-none text-[9px] font-mono uppercase tracking-widest z-10">
                    After (Polished)
                  </div>

                  {/* Sliding Handle Bar */}
                  <div
                    className="absolute top-0 bottom-0 w-[2px] bg-white cursor-ew-resize z-20 shadow-lg"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-none bg-brand-dark text-white border border-white flex items-center justify-center shadow-md pointer-events-none">
                      <Sliders className="w-3.5 h-3.5 rotate-90" />
                    </div>
                  </div>
                </div>
                <div className="text-center text-[10px] font-mono text-brand-orange mt-3.5 uppercase tracking-[0.2em]">
                  ← Slide Left or Right to Contrast →
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-12 pb-8 border-b border-brand-dark/10">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                id={`portfolio-cat-${cat.id}`}
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 text-[9px] font-mono font-bold tracking-widest uppercase transition-all duration-300 rounded-none cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-brand-dark text-white'
                    : 'bg-white text-brand-muted border border-brand-dark/10 hover:bg-brand-light hover:text-brand-dark'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <input
              id="portfolio-search-input"
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-brand-dark/15 rounded-none pl-10 pr-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
            />
            <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-3" />
          </div>
        </div>

        {/* Portfolio Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPortfolio.map((item) => (
              <motion.div
                id={`portfolio-item-card-${item.id}`}
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-brand-dark/10 rounded-none overflow-hidden group hover:border-brand-dark/30 transition-all flex flex-col justify-between"
              >
                {/* Image Wrap */}
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-light">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-dark/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      id={`view-details-btn-${item.id}`}
                      onClick={() => setSelectedItem(item)}
                      className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-white uppercase tracking-widest bg-brand-dark px-4 py-2.5 border border-white/10 hover:bg-brand-orange transition-colors cursor-pointer"
                    >
                      View Project
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Category Tag */}
                  <span className="absolute top-4 left-4 bg-brand-dark/90 text-white text-[9px] font-mono tracking-widest uppercase px-2.5 py-1">
                    {item.category}
                  </span>
                </div>

                {/* Text Wrap */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h4 className="text-base font-serif text-brand-dark group-hover:text-brand-orange transition-colors font-medium">
                        {item.title}
                      </h4>
                      {/* Interactive Like Button */}
                      <button
                        id={`like-port-btn-${item.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onLikeItem(item.id);
                        }}
                        className="flex items-center gap-1 text-xs text-brand-muted hover:text-brand-orange transition-colors cursor-pointer"
                      >
                        <Heart className="w-3.5 h-3.5 fill-transparent stroke-current hover:fill-brand-orange hover:stroke-brand-orange" />
                        <span className="font-mono text-[10px]">{item.likes}</span>
                      </button>
                    </div>
                    <p className="text-xs text-brand-muted line-clamp-2 leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-brand-dark/5 mt-6 pt-4 text-[9px] font-mono uppercase tracking-wider text-brand-muted">
                    <span>Client: {item.client || 'StyleLova Studio'}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPortfolio.length === 0 && (
          <div className="text-center py-20 bg-white border border-brand-dark/10 rounded-none">
            <p className="text-sm text-brand-muted mb-4 font-sans">No portfolio items matched your search.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange underline cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* CTA section bottom */}
        <div className="mt-24 text-center bg-brand-light border border-brand-dark/10 p-8 sm:p-12 max-w-4xl mx-auto rounded-none">
          <h3 className="text-2xl font-serif text-brand-dark mb-3 font-medium">Inspired by our Work?</h3>
          <p className="text-xs text-brand-muted max-w-xl mx-auto mb-8 font-sans leading-relaxed">
            Let us design your company logo, launch your brand guidelines, create custom t-shirt layouts, or deliver hand-drawn saree patterns.
          </p>
          <button
            id="portfolio-cta-request"
            onClick={onNavigateToRequest}
            className="inline-flex items-center gap-2 bg-brand-dark text-white px-6 py-3.5 text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-brand-orange transition-colors group cursor-pointer rounded-none"
          >
            Start Custom Request
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Project Detail Modal Overlay */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 bg-brand-dark/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-brand-dark/15 overflow-hidden shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col rounded-none"
            >
              <div className="flex justify-between items-center px-6 py-4 border-b border-brand-dark/10">
                <h3 className="text-base font-serif text-brand-dark font-medium">{selectedItem.title}</h3>
                <button
                  id="close-modal-btn"
                  onClick={() => setSelectedItem(null)}
                  className="p-1 text-brand-muted hover:bg-brand-light hover:text-brand-dark transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-6 space-y-6">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full aspect-[16/9] object-cover rounded-none bg-brand-light border border-brand-dark/5"
                  referrerPolicy="no-referrer"
                />

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-brand-dark text-white text-[9px] font-mono tracking-widest uppercase px-2.5 py-1">
                      {selectedItem.category}
                    </span>
                    {selectedItem.client && (
                      <span className="bg-brand-light text-brand-dark text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 border border-brand-dark/10">
                        Client: {selectedItem.client}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-brand-dark leading-relaxed font-sans">
                    {selectedItem.description}
                  </p>
                  <p className="text-[11px] text-brand-muted leading-relaxed italic font-sans border-t border-brand-dark/5 pt-4">
                    Project finalized on <span className="font-semibold text-brand-dark">{selectedItem.date}</span> as part of our premium visual consultation and design workflow. StyleLova takes pride in high aesthetic craftsmanship, pixel-precision alignment, and couture originality.
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center px-6 py-4 bg-brand-bg border-t border-brand-dark/10">
                <div className="text-[9px] font-mono uppercase tracking-wider text-brand-muted">
                  ID: <span className="text-brand-dark">{selectedItem.id}</span>
                </div>
                <button
                  id="modal-request-similar-btn"
                  onClick={() => {
                    setSelectedItem(null);
                    onNavigateToRequest();
                  }}
                  className="bg-brand-dark text-white hover:bg-brand-orange transition-colors text-[10px] font-mono font-bold uppercase tracking-widest px-4 py-3 rounded-none cursor-pointer"
                >
                  Request Similar Project
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
