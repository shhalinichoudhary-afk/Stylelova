import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Paintbrush, Shirt, MessageSquare, Compass } from 'lucide-react';

interface HeroProps {
  onNavigate: (tab: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const categories = [
    {
      num: '01',
      title: 'Business Illustration',
      desc: 'Bespoke hand-crafted logos, brand identity, and custom illustrations.',
      icon: Paintbrush,
      color: 'bg-brand-light text-brand-dark',
      hoverColor: 'hover:bg-brand-orange hover:text-white',
      tab: 'services'
    },
    {
      num: '02',
      title: 'Graphic Design',
      desc: 'High-impact social media posts, elegant brochures, print collateral, and menus.',
      icon: Compass,
      color: 'bg-white text-brand-dark',
      hoverColor: 'hover:bg-brand-olive hover:text-white',
      tab: 'services'
    },
    {
      num: '03',
      title: 'Apparel Design & Sketches',
      desc: 'From high-energy streetwear vectors to elegant traditional couture & bridal sketches.',
      icon: Shirt,
      color: 'bg-brand-light text-brand-dark',
      hoverColor: 'hover:bg-brand-orange hover:text-white',
      tab: 'services'
    },
    {
      num: '04',
      title: 'Fashion Consultation',
      desc: 'Personalized color matchmaking, seasonal trend forecasting, and capsule styling.',
      icon: MessageSquare,
      color: 'bg-white text-brand-dark',
      hoverColor: 'hover:bg-brand-olive hover:text-white',
      tab: 'services'
    }
  ];

  return (
    <div id="hero-section" className="relative overflow-hidden bg-brand-bg pt-12 pb-20 lg:pt-16 lg:pb-28">
      {/* Geometric background grid lines */}
      <div className="absolute inset-0 grid grid-cols-12 opacity-[0.03] pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border-r border-brand-dark h-full" />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-brand-dark/15 text-[9px] font-mono font-bold tracking-[0.25em] text-brand-muted uppercase mb-8">
                <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                Where Creativity Meets Couture &amp; Branding
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6.5xl font-serif leading-[1.08] text-brand-dark tracking-tight mb-8">
                Elevating Brands through <span className="text-brand-muted italic font-serif">Artisan Illustration</span> &amp; Custom Fashion
              </h1>

              <p className="text-base text-brand-muted/90 leading-relaxed max-w-xl mb-10 font-sans">
                Welcome to StyleLova. We deliver custom business branding, graphic illustration, custom streetwear sketches, and traditional couture designs, combined with professional personal style consultations.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-14">
                <button
                  id="hero-cta-request"
                  onClick={() => onNavigate('request')}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-brand-dark text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-brand-orange hover:text-white transition-all duration-300 rounded-none group"
                >
                  Request Custom Design
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  id="hero-cta-bookings"
                  onClick={() => onNavigate('bookings')}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-brand-dark text-brand-dark text-xs uppercase tracking-[0.2em] font-semibold hover:bg-brand-dark hover:text-white transition-all duration-300 rounded-none"
                >
                  Book Styling Call
                </button>
              </div>
            </motion.div>
          </div>

          {/* Visual Display Carousel / Banner */}
          <div className="lg:col-span-5 mt-12 lg:mt-0 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Elegant stacked sharp-cornered card design */}
              <div className="aspect-[4/5] rounded-none overflow-hidden border border-brand-dark/20 bg-white p-3 relative group">
                <div className="w-full h-full border border-brand-dark/15 relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800"
                    alt="Premium Creative Workspace and Styling"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-brand-dark/95 p-6 border-t border-white/15">
                    <div className="text-[9px] font-mono text-brand-orange tracking-widest uppercase mb-1">
                      Designer Profile
                    </div>
                    <h3 className="text-xl font-serif text-white mb-2">
                      Shhalini
                    </h3>
                    <p className="text-xs text-brand-light/80 leading-relaxed font-sans italic">
                      "Design is the silent ambassador of your brand and the loudest statement of your personality."
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating sharp-cornered badge */}
              <div className="absolute -bottom-6 -right-4 bg-white p-4 border border-brand-dark/15 flex items-center gap-3">
                <div className="flex -space-x-1.5">
                  <img
                    className="w-8 h-8 rounded-none border border-brand-dark/10 object-cover"
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100"
                    alt="User"
                    referrerPolicy="no-referrer"
                  />
                  <img
                    className="w-8 h-8 rounded-none border border-brand-dark/10 object-cover"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
                    alt="User"
                    referrerPolicy="no-referrer"
                  />
                  <img
                    className="w-8 h-8 rounded-none border border-brand-dark/10 object-cover"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
                    alt="User"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold text-brand-dark tracking-tight">98% Success Rate</div>
                  <div className="text-[9px] font-mono text-brand-orange uppercase tracking-widest">
                    ★ 5.0 Rated (200+ Reviews)
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Categories Bento Grid Section */}
        <div className="mt-24 border-t border-brand-dark/10 pt-16">
          <div className="text-center mb-16">
            <h2 className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-muted mb-3">01 / Our Creative Expertise</h2>
            <p className="text-3xl sm:text-4xl font-serif text-brand-dark">Full-Circle Craft &amp; Style Solutions</p>
            <div className="w-24 h-[1px] bg-brand-dark/20 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-brand-dark/10">
            {categories.map((cat, idx) => {
              const IconComp = cat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onClick={() => onNavigate(cat.tab)}
                  className={`border-r border-b border-brand-dark/10 p-8 cursor-pointer flex flex-col justify-between transition-colors duration-300 ${cat.color} ${cat.hoverColor} group`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-8">
                      <span className="text-[10px] font-mono tracking-widest text-brand-muted group-hover:text-white/80">{cat.num}</span>
                      <div className="p-2 border border-brand-dark/10 group-hover:border-white/20">
                        <IconComp className="w-4 h-4 transition-transform group-hover:scale-110" />
                      </div>
                    </div>
                    <h4 className="text-lg font-serif text-brand-dark mb-3 group-hover:text-white transition-colors">
                      {cat.title}
                    </h4>
                    <p className="text-xs text-brand-muted leading-relaxed group-hover:text-white/80 font-sans">
                      {cat.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 mt-8 text-[10px] uppercase tracking-widest font-mono text-brand-muted group-hover:text-white">
                    Explore Details
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
