// ==========================================
// SITE CONFIGURATION
// Critical Flow Plumbing LLC — Mesa, AZ
// ==========================================

const CONFIG = {
  // ================================
  // BRAND IDENTITY
  // ================================
  brand: {
    name: "Critical Flow Plumbing LLC",
    companySlug: "critical-flow-plumbing",
    tagline: "25 Years of Trusted Plumbing Excellence",
    phone: "(480) 225-3018",
    phoneRaw: "4802253018",
    email: "info@criticalflowplumbing.com",
    domain: "criticalflowplumbing.com",
    trade: "Plumbing Services",
    tradeType: "Plumbing Services",
    city: "Mesa",
    state: "AZ",
    address: "Mesa, AZ",
    fullAddress: "Mesa, AZ",
    hours: "Mon–Sat 7 AM – 4 PM",
    license: "Licensed &#x2022; Bonded &#x2022; Insured",
    logo: "assets/clients/active/logo.webp",
    logoIcon: "droplet",
    favicon: "/favicon.svg",
    yearEstablished: "",
    googleBusinessUrl: "",
    showAddress: false,
  },

  // ================================
  // THEME & COLORS
  // ================================
  theme: {
    primaryColor: "#1C1C1C",
    primaryDark: "#111111",
    primaryLight: "#2D2D2D",
    accentColor: "#E8A33C",
    accentDark: "#C8882A",
    accentLight: "#F0B85A",
    gold: "#E8A33C",
    green: "#28A745",
    gradientPrimary: "#1C1C1C",
    gradientAccent: "#E8A33C",
    glassBg: "rgba(255, 255, 255, 1)",
    shadowSoft: "0 4px 20px rgba(0, 0, 0, 0.08)",
    shadowMedium: "0 8px 30px rgba(0, 0, 0, 0.12)",
    shadowStrong: "0 15px 50px rgba(0, 0, 0, 0.15)",
  },

  // ================================
  // NAVIGATION
  // ================================
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Our Work", href: "our-work.html" },
    { label: "Services", type: "servicesDropdown" },
    { label: "Service Areas", type: "serviceAreasDropdown" },
    { label: "Contact", href: "contact.html" },
  ],

  // ================================
  // TOP BAR
  // ================================
  topBar: {
    emergencyText: "Family Owned &#x2022; 25 Years Experience",
    showAddress: false,
    showHours: true,
    phoneLabel: "Call Now - Free Estimate",
  },

  // ==========================================
  // PROMO BANNER
  // ==========================================
  promoBanner: {
    enabled: false,
    text: "",
    linkText: "",
    linkHref: "#quote",
  },

  // ==========================================
  // TRUST LOGOS
  // ==========================================
  trustLogos: {
    enabled: true,
    title: "Trusted & Certified",
    logos: [
      { name: "Google", rating: "5.0" },
      { name: "BBB", rating: "A+" },
      { name: "HomeAdvisor", rating: null },
      { name: "Angi", rating: null },
    ],
  },

  // ==========================================
  // SEO
  // ==========================================
  seo: {
    home: {
      title: "Critical Flow Plumbing LLC | Trusted Plumber in Mesa, AZ",
      description: "Mesa's trusted plumber with 25 years of experience. Water heaters, drain cleaning, leak repair, water filtration, remodels & new construction. 5.0★ on Google. Licensed & insured. Call (480) 225-3018.",
    },
    about: {
      title: "About Us | Critical Flow Plumbing LLC — Mesa, AZ",
      description: "Meet Critical Flow Plumbing — a family-owned plumbing company serving Mesa and the East Valley with 25 years of experience. Licensed, bonded, and insured.",
    },
    services: {
      title: "Plumbing Services | Critical Flow Plumbing LLC — Mesa, AZ",
      description: "Complete plumbing services: water heaters, tankless systems, drain cleaning, leak repair, water filtration, bathroom remodels, and new construction plumbing in Mesa, AZ.",
    },
    contact: {
      title: "Contact | Critical Flow Plumbing LLC — Mesa, AZ",
      description: "Need a plumber in Mesa? Call (480) 225-3018 for fast, reliable service. Free estimates. Licensed, bonded, and insured. 25 years of experience.",
    },
    serviceArea: {
      title: "Service Areas | Critical Flow Plumbing LLC — Mesa, AZ",
      description: "Plumbing services in Mesa, Gilbert, Apache Junction, Queen Creek, Chandler, Tempe, and the entire East Valley.",
    },
    ourWork: {
      title: "Our Work | Critical Flow Plumbing LLC — Mesa, AZ",
      description: "See examples of our recent plumbing projects in Mesa and the East Valley. Water heaters, bathroom remodels, water filtration, and more.",
    },
  },

  // ==========================================
  // IMAGES
  // ==========================================
  images: {
    basePath: "/assets/clients/active/",
    hero: "/assets/clients/active/hero.webp",
    about: "/assets/clients/active/about.webp",
    whyUs: "/assets/clients/active/why-us.webp",
    contact: "/assets/clients/active/contact.webp",
    og: "/assets/clients/active/hero.webp",
    favicon: "/favicon.svg",

    services: {
      "water-heater-installation": "/assets/clients/active/services/water-heater.webp",
      "tankless-water-heaters": "/assets/clients/active/services/tankless.webp",
      "drain-cleaning": "/assets/clients/active/services/drain-cleaning.webp",
      "leak-detection-repair": "/assets/clients/active/services/leak-repair.webp",
      "water-filtration": "/assets/clients/active/services/water-filtration.webp",
      "bathroom-remodeling": "/assets/clients/active/services/bathroom-remodel.webp",
      "new-construction-plumbing": "/assets/clients/active/services/new-construction.webp",
      "kitchen-plumbing": "/assets/clients/active/services/kitchen-plumbing.webp",
    },

    gallery: {
      enabled: true,
      title: "Recent Work",
      subtitle: "Real plumbing projects completed for East Valley homeowners",
      items: [
        { src: "/assets/clients/active/projects/01.webp", alt: "Luxury shower installation with gold fixtures" },
        { src: "/assets/clients/active/projects/02.webp", alt: "Double vanity bathroom remodel" },
        { src: "/assets/clients/active/projects/03.webp", alt: "Ultima water treatment system installation" },
        { src: "/assets/clients/active/projects/04.webp", alt: "Commercial water heater installation" },
        { src: "/assets/clients/active/projects/05.webp", alt: "Rain shower with gold fixtures and arched niche" },
        { src: "/assets/clients/active/projects/06.webp", alt: "New construction copper pipe assembly" },
        { src: "/assets/clients/active/projects/07.webp", alt: "Copper pipe valve installation" },
      ],
    },
    fallback: "/assets/clients/active/fallback.webp",
  },

  // ==========================================
  // HERO
  // ==========================================
  hero: {
    label: "Mesa's Trusted Plumbing Experts",
    badge: "Licensed &#x2022; Bonded &#x2022; Insured",
    headline: "25 Years of Plumbing",
    headlineAccent: "Done Right",
    subhead: "Family-owned and trusted across the East Valley. From water heaters and drain cleaning to full remodels and new construction — we do it all with honesty and precision.",
    features: [
      "Free Estimates",
      "25 Years Experience",
      "Water Heater Specialists"
    ],
    trustStrip: {
      enabled: true,
      items: [
        "Licensed, Bonded & Insured",
        "5.0 ★ Google Rating",
        "25+ Years Experience",
        "Family Owned & Operated",
        "Serving the East Valley",
      ],
    },
    guaranteeBadge: {
      enabled: false,
      text: "",
      subtext: "",
    },
    ctaPrimary: {
      text: "Get a Free Quote",
      href: "#quote",
    },
  },

  // ==========================================
  // LEAD CAPTURE FORM
  // ==========================================
  form: {
    title: "Get a Free Plumbing Quote",
    subtitle: "Tell us what's going on and we'll get back to you fast.",
    formTitle: "Get Your Free Quote",
    formSubtitle: "No spam, no hassle — just honest pricing",
    responseBadge: "Fast Response Time",
    phoneCtaLabel: "Prefer to talk? Call us now:",
    submitText: "Get My Free Quote",
    privacyText: "Your information is secure and never shared.",
    messagePlaceholder: "What's the issue? (leaking pipe, water heater, clogged drain, remodel, etc.)",
    consentText: "I agree to receive text messages and calls about my inquiry.",
    ghlWebhook: "https://services.leadconnectorhq.com/hooks/REPLACE_WITH_YOUR_WEBHOOK",
    successMessage: "Thanks — we got it. We'll be in touch shortly.",
    fields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your Name", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "(480) 225-3018", required: true },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: false },
    ],
    showServiceDropdown: true,
    features: [
      "Free Estimates",
      "25 Years Experience",
      "Fair, Honest Pricing",
      "Licensed & Insured",
    ],
  },

  // ==========================================
  // TRUST BADGES
  // ==========================================
  trustBadges: [
    { icon: "users", text: "Family Owned" },
    { icon: "star", text: "5.0 Star Rated" },
    { icon: "clock", text: "25+ Years Experience" },
    { icon: "check", text: "Satisfaction Guaranteed" },
  ],

  // ==========================================
  // SERVICES
  // ==========================================
  services: {
    title: "Our Plumbing Services",
    subtitle: "Complete plumbing service for Mesa and the East Valley — residential and new construction",
    viewAllText: "View All Services",
    viewAllLink: "services.html",
    learnMoreText: "Learn More",
    items: [
      {
        id: "water-heater-installation",
        title: "Water Heater Installation & Repair",
        shortDesc: "Expert water heater service — from repairs to full replacements.",
        fullDesc: "Whether your water heater is leaking, not heating, or ready to be replaced, we handle it. We work with all major brands and offer same-day service when possible. Tank and tankless options available.",
        icon: "fire",
        image: "/assets/clients/active/services/water-heater.webp",
        features: [
          "Tank & Tankless Systems",
          "Same-Day Service",
          "All Major Brands",
          "Energy-Efficient Upgrades",
        ],
      },
      {
        id: "tankless-water-heaters",
        title: "Tankless Water Heaters",
        shortDesc: "Endless hot water with modern tankless technology.",
        fullDesc: "Upgrade to a tankless water heater for on-demand hot water and lower energy bills. We install, repair, and maintain all tankless systems. Expert sizing and installation to match your home's needs.",
        icon: "zap",
        image: "/assets/clients/active/services/tankless.webp",
        features: [
          "On-Demand Hot Water",
          "Energy Savings",
          "Professional Sizing",
          "All Major Brands",
        ],
      },
      {
        id: "drain-cleaning",
        title: "Drain Cleaning",
        shortDesc: "Professional drain clearing for kitchens, bathrooms, and main lines.",
        fullDesc: "Slow drains, recurring clogs, and backed-up lines cleared fast with professional equipment. We find the blockage and remove it — not just push it further down the line.",
        icon: "droplet",
        image: "/assets/clients/active/services/drain-cleaning.webp",
        features: [
          "Kitchen & Bathroom Drains",
          "Main Line Clearing",
          "Camera Inspection",
          "Preventive Maintenance",
        ],
      },
      {
        id: "leak-detection-repair",
        title: "Leak Detection & Repair",
        shortDesc: "Find and fix hidden leaks before they cause serious damage.",
        fullDesc: "Hidden leaks waste water and cause mold, rot, and structural damage. We use professional detection methods to pinpoint the source and fix it right the first time. 25 years of experience finding what others miss.",
        icon: "tool",
        image: "/assets/clients/active/services/leak-repair.webp",
        features: [
          "Non-Invasive Detection",
          "Slab Leak Repair",
          "Pipe Leak Repair",
          "Water Damage Prevention",
        ],
      },
      {
        id: "water-filtration",
        title: "Water Filtration & Softening",
        shortDesc: "Whole-home water filtration, softeners, and reverse osmosis systems.",
        fullDesc: "Arizona's hard water is tough on pipes and appliances. We install whole-home filtration systems, water softeners, and RO systems to give you clean, soft water throughout your home. Professional installation and ongoing support.",
        icon: "shield",
        image: "/assets/clients/active/services/water-filtration.webp",
        features: [
          "Whole Home Filtration",
          "Water Softeners",
          "Reverse Osmosis",
          "Hard Water Solutions",
        ],
      },
      {
        id: "bathroom-remodeling",
        title: "Bathroom Remodeling",
        shortDesc: "Complete bathroom plumbing for remodels and upgrades.",
        fullDesc: "From luxury shower installations to full bathroom remodels, we handle all the plumbing. Custom fixtures, precise rough-ins, and clean finish work. We bring your vision to life with 25 years of craftsmanship.",
        icon: "home",
        image: "/assets/clients/active/services/bathroom-remodel.webp",
        features: [
          "Shower & Tub Install",
          "Fixture Upgrades",
          "Custom Tile-Ready Plumbing",
          "Luxury Finishes",
        ],
      },
      {
        id: "new-construction-plumbing",
        title: "New Construction Plumbing",
        shortDesc: "Full plumbing systems for new builds — from ground up.",
        fullDesc: "We handle complete plumbing installations for new residential construction. From underground rough-in to final fixture installation, our team delivers code-compliant systems built to last. Trusted by builders across the East Valley.",
        icon: "settings",
        image: "/assets/clients/active/services/new-construction.webp",
        features: [
          "Underground Rough-In",
          "Top-Out & Trim",
          "Code Compliant",
          "Builder Partnerships",
        ],
      },
      {
        id: "kitchen-plumbing",
        title: "Kitchen Plumbing",
        shortDesc: "Faucets, sinks, garbage disposals, and kitchen remodel plumbing.",
        fullDesc: "Whether it's a dripping faucet, a new kitchen sink, or plumbing for a full kitchen remodel, we handle it all. Clean work, fair price, no mess left behind.",
        icon: "wrench",
        image: "/assets/clients/active/services/kitchen-plumbing.webp",
        features: [
          "Faucet & Sink Install",
          "Garbage Disposals",
          "Dishwasher Hookups",
          "Kitchen Remodel Plumbing",
        ],
      },
    ],
  },

  // ==========================================
  // PROCESS / HOW IT WORKS
  // ==========================================
  process: {
    label: "How It Works",
    title: "Simple & Easy Process",
    steps: [
      {
        number: "1",
        title: "Call or Text Us",
        desc: "Tell us what's going on. We'll give you a straight answer and schedule a time that works for you.",
      },
      {
        number: "2",
        title: "We Show Up Ready",
        desc: "One of our licensed plumbers arrives with a fully stocked vehicle, ready to diagnose and fix the problem.",
      },
      {
        number: "3",
        title: "Problem Solved",
        desc: "We fix it right, clean up, and make sure you're happy before we leave. Fair prices, no surprises.",
      },
    ],
  },

  // ==========================================
  // WHY CHOOSE US
  // ==========================================
  whyUs: {
    title: "Why Choose Critical Flow Plumbing",
    subtitle: "25 years of honest work, fair pricing, and professional results on every job.",
    image: null,
    items: [
      {
        icon: "users",
        title: "Family Owned & Operated",
        description: "We're a family business that treats every customer like a neighbor. Your home gets the same care we'd give our own.",
      },
      {
        icon: "star",
        title: "25+ Years Experience",
        description: "A quarter century of plumbing experience means we've seen it all and know how to fix it right the first time.",
      },
      {
        icon: "clock",
        title: "Timely & Reliable",
        description: "We show up on time, communicate clearly, and get the job done efficiently. No runaround, no excuses.",
      },
      {
        icon: "check",
        title: "Fair & Honest Pricing",
        description: "Upfront quotes before we start. No surprise fees, no upselling — just fair pricing for quality work.",
      },
    ],
  },

  // ==========================================
  // OUR WORK / GALLERY
  // ==========================================
  ourWork: {
    label: "Our Work",
    title: "Recent Projects",
    subtitle: "See the quality and care we bring to every plumbing job.",
  },

  // ==========================================
  // STATISTICS
  // ==========================================
  stats: [
    { value: "25+", label: "Years Experience" },
    { value: "5.0", label: "Google Rating" },
    { value: "1000+", label: "Jobs Completed" },
    { value: "100%", label: "Satisfaction Rate" },
  ],

  // ==========================================
  // REVIEWS
  // ==========================================
  reviews: {
    title: "What East Valley Homeowners Say",
    subtitle: "Real reviews from real customers",
    google: {
      enabled: true,
      rating: 5.0,
      reviewCount: 10,
      url: "",
    },
    items: [
      {
        text: "Critical Flow is timely, honest, and does really good professional work at a fair price.",
        author: "Google Reviewer",
        location: "Mesa, AZ",
        rating: 5,
        avatar: null,
      },
      {
        text: "Great experience from start to finish. They showed up on time, explained everything, and the price was exactly what they quoted.",
        author: "Google Reviewer",
        location: "Gilbert, AZ",
        rating: 5,
        avatar: null,
      },
      {
        text: "Best plumber we've ever used. Honest, professional, and they really know their stuff. 25 years of experience shows.",
        author: "Google Reviewer",
        location: "Apache Junction, AZ",
        rating: 5,
        avatar: null,
      },
    ],
  },

  // ==========================================
  // CTA SECTION
  // ==========================================
  cta: {
    title: "Need a Plumber?",
    subtitle: "Call or text us — we're here to help.",
    buttonText: "Get a Free Quote",
    buttonLink: "contact.html",
    showPhone: true,
  },

  // ==========================================
  // FAQ
  // ==========================================
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Got questions? We've got answers.",
    items: [
      {
        question: "How fast can you get here?",
        answer: "For most jobs, we offer same-day or next-day appointments. We serve Mesa, Gilbert, Apache Junction, Queen Creek, and the surrounding East Valley.",
      },
      {
        question: "Do you give free estimates?",
        answer: "Yes. We'll diagnose the issue and give you an upfront price before we start any work. No surprises, no hidden fees.",
      },
      {
        question: "What areas do you serve?",
        answer: "We serve Mesa, Gilbert, Apache Junction, Queen Creek, Chandler, Tempe, Scottsdale, Gold Canyon, and the surrounding East Valley communities.",
      },
      {
        question: "Are you licensed and insured?",
        answer: "Yes. Critical Flow Plumbing LLC is fully licensed, bonded, and insured in the state of Arizona.",
      },
      {
        question: "Do you work on new construction?",
        answer: "Yes. We handle complete plumbing systems for new residential builds — from underground rough-in to final fixture installation.",
      },
      {
        question: "Do you install water filtration systems?",
        answer: "Yes. We install whole-home filtration systems, water softeners, and reverse osmosis systems. Arizona's hard water is tough on pipes — we can help.",
      },
      {
        question: "What forms of payment do you accept?",
        answer: "We accept cash, all major credit cards, and most common payment methods for your convenience.",
      },
    ],
  },

  // ==========================================
  // FOOTER
  // ==========================================
  footer: {
    description: "Mesa's trusted plumber for 25 years. Water heaters, drain cleaning, leak repair, water filtration, bathroom remodels, and new construction plumbing. Serving Mesa, Gilbert, Apache Junction, Queen Creek, and the East Valley.",
    copyrightYear: new Date().getFullYear(),
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "Contact", href: "contact.html" },
    ],
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    socialLinks: [
      { platform: "facebook", url: "https://www.facebook.com/p/Critical-Flow-Plumbing-61580016870729/", icon: "facebook" },
      { platform: "instagram", url: "", icon: "instagram" },
      { platform: "google", url: "", icon: "google" },
    ],
  },

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  about: {
    title: "About Critical Flow Plumbing",
    subtitle: "Family-owned plumbing with 25 years of experience",
    story: {
      title: "Our Story",
      image: null,
      paragraphs: [
        "Critical Flow Plumbing LLC is a family-owned plumbing company based in Mesa, Arizona. With over 25 years of hands-on experience, we've built our reputation on honest work, fair pricing, and doing every job right the first time.",
        "We handle everything from water heater installations and drain cleaning to full bathroom remodels and new construction plumbing. Whether it's a simple leak or a ground-up build, our licensed team brings the same level of care and precision to every project.",
        "Our customers know us for being timely, honest, and professional. We don't cut corners, we don't upsell, and we always stand behind our work. That's the Critical Flow way.",
      ],
    },
    values: {
      title: "Why We're Different",
      subtitle: "What sets Critical Flow apart",
      items: [
        {
          icon: "users",
          title: "Family Values",
          description: "A family-owned business that treats every customer with respect, honesty, and care.",
        },
        {
          icon: "star",
          title: "25 Years of Quality",
          description: "A quarter century of experience means we've mastered our craft. We do it right the first time.",
        },
        {
          icon: "check",
          title: "Trust & Integrity",
          description: "5-star rated on Google. Our customers trust us with their homes because we earn it on every job.",
        },
      ],
    },
    team: {
      title: "Meet Our Team",
      subtitle: "The experts behind Critical Flow Plumbing",
      showTeam: false,
      members: [],
    },
  },

  // ==========================================
  // CONTACT PAGE
  // ==========================================
  contact: {
    title: "Contact Us",
    subtitle: "Need a plumber? We're a call or text away.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106865.98588847821!2d-111.85!3d33.41!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872ba7d0b8b94447%3A0x3db3d3a4bf20a6fa!2sMesa%2C%20AZ!5e0!3m2!1sen!2sus",
    infoTitle: "Get In Touch",
    infoSubtitle: "Have a plumbing question? We'd love to hear from you.",
    hoursTitle: "Business Hours",
    hours: [
      { days: "Monday - Saturday", time: "7:00 AM - 4:00 PM" },
    ],
    emergencyNote: "Call anytime for urgent plumbing needs",
    formTitle: "Request a Quote",
    formSubtitle: "We'll get back to you as soon as possible",
    formFields: [
      { name: "name", type: "text", placeholder: "Your Name", required: true, halfWidth: true },
      { name: "phone", type: "tel", placeholder: "Phone Number", required: true, halfWidth: true },
      { name: "email", type: "email", placeholder: "Email Address", required: false, halfWidth: false },
      { name: "address", type: "text", placeholder: "Service Address", required: false, halfWidth: false },
      { name: "message", type: "textarea", placeholder: "What's the plumbing issue?", required: false, halfWidth: false, rows: 4 },
    ],
    formSubmitText: "Request Quote",
  },

  // ==========================================
  // SERVICE AREA PAGE
  // ==========================================
  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Plumbing services throughout Mesa and the East Valley",
    description: "We provide professional plumbing services throughout Mesa and the East Valley. If you don't see your area listed, give us a call — we may still be able to help!",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106865.98588847821!2d-111.85!3d33.41!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872ba7d0b8b94447%3A0x3db3d3a4bf20a6fa!2sMesa%2C%20AZ!5e0!3m2!1sen!2sus",
    primaryAreas: {
      title: "Primary Service Areas",
      subtitle: "Fast response typically available",
      areas: [
        "Mesa",
        "Gilbert",
        "Apache Junction",
        "Queen Creek",
      ],
    },
    secondaryAreas: {
      title: "Extended Service Areas",
      subtitle: "Service available throughout the East Valley",
      areas: [
        "Chandler",
        "Tempe",
        "Scottsdale",
        "Gold Canyon",
      ],
    },
    ctaTitle: "Not Sure If We Service Your Area?",
    ctaSubtitle: "Give us a call and we'll let you know!",
  },

  // ==========================================
  // INDIVIDUAL SERVICE AREA PAGES
  // ==========================================
  serviceAreas: [
    {
      id: "mesa",
      name: "Mesa",
      slug: "mesa",
      headline: "Plumbing Services in Mesa, AZ",
      description: "Critical Flow Plumbing serves all of Mesa with fast, reliable plumbing service. Water heaters, drain cleaning, leak repair, remodels, and new construction.",
      features: [
        "Free estimates",
        "Same-day service available",
        "Licensed & insured",
        "25+ years experience",
      ],
      neighborhoods: [
        "Downtown Mesa",
        "East Mesa",
        "Superstition Springs",
        "Red Mountain",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Mesa,+AZ&output=embed",
    },
    {
      id: "gilbert",
      name: "Gilbert",
      slug: "gilbert",
      headline: "Plumbing Services in Gilbert, AZ",
      description: "Professional plumbing in Gilbert. Fast response, fair pricing, and quality work on every job. Family-owned with 25 years of experience.",
      features: [
        "Free estimates",
        "On-time arrival",
        "Clean, professional work",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Downtown Gilbert",
        "Val Vista Lakes",
        "Agritopia",
        "Lyons Gate",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Gilbert,+AZ&output=embed",
    },
    {
      id: "apache-junction",
      name: "Apache Junction",
      slug: "apache-junction",
      headline: "Plumbing Services in Apache Junction, AZ",
      description: "Reliable plumbing services in Apache Junction for water heaters, drain cleaning, leak repair, and general plumbing maintenance.",
      features: [
        "Free estimates",
        "Fast response time",
        "Licensed & insured",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Superstition Mountain",
        "Apache Junction Proper",
        "Gold Canyon",
        "Lost Dutchman Heights",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Apache+Junction,+AZ&output=embed",
    },
    {
      id: "queen-creek",
      name: "Queen Creek",
      slug: "queen-creek",
      headline: "Plumbing Services in Queen Creek, AZ",
      description: "Trusted plumbing in Queen Creek. From new construction to water heater repairs, we handle it all with 25 years of experience.",
      features: [
        "Free estimates",
        "New construction specialists",
        "Quality workmanship",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Queen Creek Proper",
        "Sossaman Estates",
        "Hastings Farms",
        "Encanterra",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Queen+Creek,+AZ&output=embed",
    },
    {
      id: "chandler",
      name: "Chandler",
      slug: "chandler",
      headline: "Plumbing Services in Chandler, AZ",
      description: "Professional plumbing in Chandler. Water heaters, drain cleaning, bathroom remodels, and more. Fast, reliable service from a family-owned company.",
      features: [
        "Free estimates",
        "Same-day service",
        "Clean, professional work",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Downtown Chandler",
        "Ocotillo",
        "Sun Groves",
        "Chandler Heights",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Chandler,+AZ&output=embed",
    },
    {
      id: "tempe",
      name: "Tempe",
      slug: "tempe",
      headline: "Plumbing Services in Tempe, AZ",
      description: "Critical Flow Plumbing serves Tempe with fast, honest plumbing service. Same-day appointments available. 25 years of experience.",
      features: [
        "Free estimates",
        "Fast scheduling",
        "Professional results",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Downtown Tempe",
        "South Tempe",
        "Tempe Marketplace",
        "Papago Park",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Tempe,+AZ&output=embed",
    },
    {
      id: "scottsdale",
      name: "Scottsdale",
      slug: "scottsdale",
      headline: "Plumbing Services in Scottsdale, AZ",
      description: "Expert plumbing services in Scottsdale. Luxury bathroom remodels, water heater installation, leak repair, and more.",
      features: [
        "Free estimates",
        "Luxury remodel specialists",
        "Licensed & insured",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Old Town Scottsdale",
        "North Scottsdale",
        "McCormick Ranch",
        "Gainey Ranch",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Scottsdale,+AZ&output=embed",
    },
    {
      id: "gold-canyon",
      name: "Gold Canyon",
      slug: "gold-canyon",
      headline: "Plumbing Services in Gold Canyon, AZ",
      description: "Local plumbing help in Gold Canyon for repairs, installations, and water heater service. Family-owned, 25 years of experience.",
      features: [
        "Free estimates",
        "Fast response time",
        "Clean, professional work",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Gold Canyon",
        "Peralta Trail",
        "Superstition Foothills",
        "Kings Ranch",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Gold+Canyon,+AZ&output=embed",
    },
  ],

  // ==========================================
  // UI TEXT
  // ==========================================
  ui: {
    callNow: "Call Now",
    callNowShort: "Call Now",
    freeQuoteShort: "Free Quote",
    phoneLabel: "Call Now - Free Estimate",
    getQuote: "Get Quote",
    learnMore: "Learn More",
    viewAll: "View All",
    readMore: "Read More",
    submitForm: "Submit",
    loading: "Loading...",
    success: "Success!",
    error: "Something went wrong. Please try again.",
    required: "Required",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved.",
    emergencyService: "Same-Day Service",
    freeEstimate: "Free Estimate",
    satisfactionGuarantee: "Satisfaction Guaranteed",
  },

  // ==========================================
  // TRACKING / ANALYTICS
  // ==========================================
  tracking: {
    gtm: "",
    ga4: "",
    fbPixel: "",
  },
};

// Make CONFIG globally available
if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
