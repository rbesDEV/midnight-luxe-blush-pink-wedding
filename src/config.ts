export const siteConfig = {
  // Navigation Links
  nav: {
    couple: "Couple",
    timeline: "Timeline",
    gallery: "Gallery",
    entourage: "Entourage",
    events: "When & Where",
    dressCode: "Attire",
    gifts: "Gifts",
    rsvp: "RSVP",
  },

  // Hero Section
  hero: {
    saveTheDate: "Save the date",
    and: "- AND -",
  },

  // 1. Couple Information
  couple: {
    sectionTitle: "We're getting married!",
    brideLabel: "The Bride",
    groomLabel: "The Groom",
    brideName: "Lorene Sophia",
    groomName: "Robert Bieber",
    brideShort: "SOPHIA",
    groomShort: "ROBERT",
    initials: "SO-RO",
    brideDesc: "Lorem ipsum consectetur adipiscing elit eiusmod tempor incididunt labore dolore magna minim veniam exercitation.",
    groomDesc: "Lorem ipsum consectetur adipiscing elit eiusmod tempor incididunt labore dolore magna minim veniam exercitation.",
  },

  // 2. Wedding Date & Time
  date: {
    display: "March 28 2027",
    day: "28",
    month: "March",
    year: "2027",
    // IMPORTANT: Set a future date here for the countdown timer to work!
    timestamp: "March 28, 2027 16:00:00", 
  },

  // 3. All Image Assets
  images: {
    heroBg: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop",
    coupleCenter: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop",
    brideProfile: "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=800&auto=format&fit=crop", // Placeholder, can be changed
    groomProfile: "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=800&auto=format&fit=crop", // Placeholder, can be changed
    gallery: [
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543854589-5190b84b5136?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=800&auto=format&fit=crop"
    ],
    celebrationBg: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1000&auto=format&fit=crop",
    polaroid1: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=400&auto=format&fit=crop",
    polaroid2: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=400&auto=format&fit=crop",
    dressCodeHer: "https://image.pollinations.ai/prompt/watercolor-illustration-woman-formal-dress-blush-pink-luxury",
    dressCodeHim: "https://image.pollinations.ai/prompt/watercolor-illustration-man-formal-suit-charcoal-black-blush-pink-tie"
  },

  // Gallery Section Labels
  gallerySection: {
    subtitle: "Photo Gallery",
    title: "Captured Moments"
  },

  // Countdown Section Labels
  countdownSection: {
    backgroundText: "WE'RE GETTING MARRIED",
    title: "Start Celebration",
    daysLabel: "Days",
    hoursLabel: "Hours",
    minutesLabel: "Minutes",
    secondsLabel: "Seconds",
    polaroid1Text: "emotion",
    polaroid2Text: "forever"
  },

  // 4. Timeline Section
  timeline: [
    { year: '2018', title: 'First time we met', desc: 'Lorem ipsum consectetur adipiscing elit eiusmod.' },
    { year: '2019', title: 'Our first date', desc: 'Lorem ipsum consectetur adipiscing elit eiusmod.' },
    { year: '2020', title: 'Our marriage proposal', desc: 'Lorem ipsum consectetur adipiscing elit eiusmod.' },
    { year: '2023', title: 'Our engagement', desc: 'Lorem ipsum consectetur adipiscing elit eiusmod.' }
  ],

  // 5. People / Entourage
  peopleSectionTitle: "The Entourage",
  people: {
    parents: {
      groomTitle: "Parents of the Groom",
      groom: ['Mr. Armando Torres', 'Mrs. Edna Torres'],
      brideTitle: "Parents of the Bride",
      bride: ['Mr. Renato Oates', 'Mrs. Evelyn Oates']
    },
    principalSponsorsTitle: "Principal Sponsors",
    principalSponsors: [
      'Freddie Dupale - Mary Jane Dupale',
      'Mayor Marcy Teodoro - Cong. Maan Teodoro',
      'Noel Metilla - Jennifer Metilla',
      'Bernie Fabian - Analyn Fabian',
      'Victor Cavite - Connie Cavite',
      'Rex Santos - Ma. Rosario Bañez',
      'Jeffrey Paez - Gloria Paez',
      'Kapt. Jerry Sto Domingo - Belinda Sto Domingo',
      'Solomon Mortera - Nieves Mortera',
      'Millite Tubera',
      'Marilou De Dios'
    ],
    secondarySponsorsTitle: "Secondary Sponsors",
    secondarySponsors: {
      veilTitle: "Veil",
      veil: ['Raven Oates', 'Abigail Sismundo'],
      cordTitle: "Cord",
      cord: ['Dorina Faye Torres', 'Ralph Armand Torres'],
      candleTitle: "Candle",
      candle: ['Eden Nathalia Torres', 'John Frederick Dupale']
    },
    groomsmenTitle: "Groomsmen",
    groomsmen: [
      'Stefano Smith', 'Evan Thomson', 'Bryan Jonhson', 'Pablo Dante'
    ],
    bridesmaidsTitle: "Bridesmaids",
    bridesmaids: [
      'Didier Hendrix', 'Samantha Jones', 'Nick Hempherson', 'Jonathan James'
    ],
    bearers: {
      coinTitle: "Coin Bearer",
      coin: ['Andrew Sismundo'],
      ringTitle: "Ring Bearer",
      ring: ['Rayjohn Oates'],
      bibleTitle: "Bible Bearer",
      bible: ['Jek Angelo Torres']
    },
    flowerGirlsTitle: "Flower Girls",
    flowerGirls: [
      'Hannah Torres', 'Rhealyn Oates', 'Beatrix Sismundo'
    ],
    brideEntranceTitle: "Here Comes The Bride",
    brideEntrance: ['Giorenz Matthew Oates']
  },

  // 6. Events (When & Where)
  eventsSection: {
    subtitle: "Time and Place",
    title: "When and Where",
    mobileClickMeText: "Click Me",
    viewMapText: "View Map"
  },
  events: [
    { 
      img: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop', 
      date: '24 MARCH',
      title: 'The Ceremony',
      address: 'St. Patrick\'s Cathedral, NY',
      time: '10:00 am to 11:30 am',
      mapUrl: 'https://maps.google.com/?q=St.+Patrick%27s+Cathedral,+New+York',
      iconName: 'Landmark' // Uses lucide-react icon
    },
    { 
      img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600&auto=format&fit=crop', 
      date: '24 MARCH',
      title: 'The Reception',
      address: 'The Plaza Hotel, New York',
      time: '01:00 pm to 04:00 pm',
      mapUrl: 'https://maps.google.com/?q=The+Plaza+Hotel,+New+York',
      iconName: 'Users'
    },
    { 
      img: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=600&auto=format&fit=crop', 
      date: '25 MARCH',
      title: 'Farewell Brunch',
      address: 'Central Park Boathouse',
      time: '11:00 am to 02:00 pm',
      mapUrl: 'https://maps.google.com/?q=Central+Park+Boathouse,+New+York',
      iconName: 'Coffee'
    }
  ],

  // Dress Code Section
  dressCode: {
    subtitle: "Attire",
    title: "Dress Code",
    forHer: "For Her",
    forHim: "For Him",
    description: "We invite you to celebrate in style! Our dress code is Semi-Formal—think cocktail dresses, elegant separates, or sharp suits. Let's make the evening sophisticated and memorable.",
    colors: [
      { name: "Charcoal", color: "bg-[#0F0F0F]" },
      { name: "Blush Pink", color: "bg-gradient-to-br from-[#D9A0A7] to-[#F2D5D7]" },
      { name: "Rose Blush", color: "bg-[#D28C9C]" }
    ]
  },

  // 9. Gifts / Registry
  gifts: {
    subtitle: "Registry",
    title: "Wedding Registry",
    desc: "Your presence at our wedding is the greatest gift of all. However, if you wish to honor us with a gift, a monetary contribution towards our future together would be greatly appreciated.",
    wishlistTitleFront: "Our Wishlist",
    wishlistTitleBack: "Things We Need",
    wishlistItems: [
      "Home Appliances",
      "Honeymoon Fund",
      "Dining Sets",
      "Bedroom Furnishings",
      "Couple Spa Vouchers"
    ],
    options: [
      {
        name: "Bank Transfer",
        iconName: "Landmark",
        details: "Account: 1234 5678 9012\nBank: Chase Bank\nName: Robert Bieber"
      },
      {
        name: "GCash",
        iconName: "Landmark",
        details: "Number: 0912 345 6789\nName: Sophia Jones"
      }
    ]
  },

  // RSVP Section
  rsvp: {
    subtitle: "Join Us",
    title: "Are you attending?",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    guestsPlaceholder: "Number of Guests",
    selectPlaceholder: "Will you attend?",
    optionYes: "Joyfully accepts",
    optionNo: "Regretfully declines",
    messagePlaceholder: "Message to the Couple",
    submitButton: "Submit"
  },

  // Footer Section
  footer: {
    phoneTitle: "Call us directly",
    emailTitle: "Send a message",
    businessSubtitle: "Love this design?",
    businessName: "KatRix Studio",
    businessDesc: "We specialize in creating bespoke digital experiences, elegant invitations, and premium event styling. Let us bring your vision to life.",
    facebookLink: "https://www.facebook.com/profile.php?id=61583772684404",
    emailLink: "mailto:katrix.studio.ph@gmail.com",
    facebookText: "Facebook",
    emailText: "Email Us"
  },

  // 8. Contact
  contact: {
    phone: "1-800-222-000",
    email: "info@yourdomain.com"
  }
};
