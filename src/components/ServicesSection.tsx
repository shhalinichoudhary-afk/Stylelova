import React from 'react';
import { Compass, Sparkles, Shirt, MessageSquare, ArrowRight, Check } from 'lucide-react';
import { ServiceItem, ServiceCategory } from '../types';

interface ServicesSectionProps {
  services: ServiceItem[];
  onNavigateToBooking: () => void;
  onNavigateToRequest: () => void;
}

export default function ServicesSection({ services, onNavigateToBooking, onNavigateToRequest }: ServicesSectionProps) {
  
  // Icon selector helper
  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass': return Compass;
      case 'Sparkles': return Sparkles;
      case 'Shirt': return Shirt;
      case 'User': return MessageSquare;
      default: return Sparkles;
    }
  };

  const categories: { id: ServiceCategory; title: string; subtitle: string }[] = [
    { id: 'illustration', title: 'Business Illustration', subtitle: 'Elevate your core company branding and logos with artisan sketch graphics.' },
    { id: 'graphics', title: 'Graphic Design', subtitle: 'High-impact layout designs, social grid templates, posters, and print menus.' },
    { id: 'clothing', title: 'Clothing Design', subtitle: 'Original garment sketches, high-energy streetwear vectors, and traditional couture.' },
    { id: 'consultation', title: 'Fashion Consultation', subtitle: 'Tailored seasonal trend forecasting, 1-on-1 styling call, and capsule wardrobe mapping.' }
  ];

  return (
    <section id="services-section" className="bg-brand-bg py-20 border-b border-brand-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-muted block mb-2">01 / Creative Offerings</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark">Artisanal Creative Solutions</h2>
          <div className="w-16 h-[1.5px] bg-brand-dark/25 mx-auto mt-4" />
        </div>

        {/* Categories of Services */}
        <div className="space-y-24">
          {categories.map((cat, idx) => {
            const catServices = services.filter(s => s.category === cat.id);
            const isEven = idx % 2 === 0;

            return (
              <div key={cat.id} className={`lg:grid lg:grid-cols-12 lg:gap-12 items-start ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                
                {/* Text descriptor */}
                <div className={`lg:col-span-4 space-y-4 mb-8 lg:mb-0 ${isEven ? 'lg:pr-8' : 'lg:pl-8 lg:order-last'}`}>
                  <span className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-brand-orange block">
                    Category 0{idx + 1}
                  </span>
                  <h3 className="text-2xl font-serif text-brand-dark font-medium">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed font-sans">
                    {cat.subtitle}
                  </p>
                  <div className="pt-4 flex flex-col gap-3">
                    <button
                      id={`srv-cat-btn-brief-${cat.id}`}
                      onClick={onNavigateToRequest}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-brand-dark hover:text-brand-orange transition-colors self-start cursor-pointer"
                    >
                      Commission Custom Layout
                      <ArrowRight className="w-3.5 h-3.5 text-brand-orange" />
                    </button>
                    {cat.id === 'consultation' && (
                      <button
                        onClick={onNavigateToBooking}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-brand-orange hover:text-brand-dark transition-colors self-start cursor-pointer"
                      >
                        Book Calendar Consultation
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Service Cards Grid inside this category */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {catServices.map((service) => {
                    const IconComponent = getIcon(service.iconName);
                    return (
                      <div
                        id={`service-card-${service.id}`}
                        key={service.id}
                        className="bg-white border border-brand-dark/10 p-8 flex flex-col justify-between hover:border-brand-dark/30 transition-all rounded-none"
                      >
                        <div className="space-y-6">
                          <div className="flex justify-between items-start">
                            <div className="p-2.5 bg-brand-dark text-white rounded-none">
                              <IconComponent className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-mono font-bold text-brand-orange bg-brand-bg border border-brand-dark/10 px-3 py-1 rounded-none">
                              {service.priceRange}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-base font-serif font-medium text-brand-dark">{service.title}</h4>
                            <p className="text-xs text-brand-muted leading-relaxed mt-2 font-sans">{service.description}</p>
                          </div>

                          <div className="border-t border-brand-dark/10 pt-4 space-y-2">
                            <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-brand-muted font-bold block mb-1">
                              Included Deliverables:
                            </span>
                            {service.deliverables.map((del, i) => (
                              <div key={i} className="flex items-start gap-2 text-xs text-brand-muted font-sans">
                                <Check className="w-3.5 h-3.5 text-brand-orange mt-0.5 flex-shrink-0" />
                                <span>{del}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <button
                          id={`service-book-btn-${service.id}`}
                          onClick={onNavigateToBooking}
                          className="mt-8 w-full text-center bg-[#F9F7F2] hover:bg-brand-dark hover:text-white transition-colors border border-brand-dark/15 rounded-none py-3 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-brand-dark cursor-pointer"
                        >
                          Book Service Now
                        </button>
                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
