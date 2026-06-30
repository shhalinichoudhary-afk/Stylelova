import { PortfolioItem, ServiceItem, BlogPost, Review } from '../types';

export const INITIAL_SERVICES: ServiceItem[] = [
  // Business Illustration
  {
    id: 'logo-design',
    title: 'Custom Logo & Visual Identity',
    category: 'illustration',
    description: 'We craft iconic, timeless logos that represent your brand story. Includes mood boards, typography selection, color palette definition, and usage guidelines.',
    priceRange: '₹29,000 - ₹66,000',
    deliverables: ['3 Custom Concepts', 'High-Res Vector Files (AI, SVG, PDF)', 'Brand Guidelines Booklet', 'Social Media Kit'],
    iconName: 'Compass'
  },
  {
    id: 'brand-identity',
    title: 'Complete Brand Identity Pack',
    category: 'illustration',
    description: 'A comprehensive branding solution. We define your brand voice, assets, guidelines, and corporate stationary to establish a consistent, professional market presence.',
    priceRange: '₹66,000 - ₹1,50,000',
    deliverables: ['Logo System (Primary, Secondary, Submark)', 'Full Brand Guidelines Document', 'Business Card & Letterhead Design', 'Packaging Mockups'],
    iconName: 'Sparkles'
  },
  // Graphic Design
  {
    id: 'social-media',
    title: 'Social Media Grid & Post Design',
    category: 'graphics',
    description: 'Stop the scroll with high-impact, custom social media templates and graphics tailored specifically to your marketing campaigns and target audience.',
    priceRange: '₹12,000 - ₹37,000',
    deliverables: ['9 Editable Canva/Figma Templates', 'Custom Highlight Icons', 'Bespoke Campaign Banner', 'Layout Configuration Guide'],
    iconName: 'Instagram'
  },
  {
    id: 'marketing-print',
    title: 'Marketing Collateral (Flyers, Posters, Menus)',
    category: 'graphics',
    description: 'Beautiful, print-ready designs for menus, brochures, pamphlets, and posters that present information in a stunning, readable format.',
    priceRange: '₹10,000 - ₹29,000',
    deliverables: ['Double-Sided Print-Ready Layout', 'Custom Illustrations/Graphics', 'Source Files (InDesign/Illustrator/PDF)', 'Unlimited Revisions'],
    iconName: 'FileText'
  },
  // Clothing Design
  {
    id: 'streetwear-casual',
    title: 'Streetwear & Casual Apparel Layouts',
    category: 'clothing',
    description: 'Modern, high-energy apparel designs including custom hoodies, t-shirts, jackets, and accessories with print-ready vector artwork.',
    priceRange: '₹20,000 - ₹50,000',
    deliverables: ['3 Original Apparel Concepts', 'Front & Back Vector Mockups', 'Production-Ready Tech Pack', 'Colorways Selection'],
    iconName: 'Shirt'
  },
  {
    id: 'ethnic-couture',
    title: 'Traditional & Couture Sketches',
    category: 'clothing',
    description: 'Bespoke sketches and pattern layout details for ethnic couture, including Sarees, Lehengas, and fusion wear with intricate embroidery guides.',
    priceRange: '₹33,000 - ₹99,000',
    deliverables: ['Hand-drawn Digital Illustration', 'Embroidery & Embellishment Detail Sheet', 'Fabric & Color Consultation', 'Measurements & Cut Guide'],
    iconName: 'Palette'
  },
  // Fashion Consultation
  {
    id: 'personal-styling',
    title: '1-on-1 Personal Styling Consultation',
    category: 'consultation',
    description: 'A tailored fashion experience. We analyze your body type, color profile, and lifestyle to build a custom wardrobe blueprint that makes styling effortless.',
    priceRange: '₹12,000 / session',
    deliverables: ['60-Minute Video Consultation', 'Personalized Color Palette Analysis', 'Curated Wardrobe Capsule (20 Items)', 'Direct Shopping Links'],
    iconName: 'User'
  },
  {
    id: 'trend-forecasting',
    title: 'B2B Fashion Trend Forecasting',
    category: 'consultation',
    description: 'In-depth seasonal trend, color, and textile forecasting reports for boutiques and clothing brands looking to stay ahead of the curve.',
    priceRange: '₹41,000 - ₹1,24,000',
    deliverables: ['Comprehensive Trend Forecasting PDF', 'Key Silhouette & Fabric Analyses', 'Exclusive Mood Boards & Swatch Guides', 'Interactive Presentation'],
    iconName: 'TrendingUp'
  }
];

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'Luminary Skin Branding',
    category: 'logo',
    description: 'Sophisticated minimalist visual identity for an organic skincare boutique. Built on calm tones and clean typography.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
    client: 'Luminary Skin LLC',
    date: 'March 2026',
    beforeImage: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=800', // hand-drawn sketch style
    afterImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800', // final logo/packaging style
    likes: 124
  },
  {
    id: 'port-2',
    title: 'CyberVibe Streetwear Capsule',
    category: 'clothing',
    description: 'A high-contrast cyberpunk inspired streetwear lineup, featuring distressed details and glitch-art screenprints.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    client: 'Vibe Apparel Co.',
    date: 'May 2026',
    likes: 248
  },
  {
    id: 'port-3',
    title: 'Royal Ivory Saree Sketch',
    category: 'sketches',
    description: 'An intricate, hand-illustrated design for an ivory silk saree with traditional zari gold border work and heavy pallu details.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
    client: 'Ananya Bridal Couture',
    date: 'January 2026',
    likes: 189
  },
  {
    id: 'port-4',
    title: 'Aura Cafe Visual Identity',
    category: 'branding',
    description: 'Complete brand identity for a botanical aesthetic coffee house, including menus, logos, signage, and packaging stamps.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    client: 'Aura Botanical Cafe',
    date: 'February 2026',
    likes: 156
  },
  {
    id: 'port-5',
    title: 'Minimalist Poster Series',
    category: 'graphics',
    description: 'A series of Bauhaus-inspired abstract posters designed for architectural exhibitions, utilizing strict grids and organic geometry.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800',
    client: 'Metropolitan Design Council',
    date: 'April 2026',
    likes: 92
  },
  {
    id: 'port-6',
    title: 'Ethereal Bridal Lehenga',
    category: 'sketches',
    description: 'Exclusive crimson and rose-gold hand-embroidered bridal lehenga sketch with digital detailing and silk overlay mockups.',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800',
    client: 'Meera Chawla Custom',
    date: 'June 2026',
    likes: 312
  },
  {
    id: 'port-7',
    title: 'Sanskrit Devotional Logo',
    category: 'logo',
    description: 'A custom hand-crafted typographic logo using sacred geometry and Sanskrit-inspired modern calligraphy for a premium wellness retreat in Rishikesh.',
    image: 'https://images.unsplash.com/photo-1602192103300-47e66756152e?auto=format&fit=crop&q=80&w=800',
    client: 'Sutra Yoga Retreats',
    date: 'January 2026',
    likes: 142
  },
  {
    id: 'port-8',
    title: 'Midnight Banarasi Silk Lehenga Sketch',
    category: 'sketches',
    description: 'Detailed fashion sketch of a deep navy blue and silver-brocade lehenga, specifying authentic zari borders and sheer organza dupatta motif layout.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800',
    client: 'Varanasi Heritage House',
    date: 'June 2026',
    likes: 215
  },
  {
    id: 'port-9',
    title: 'Aura Tea Co. Packaging System',
    category: 'client',
    description: 'Organic luxury loose-leaf tea packaging tins featuring delicate botanical ink drawings and hand-stamped metallic copper foil labels.',
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800',
    client: 'Aura Tea Corporation',
    date: 'February 2026',
    likes: 198
  },
  {
    id: 'port-10',
    title: 'Modernist Nehru Jacket Capsule',
    category: 'clothing',
    description: 'A premium gender-neutral outerwear capsule blending heritage Nehru collars with high-tech water-resistant performance fabrics and matte-black hardware.',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800',
    client: 'Delhi Couture Collective',
    date: 'March 2026',
    likes: 204
  },
  {
    id: 'port-11',
    title: 'Solace Resort & Spa Brand Guidelines',
    category: 'branding',
    description: 'Full comprehensive branding package including corporate stationeries, responsive emblem logos, bespoke earthy color schemes, and photography art-direction blueprints.',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=800',
    client: 'Solace Hospitality Group',
    date: 'May 2026',
    likes: 110
  },
  {
    id: 'port-12',
    title: 'Neo-Deco Event Exhibition Posters',
    category: 'graphics',
    description: 'A series of high-impact geometric event brochures and poster layouts using luxury high-contrast gold-foil effect elements on charcoal linen texture backgrounds.',
    image: 'https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&q=80&w=800',
    client: 'San Francisco Art Society',
    date: 'April 2026',
    likes: 177
  },
  {
    id: 'port-13',
    title: 'Lotus Blossom Bridal Saree Sketch',
    category: 'sketches',
    description: 'Digital couture sketch displaying intricate hand-embroidery patterns representing blooming lotuses along the border of an upcoming silk bridal saree.',
    image: 'https://images.unsplash.com/photo-1583391265517-35bbadd01209?auto=format&fit=crop&q=80&w=800',
    client: 'Aarti Mehra Bespoke',
    date: 'May 2026',
    likes: 233
  },
  {
    id: 'port-14',
    title: 'Verdant Brew Botanical Branding',
    category: 'branding',
    description: 'Earthy, high-contrast visual brand strategy for an craft kombucha brewer. Created custom packaging wrap labels, hand-stenciled logos, and matching merch guidelines.',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&q=80&w=800',
    client: 'Verdant Brews',
    date: 'June 2026',
    likes: 162
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Psychology of Color in Brand Identity',
    category: 'color',
    author: 'Shhalini (Head Designer)',
    date: 'June 18, 2026',
    readTime: '5 min read',
    summary: 'How color affects consumer perception and why choosing the right palette can make or break your business visual identity.',
    content: `Color is one of the most powerful forms of non-verbal communication. In branding, color triggers instant emotional associations that influence consumer trust, desire, and decision-making.

Let's break down the psychological triggers of core brand colors:
1. **Blue**: Trust, dependability, and security. (Favored by finance, tech, and corporate giants like Facebook and Chase).
2. **Red**: Energy, urgency, passion, and appetite. (Used heavily by entertainment and food brands like Netflix and Coca-Cola).
3. **Green**: Growth, health, nature, and wealth. (Organic and sustainability-focused brands).
4. **Black & Gold**: Luxury, sophisticated, premium. (Highly favored in couture fashion and high-end illustrations, like Chanel or StyleLova itself).

When we design a brand identity for startups, color selection is never arbitrary. We conduct competitive analyses and target audience mapping to construct a signature palette that speaks without uttering a word.`,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    likes: 85,
    comments: [
      { id: 'c1', userName: 'Markus Vance', userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100', content: 'This completely changed how I think about my startup colors! Thank you Shhalini.', date: 'June 19, 2026' },
      { id: 'c2', userName: 'Zara Patel', userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100', content: 'Incredible breakdown. Black and Gold really exudes elegance.', date: 'June 20, 2026' }
    ]
  },
  {
    id: 'blog-2',
    title: 'Capsule Wardrobes: A Guide to Timeless Styling',
    category: 'styling',
    author: 'Nia Carter (Creative Lead)',
    date: 'June 25, 2026',
    readTime: '6 min read',
    summary: 'Streamline your morning routine and boost your confidence by curating a high-quality, high-versatility capsule wardrobe.',
    content: `In a world of fast-fashion overload, the most elegant choice is intentional minimalism. A capsule wardrobe is a curated collection of highly versatile, classic clothing pieces that can be mixed and matched endlessly.

Why build a capsule wardrobe?
- **Reduces Decision Fatigue**: No more staring at a full closet feeling like you have nothing to wear.
- **Sustainable & Cost-Effective**: Investing in high-quality garments saves money over time and reduces environmental impact.
- **Always Cohesive**: When items are chosen carefully, they naturally complement each other in silhouette and tone.

**Key Essentials for a Perfect Summer Capsule:**
1. **The Crisp White Shirt**: Tailored, premium linen or high-grade cotton.
2. **Neutral Linen Trousers**: Beige, olive, or classic black.
3. **The Structured Blazer**: Instantly elevates a casual t-shirt and jeans.
4. **The Little Black Dress**: Simple lines, easy to dress up or down with accessories.
5. **Quality Leather Flats/Mules**: Sophistication meets comfortable daily wear.

By prioritizing fabric quality and custom cuts over fast trends, you build a powerful signature style that lasts seasons.`,
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=800',
    likes: 142,
    comments: [
      { id: 'c3', userName: 'Chloe Brooks', userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100', content: 'Implementing this this weekend. I have too many clothes I never wear!', date: 'June 26, 2026' }
    ]
  },
  {
    id: 'blog-3',
    title: 'Branding Trends Shaping the Digital Market',
    category: 'branding',
    author: 'Shhalini',
    date: 'May 12, 2026',
    readTime: '4 min read',
    summary: 'From retro-modern typography to raw authenticity, explore the visual design styles dominating branding this year.',
    content: `Visual communication trends are evolving rapidly as consumers seek deeper, more authentic connections with brands. Here are the core visual design trends we are actively incorporating for our clients:

1. **Retro-Modern Serif Typography**: Warm, nostalgic typefaces that carry high character and visual weights, moving away from ultra-bland geometric sans-serifs.
2. **Raw, Unfiltered Organic Color Palettes**: Earthy clay reds, sage greens, warm creams, and slate greys. These colors convey honesty, sustainability, and calm.
3. **Abstract Hand-Drawn Illustrations**: Integrating business illustration with hand-drawn, personal sketches adds a human, artisanal feel to digital websites and branding.
4. **Bento-Grid layouts**: Organizing complex information into beautiful, compartmentalized visual boxes (highly visible on Apple products and modern creative platforms).

At StyleLova, we combine these contemporary styles with foundational design principles to ensure your brand stands out while remaining timeless.`,
    image: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&q=80&w=800',
    likes: 98,
    comments: []
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Sarah Jenkins',
    role: 'Founder of Luminary Skin',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100',
    rating: 5,
    comment: 'Shhalini and the StyleLova team absolutely transformed my startup. The brand identity guidelines they created are incredibly detailed, and customers frequently compliment our minimal logo and chic packaging design. Response time was stellar!',
    isFeatured: true
  },
  {
    id: 'rev-2',
    name: 'Devon Takahashi',
    role: 'Director at Vibe Apparel',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
    rating: 5,
    comment: 'The custom streetwear sketches they provided for our latest drop were phenomenal. The tech packs made manufacturing seamless. We will definitely be booking more clothing design cycles with them.',
    isFeatured: true
  },
  {
    id: 'rev-3',
    name: 'Pooja Sharma',
    role: 'Boutique Owner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
    rating: 5,
    comment: 'Their lehenga sketches and embroidery detail guidance was spectacular. Professional, communicative, and exceptionally creative fashion consulting.',
    isFeatured: false
  }
];
