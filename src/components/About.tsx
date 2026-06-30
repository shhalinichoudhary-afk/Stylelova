import { motion } from 'motion/react';
import { Sparkles, ShieldCheck, Heart, Award, Compass, Eye } from 'lucide-react';

export default function About() {
  const values = [
    { title: 'Artisanal Craftsmanship', desc: 'Every line drawn, color matched, and pattern sketched is done with meticulous care and artistic precision.', icon: Sparkles },
    { title: 'Identity Integrity', desc: 'We do not build generic templates. We build bespoke visual systems tailored strictly to your company’s unique core story.', icon: ShieldCheck },
    { title: 'Human Centered Styling', desc: 'Fashion is emotional. Our consultations empower clients by finding outfits that spark inner confidence and style.', icon: Heart }
  ];

  return (
    <section id="about-section" className="bg-brand-bg py-20 border-b border-brand-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story Section */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center mb-24">
          <div className="lg:col-span-6 relative">
            <img
              src="https://images.unsplash.com/photo-1534126511673-b6899657816a?auto=format&fit=crop&q=80&w=800"
              alt="Shhalini in her design studio"
              className="w-full aspect-[4/5] object-cover rounded-none border border-brand-dark/15 shadow-none"
              referrerPolicy="no-referrer"
            />
            {/* Experience Stats Badge */}
            <div className="absolute -bottom-6 -left-6 bg-brand-dark text-white p-6 rounded-none flex items-center gap-4 border border-white/10 shadow-none">
              <div className="text-4xl font-bold font-serif text-brand-orange">8+</div>
              <div className="text-[9px] font-mono uppercase tracking-[0.2em] leading-tight">
                Years of Artisan<br />Design Craft
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 mt-12 lg:mt-0 space-y-6">
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-muted block">Our Story &amp; Vision</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark leading-tight font-medium">
              Bespoke Business Branding &amp; Couture Innovation
            </h2>
            <p className="text-xs text-brand-muted leading-relaxed font-sans">
              Founded by Shhalini, StyleLova is an elite creative studio designed to bridge the gap between business visual branding and couture fashion education. After years of designing for top agencies and bridal labels, Shhalini envisioned a unified workspace where entrepreneurs could commission logos and branding guidelines while fashion lovers could seek tailored styling consultations and bespoke couture patterns.
            </p>
            <p className="text-xs text-brand-muted leading-relaxed font-sans">
              Today, StyleLova stands as a sanctuary of tasteful aesthetics. From high-contrast cyberpunk streetwear graphics to delicate, hand-illustrated saree templates, our mission is to deliver world-class design services that represent your unique visual signature.
            </p>

            {/* Mission & Vision Mini Bento */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-white border border-brand-dark/10 p-5 rounded-none shadow-none">
                <div className="flex items-center gap-2 mb-2 text-brand-orange">
                  <Compass className="w-4 h-4 text-brand-dark" />
                  <span className="text-[9px] font-mono uppercase tracking-widest font-bold">Our Mission</span>
                </div>
                <p className="text-[11px] text-brand-muted leading-relaxed font-sans">
                  To provide startups, fashion brands, and individuals with accessible, elite design solutions that amplify brand authority and personal confidence.
                </p>
              </div>

              <div className="bg-white border border-brand-dark/10 p-5 rounded-none shadow-none">
                <div className="flex items-center gap-2 mb-2 text-brand-orange">
                  <Eye className="w-4 h-4 text-brand-dark" />
                  <span className="text-[9px] font-mono uppercase tracking-widest font-bold">Our Vision</span>
                </div>
                <p className="text-[11px] text-brand-muted leading-relaxed font-sans">
                  To establish a premier global design node where artisanal creativity, structured brand guidelines, and custom couture apparel converge.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values Section */}
        <div className="mb-24">
          <div className="text-center mb-14">
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-muted block mb-2">Fundamental Pillars</span>
            <h3 className="text-2xl font-serif text-brand-dark font-medium">The Values We Sew Into Every Project</h3>
            <div className="w-12 h-[1px] bg-brand-dark/25 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="bg-white border border-brand-dark/10 rounded-none p-6 sm:p-8 hover:border-brand-dark/30 transition-colors flex flex-col items-center text-center space-y-4">
                  <div className="p-3 bg-brand-light text-brand-dark border border-brand-dark/10 rounded-none">
                    <Icon className="w-6 h-6 text-brand-orange" />
                  </div>
                  <h4 className="text-base font-serif text-brand-dark font-medium">{val.title}</h4>
                  <p className="text-xs text-brand-muted leading-relaxed font-sans">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience & Recognitions */}
        <div className="bg-brand-dark text-white rounded-none p-8 sm:p-12 border border-brand-dark/15">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            {[
              { val: '200+', label: 'Successful Launches', icon: Award },
              { val: '98%', label: 'Client Satisfaction', icon: Heart },
              { val: '8+', label: 'Design Years', icon: Compass },
              { val: '100%', label: 'Bespoke Originality', icon: Sparkles }
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="pt-6 md:pt-0 space-y-2 first:pt-0 first:pl-0">
                  <div className="text-3xl font-bold font-serif text-brand-orange flex items-center justify-center gap-1.5">
                    <Icon className="w-5 h-5 text-white opacity-85" />
                    {stat.val}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-300">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
