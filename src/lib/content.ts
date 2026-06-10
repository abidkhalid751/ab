export const site = {
  name: "Abhoster",
  tagline: "Digital Marketing Agency",
  domain: "https://abhoster.com",
  email: "info@abhoster.com",
  company: "ABHOSTER LTD",
  address: {
    line1: "17a Carnegie Drive",
    line2: "Fife",
    city: "Dunfermline",
    postcode: "KY12 7AN",
    country: "United Kingdom",
  },
  hours: "Daily 09:00 – 17:00",
  whatsapp: "+971585751420",
  whatsappLink: "https://wa.me/971585751420",
} as const;

export const addressInline = `${site.address.line1} ${site.address.line2} ${site.address.city}, ${site.address.country}`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const hero = {
  badge: "UK's #1 Digital Growth Agency",
  headline: {
    line1: "Power Your",
    line2: "Digital",
    line3: "Growth",
  },
  description:
    "Abhoster delivers data-backed SEO, paid ads, and social campaigns that turn visibility into revenue—trusted by brands worldwide.",
  ctaPrimary: "Explore Services",
  ctaSecondary: "Let's Talk",
  floatingCards: [
    {
      id: "meta-ads",
      logo: "meta-ads" as const,
      title: "Meta Ads",
      label: "Facebook & Instagram",
      position: "bottom-left" as const,
      delay: 0,
    },
    {
      id: "google-ads",
      logo: "google-ads" as const,
      title: "Google Ads",
      label: "Search & display PPC",
      position: "top-left" as const,
      delay: 0.15,
    },
    {
      id: "roas",
      icon: "target",
      value: "4.2x ROAS",
      label: "Paid ad performance",
      position: "top-right" as const,
      delay: 0.3,
    },
    {
      id: "retention",
      icon: "users",
      value: "95% Retention",
      label: "Client satisfaction",
      position: "bottom-right" as const,
      delay: 0.45,
    },
  ],
  // legacy fields kept for compatibility
  eyebrow: "Digital Marketing Agency",
  title: "Accelerate Your Growth with",
  titleAccent: "Abhoster",
  ctaSecondaryLegacy: "Explore Services",
};

export const stats = [
  { value: 5, suffix: "+", label: "Years of Experience in Digital Marketing" },
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 95, suffix: "%", label: "Client Retention" },
] as const;

export const aboutPreview = {
  eyebrow: "Who We Are",
  title: "Smart Strategies. Real Growth.",
  subtitle: "Ready to Transform Your Digital Presence?",
  description:
    "Let's craft a smart, creative, and data-driven strategy to grow your business online. From startups to global brands, we've helped businesses achieve digital success through performance-focused marketing and innovative design solutions.",
};

export const services = [
  {
    id: "digital-marketing",
    icon: "megaphone",
    title: "Digital Marketing",
    summary:
      "Comprehensive strategies that connect, engage, and convert across every digital channel.",
    highlights: [
      "Content marketing that builds trust and relevance",
      "Performance marketing focused on measurable ROI",
      "Integrated campaigns aligned with your business goals",
    ],
    featured: true,
  },
  {
    id: "seo",
    icon: "search",
    title: "SEO",
    summary:
      "Search engine optimisation that puts your brand in front of buyers actively looking for you.",
    highlights: [
      "Enhanced visibility when customers search for your offer",
      "Quality traffic from users with real purchase intent",
      "Technical SEO, content, and authority-building combined",
    ],
    featured: true,
  },
  {
    id: "social-media",
    icon: "share2",
    title: "Social Media Marketing",
    summary:
      "Paid and organic social strategies that grow communities and drive conversions.",
    highlights: [
      "Facebook & Instagram ads management",
      "TikTok marketing and Meta ads optimisation",
      "Organic growth: storytelling, schedules, and community management",
    ],
    featured: true,
  },
  {
    id: "google-ads",
    icon: "target",
    title: "Google Ads",
    summary:
      "ROI-focused PPC campaigns with transparent reporting and strategic bidding.",
    highlights: [
      "Transparent campaign performance tracking",
      "Strategic keyword research and smart bidding",
      "Local targeting for high-intent searches",
    ],
    featured: true,
  },
  {
    id: "graphics",
    icon: "palette",
    title: "Graphics Designing",
    summary:
      "Custom visual identity and creative assets that make your brand impossible to ignore.",
    highlights: [
      "Design solutions for businesses of every size",
      "Professional designers aligned with your brand values",
      "Distinctive visuals with attention to detail",
    ],
    featured: false,
  },
  {
    id: "web-dev",
    icon: "code",
    title: "Website Design & Development",
    summary:
      "SEO-friendly websites built to attract visitors and generate leads—not just look good.",
    highlights: [
      "Clean code, fast load times, and search best practices",
      "Affordable packages for startups and small businesses",
      "Conversion-focused UX and modern design",
    ],
    featured: false,
  },
  {
    id: "hosting",
    icon: "server",
    title: "Website Hosting",
    summary:
      "Reliable hosting when you need it—cloud and managed WordPress options available.",
    highlights: [
      "Cloud hosting for speed and traffic spikes",
      "Managed WordPress with updates and security",
      "Secondary to our core marketing services",
    ],
    featured: false,
    secondary: true,
  },
] as const;

export const marketingCategories = [
  {
    id: "paid-media",
    title: "Paid Media",
    subtitle: "Google Ads & Meta Ads",
    description:
      "ROI-focused PPC campaigns across Google Search, Display, YouTube, Facebook, and Instagram—with transparent reporting and strategic bidding.",
    highlights: [
      "Search, display & shopping campaigns",
      "Meta ads with creative A/B testing",
      "Audience segmentation & retargeting",
      "Real-time ROAS tracking",
    ],
    stat: "4.2x",
    statLabel: "Average ROAS",
  },
  {
    id: "search-seo",
    title: "Search & SEO",
    subtitle: "SEO, AEO & GEO",
    description:
      "Dominate organic search and AI-powered discovery. We combine technical SEO, content strategy, and answer-engine optimisation for lasting visibility.",
    highlights: [
      "Technical SEO audits & fixes",
      "Content strategy & link building",
      "AEO for AI search engines",
      "Local & geo-targeted SEO",
    ],
    stat: "248%",
    statLabel: "Organic traffic growth",
  },
  {
    id: "social-creative",
    title: "Social & Creative",
    subtitle: "Content that converts",
    description:
      "Organic and paid social strategies, video editing, and graphics design that grow communities and turn followers into customers.",
    highlights: [
      "Instagram, TikTok & LinkedIn growth",
      "Social media ad management",
      "Video editing & motion graphics",
      "Brand identity & visual design",
    ],
    stat: "15K+",
    statLabel: "Followers gained",
  },
] as const;

export const aiMarketingServices = [
  {
    id: "whatsapp-chatbot",
    title: "WhatsApp Chatbot",
    description:
      "AI-powered chatbots that handle customer queries 24/7, qualify leads, and automate support on WhatsApp.",
  },
  {
    id: "ai-calling-agent",
    title: "AI Calling Agent",
    description:
      "Intelligent voice agents for outbound calls, appointment booking, and lead follow-ups at scale.",
  },
  {
    id: "ai-email-management",
    title: "AI Email Management",
    description:
      "Automated email responses, campaign personalisation, and inbox management powered by AI.",
  },
  {
    id: "ai-website-design",
    title: "AI Website Design",
    description:
      "Conversion-optimised websites built with AI-assisted design, fast load times, and SEO best practices.",
  },
] as const;

export const whyChooseUs = [
  {
    title: "Data Driven Approach",
    description:
      "Every campaign is powered by analytics and real-time performance tracking. We analyze audience behavior, optimize funnels, and make data-backed decisions so every click drives meaningful results.",
  },
  {
    title: "Creative & Innovative",
    description:
      "Bold ideas and advanced marketing technology make your brand stand out. From engaging ad creatives to SEO strategies, we keep you ahead in a fast-changing digital world.",
  },
  {
    title: "Transparent Reporting",
    description:
      "Clarity and trust come standard. Detailed analytics and real-time insights show exactly how your budget performs—track growth, measure ROI, and see strategies deliver.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery & Analysis",
    description:
      "We understand your brand, goals, and audience—analyzing your digital presence to find opportunities for improvement and growth.",
  },
  {
    step: "02",
    title: "Strategy & Planning",
    description:
      "A custom marketing plan—from SEO to Google Ads—built on data and performance insights so every effort drives measurable results.",
  },
  {
    step: "03",
    title: "Execution & Optimize",
    description:
      "We design, launch, and refine campaigns across platforms—constantly optimizing for maximum ROI and visibility.",
  },
  {
    step: "04",
    title: "Results & Growth",
    description:
      "Transparent reporting ties every step to real growth: higher rankings, stronger engagement, and consistent business success.",
  },
] as const;

export const testimonials = [
  {
    name: "Raizen",
    role: "Project Manager",
    quote:
      "Working with this team completely transformed our business. Their SEO strategies helped us rank on the first page of Google within months. Highly professional and results-driven!",
  },
  {
    name: "Bi Han",
    role: "App Developer",
    quote:
      "The web development team created a stunning, responsive website that perfectly represents our brand. Everything works smoothly, and our customers love the new design!",
  },
  {
    name: "Jhonny",
    role: "Web Developer",
    quote:
      "We wanted a clean and functional Shopify store — and they delivered beyond expectations. From setup to customization, the whole process was seamless and fast.",
  },
] as const;

export const footerServices = [
  "SEO Booster",
  "Marketing Strategy",
  "Data Analysis",
  "Business Growth",
  "Content Marketing",
] as const;

export const aboutPage = {
  hero: {
    title: "We Build Brands That Lead the Digital Future",
    description:
      "At ABHOSTER, we combine creativity, data, and technology to help businesses grow online. Our team delivers custom digital strategies—from website design to SEO and Google Ads—designed to attract, engage, and convert customers.",
  },
  pillars: [
    { title: "Exceptional Production", icon: "sparkles" },
    { title: "Advancing Innovation", icon: "lightbulb" },
    { title: "Talent Development", icon: "users" },
    { title: "Team Collaboration", icon: "handshake" },
  ],
  partner: {
    title: "Partner with Abhoster & take your brand to the next level",
    description:
      "We deliver new digital technologies that help companies flourish, compete, and win online. We integrate creative ideas, expertise, technology, and talent—whether professional web design or strategic digital marketing.",
  },
  values: {
    title: "Our Core Values",
    text: "Integrity, innovation, and customer success guide every project. We stay transparent, creative, and committed to exceeding expectations—building long-term value through quality and service.",
  },
  mission: {
    title: "Our Mission",
    text: "Offer modern IT and digital services that help companies prosper online—creative, technology-driven, and strategic—to deliver powerful experiences with long-term, measurable results.",
  },
  vision: {
    title: "Our Vision",
    text: "Become the most dependable online partner for companies worldwide—known for creativity, trustworthiness, and quality—simplifying digital growth with scalable solutions for evolving business needs.",
  },
  goal: {
    title: "Our Goal",
    text: "Our designers, developers, and marketers ensure every project is client-centered. We're a trusted partner for businesses of any size seeking stronger online presence and sustainable growth.",
  },
  faqs: [
    {
      q: "What is digital marketing?",
      a: "Digital marketing refers to all online strategies used to promote products, services, or brands—including SEO, social media, email, content, paid ads, and more to connect with audiences through digital channels.",
    },
    {
      q: "Why is digital marketing important for businesses?",
      a: "It helps businesses reach a global audience, increase brand awareness, generate leads, and improve engagement—often more cost-effectively than traditional advertising, with real-time performance tracking.",
    },
    {
      q: "What are the main types of digital marketing?",
      a: "SEO, social media marketing (SMM), content marketing, email marketing, pay-per-click (PPC), and affiliate marketing—often combined in an integrated strategy.",
    },
    {
      q: "How long does it take to see results?",
      a: "SEO typically shows significant impact in 3–6 months. PPC and social campaigns can deliver faster results within days or weeks depending on budget and targeting.",
    },
    {
      q: "Can digital marketing work for small businesses?",
      a: "Absolutely. Targeted, measurable campaigns let small businesses compete with larger brands—even modest budgets can drive meaningful growth with the right strategy.",
    },
  ],
} as const;

export const contactFormServices = [
  "Website Designing",
  "Social Media Marketing",
  "SEO/SEM",
  "Graphic Designing",
  "Google Ads",
  "Meta Ads",
] as const;
