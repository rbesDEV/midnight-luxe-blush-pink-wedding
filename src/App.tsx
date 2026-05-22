import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Facebook, Instagram, Twitter, Clock, Wine, MapPin, Landmark, Users, Coffee, Gift, Menu, X, Plus, Minus } from 'lucide-react';
import { siteConfig } from './config';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [rsvpAttendance, setRsvpAttendance] = useState("");
  const [rsvpGuests, setRsvpGuests] = useState("");
  const [isRegistryFlipped, setIsRegistryFlipped] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set wedding date from config
    const weddingDate = new Date(siteConfig.date.timestamp).getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-gray-300 overflow-x-hidden font-sans">
      
      {/* Sticky Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#121212]/90 backdrop-blur-md border-b border-[#D9A0A7]/20 py-4">
        <div className="w-full max-w-7xl mx-auto px-4 flex justify-between items-center">
          
          {/* Mobile Hamburger */}
          <button 
            className="md:hidden text-[#D9A0A7] p-2 -ml-2" 
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Desktop Links (Left) */}
          <div className="hidden md:flex flex-1 justify-end items-center gap-8 text-xs tracking-widest uppercase font-medium">
            <a href="#couple" className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.couple}</a>
            <a href="#timeline" className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.timeline}</a>
            <a href="#gallery" className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.gallery}</a>
            <a href="#people" className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.entourage}</a>
          </div>

          {/* Logo (Center) */}
          <a 
            href="#home" 
            onClick={(e) => {
              e.preventDefault();
              window.history.replaceState(null, '', window.location.pathname);
              window.scrollTo(0, 0);
              window.location.reload();
            }}
            className="text-xl md:text-2xl font-serif font-bold text-blush-gradient md:mx-8 flex items-center gap-1 absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 cursor-pointer shrink-0"
          >
            {siteConfig.couple.initials.split('-')[0]} <Heart className="w-4 h-4 fill-[#D9A0A7] text-[#D9A0A7]" /> {siteConfig.couple.initials.split('-')[1]}
          </a>

          {/* Desktop Links (Right) */}
          <div className="hidden md:flex flex-1 justify-start items-center gap-8 text-xs tracking-widest uppercase font-medium">
            <a href="#events" className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.events}</a>
            <a href="#dress-code" className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.dressCode}</a>
            <a href="#gifts" className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.gifts}</a>
            <a href="#rsvp" className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.rsvp}</a>
          </div>

          {/* Spacer for mobile layout balance */}
          <div className="w-10 md:hidden"></div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[#121212] flex flex-col items-center justify-center"
          >
            <button 
              className="absolute top-6 right-6 text-[#D9A0A7] p-2" 
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close Menu"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center gap-8 text-lg tracking-widest uppercase font-medium">
              <a href="#couple" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.couple}</a>
              <a href="#timeline" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.timeline}</a>
              <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.gallery}</a>
              <a href="#people" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.entourage}</a>
              <a href="#events" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.events}</a>
              <a href="#dress-code" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.dressCode}</a>
              <a href="#gifts" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.gifts}</a>
              <a href="#rsvp" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#D9A0A7] transition-colors">{siteConfig.nav.rsvp}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div 
          className="absolute inset-0 z-0 opacity-30 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${siteConfig.images.heroBg}")` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#121212] z-0" />
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="relative z-10 w-[320px] h-[320px] md:w-[500px] md:h-[500px] rounded-full bg-[#121212]/90 border border-[#D9A0A7]/30 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(217,160,167,0.1)] backdrop-blur-sm"
        >
          <div className="absolute -top-8 md:-top-10 bg-[#121212] border border-[#D9A0A7]/30 px-2 py-4 md:px-4 md:py-8 rounded-full z-20 shadow-lg">
             <span className="writing-vertical-rl rotate-180 tracking-widest text-[#D9A0A7] font-serif text-[10px] md:text-base">{siteConfig.couple.initials}</span>
          </div>
          <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-gray-400 mb-2 md:mb-4 mt-6 md:mt-0">{siteConfig.hero.saveTheDate}</p>
          <h1 className="font-serif text-4xl md:text-6xl text-blush-gradient mb-1 md:mb-2">{siteConfig.couple.brideShort}</h1>
          <p className="text-[10px] md:text-xs tracking-widest text-gray-500 my-1 md:my-2">{siteConfig.hero.and}</p>
          <h1 className="font-serif text-4xl md:text-6xl text-blush-gradient mb-4 md:mb-8">{siteConfig.couple.groomShort}</h1>
          <p className="text-sm md:text-lg tracking-widest text-gray-300">{siteConfig.date.month} <span className="text-2xl md:text-3xl font-serif text-[#D9A0A7] mx-1 md:mx-2">{siteConfig.date.day}</span> {siteConfig.date.year}</p>
        </motion.div>
      </section>

      {/* Couple Section */}
      <section id="couple" className="py-24 max-w-6xl mx-auto px-4 text-center">
        <motion.h2 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
          className="font-serif text-3xl md:text-5xl mb-16 uppercase tracking-wide text-gray-100"
        >
          {siteConfig.couple.sectionTitle}
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {/* Bride */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center md:text-right order-2 md:order-1">
            <p className="text-[#D9A0A7] text-xs tracking-widest uppercase mb-2">{siteConfig.couple.brideLabel}</p>
            <h3 className="font-serif text-3xl mb-4 text-gray-100">{siteConfig.couple.brideName}</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">{siteConfig.couple.brideDesc}</p>
            <div className="flex justify-center md:justify-end gap-4">
               <div className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center hover:border-[#D9A0A7] hover:text-[#D9A0A7] transition-colors cursor-pointer"><Facebook className="w-4 h-4" /></div>
               <div className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center hover:border-[#D9A0A7] hover:text-[#D9A0A7] transition-colors cursor-pointer"><Instagram className="w-4 h-4" /></div>
               <div className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center hover:border-[#D9A0A7] hover:text-[#D9A0A7] transition-colors cursor-pointer"><Twitter className="w-4 h-4" /></div>
            </div>
          </motion.div>
          
          {/* Center Image */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="relative flex justify-center order-1 md:order-2">
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-[#121212] shadow-[0_0_30px_rgba(217,160,167,0.2)] z-10">
              <img src={siteConfig.images.coupleCenter} alt="Couple" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 bg-[#121212] border border-[#D9A0A7]/30 px-6 py-3 md:px-8 md:py-3 rounded shadow-lg z-20 flex items-center gap-2">
              <span className="tracking-widest font-serif text-sm md:text-base">{siteConfig.couple.brideShort}</span>
              <Heart className="w-3 h-3 md:w-4 md:h-4 fill-[#D9A0A7] text-[#D9A0A7]" />
              <span className="tracking-widest font-serif text-sm md:text-base">{siteConfig.couple.groomShort}</span>
            </div>
          </motion.div>
          
          {/* Groom */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center md:text-left order-3">
            <p className="text-[#D9A0A7] text-xs tracking-widest uppercase mb-2">{siteConfig.couple.groomLabel}</p>
            <h3 className="font-serif text-3xl mb-4 text-gray-100">{siteConfig.couple.groomName}</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">{siteConfig.couple.groomDesc}</p>
            <div className="flex justify-center md:justify-start gap-4">
               <div className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center hover:border-[#D9A0A7] hover:text-[#D9A0A7] transition-colors cursor-pointer"><Facebook className="w-4 h-4" /></div>
               <div className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center hover:border-[#D9A0A7] hover:text-[#D9A0A7] transition-colors cursor-pointer"><Instagram className="w-4 h-4" /></div>
               <div className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center hover:border-[#D9A0A7] hover:text-[#D9A0A7] transition-colors cursor-pointer"><Twitter className="w-4 h-4" /></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-24 max-w-6xl mx-auto px-4 overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between relative">
          <div className="hidden md:block absolute top-3 left-0 w-full h-[1px] bg-[#D9A0A7]/20 z-0"></div>
          <div className="md:hidden absolute left-3 top-0 h-full w-[1px] bg-[#D9A0A7]/20 z-0"></div>
          
          {siteConfig.timeline.map((item, i) => (
            <motion.div 
              key={i} 
              initial="hidden" whileInView="visible" viewport={{ once: true }} 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.2, duration: 0.8 } } }}
              className="relative z-10 w-full md:w-1/4 pl-12 md:pl-0 md:pr-8 mb-12 md:mb-0"
            >
              <div className="absolute left-0 md:relative md:left-auto w-6 h-6 rounded-full bg-[#121212] border-4 border-[#D9A0A7] mb-6 shadow-[0_0_10px_rgba(217,160,167,0.5)]"></div>
              <h4 className="font-serif text-xl mb-2 text-gray-200">{item.title}</h4>
              <p className="text-gray-400 text-sm mb-4">{item.desc}</p>
              <div className="text-6xl font-serif outline-text-blush opacity-80">{item.year}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 max-w-6xl mx-auto px-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-12 flex flex-col md:flex-row items-center justify-center gap-4">
          <span className="text-[#D9A0A7] text-xs tracking-widest uppercase">{siteConfig.gallerySection.subtitle}</span>
          <div className="hidden md:block w-[1px] h-4 bg-[#D9A0A7]/50"></div>
          <h2 className="font-serif text-3xl md:text-4xl uppercase text-gray-100">{siteConfig.gallerySection.title}</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {siteConfig.images.gallery.map((img, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="h-64 md:h-80 overflow-hidden rounded-sm group">
              <img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={`Gallery ${i + 1}`} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Countdown / Polaroids Section */}
      <section className="py-32 relative overflow-hidden flex flex-col items-center justify-center border-y border-[#D9A0A7]/10 bg-[#0a0a0a]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10vw] md:text-[12vw] font-serif font-bold text-white/[0.02] whitespace-nowrap z-0 pointer-events-none">
          {siteConfig.countdownSection.backgroundText}
        </div>
        
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="relative z-10 flex flex-col md:flex-row items-center gap-8 mb-20">
          <h2 className="font-serif text-3xl md:text-4xl uppercase text-gray-100">{siteConfig.countdownSection.title}</h2>
          <div className="hidden md:block w-[1px] h-12 bg-[#D9A0A7]/50"></div>
          <div className="flex gap-4 md:gap-6 text-center">
            {[
              { label: siteConfig.countdownSection.daysLabel, value: timeLeft.days },
              { label: siteConfig.countdownSection.hoursLabel, value: timeLeft.hours },
              { label: siteConfig.countdownSection.minutesLabel, value: timeLeft.minutes },
              { label: siteConfig.countdownSection.secondsLabel, value: timeLeft.seconds },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="font-serif text-3xl md:text-4xl text-[#D9A0A7] mb-1">{item.value}</span>
                <span className="text-[10px] md:text-xs tracking-widest uppercase text-gray-500">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="relative z-10 w-full max-w-4xl h-[300px] md:h-[400px] flex justify-center px-4">
          <img src={siteConfig.images.celebrationBg} className="w-full md:w-[600px] h-full object-cover rounded-sm shadow-2xl opacity-80" alt="Celebration" />
          
          <div className="hidden md:block absolute -left-10 bottom-10 -rotate-12 bg-white p-3 pb-10 shadow-2xl rounded-sm">
             <img src={siteConfig.images.polaroid1} className="w-40 h-40 object-cover" alt="Polaroid 1" />
             <p className="absolute bottom-2 left-0 w-full text-center font-serif text-black text-lg italic">{siteConfig.countdownSection.polaroid1Text}</p>
          </div>
          
          <div className="hidden md:block absolute -right-10 bottom-20 rotate-6 bg-white p-3 pb-10 shadow-2xl rounded-sm">
             <img src={siteConfig.images.polaroid2} className="w-40 h-40 object-cover" alt="Polaroid 2" />
             <p className="absolute bottom-2 left-0 w-full text-center font-serif text-black text-lg italic">{siteConfig.countdownSection.polaroid2Text}</p>
          </div>
        </motion.div>
      </section>

      {/* People Section */}
      <section id="people" className="py-24 max-w-5xl mx-auto px-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16 flex flex-col md:flex-row items-center justify-center gap-4">
          <h2 className="font-serif text-3xl md:text-4xl uppercase text-gray-100">{siteConfig.peopleSectionTitle}</h2>
        </motion.div>
        
        <div className="space-y-24 text-center">
          {/* Parents */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-gray-400 tracking-widest uppercase text-sm mb-6">{siteConfig.people.parents.groomTitle}</h3>
              <div className="space-y-2">
                {siteConfig.people.parents.groom.map((name, i) => (
                  <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-gray-400 tracking-widest uppercase text-sm mb-6">{siteConfig.people.parents.brideTitle}</h3>
              <div className="space-y-2">
                {siteConfig.people.parents.bride.map((name, i) => (
                  <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Principal Sponsors */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h3 className="text-gray-400 tracking-widest uppercase text-sm mb-8">{siteConfig.people.principalSponsorsTitle}</h3>
            <div className="space-y-2">
              {siteConfig.people.principalSponsors.map((name, i) => (
                <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
              ))}
            </div>
          </motion.div>

          {/* Secondary Sponsors */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h3 className="text-gray-400 tracking-widest uppercase text-sm mb-12">{siteConfig.people.secondarySponsorsTitle}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-[#D9A0A7] tracking-widest uppercase text-xs mb-4">{siteConfig.people.secondarySponsors.veilTitle}</h4>
                <div className="space-y-2">
                  {siteConfig.people.secondarySponsors.veil.map((name, i) => (
                    <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-[#D9A0A7] tracking-widest uppercase text-xs mb-4">{siteConfig.people.secondarySponsors.cordTitle}</h4>
                <div className="space-y-2">
                  {siteConfig.people.secondarySponsors.cord.map((name, i) => (
                    <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-[#D9A0A7] tracking-widest uppercase text-xs mb-4">{siteConfig.people.secondarySponsors.candleTitle}</h4>
                <div className="space-y-2">
                  {siteConfig.people.secondarySponsors.candle.map((name, i) => (
                    <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Groomsmen & Bridesmaids */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-gray-400 tracking-widest uppercase text-sm mb-6">{siteConfig.people.groomsmenTitle}</h3>
              <div className="space-y-2">
                {siteConfig.people.groomsmen.map((name, i) => (
                  <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-gray-400 tracking-widest uppercase text-sm mb-6">{siteConfig.people.bridesmaidsTitle}</h3>
              <div className="space-y-2">
                {siteConfig.people.bridesmaids.map((name, i) => (
                  <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Bearers */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-gray-400 tracking-widest uppercase text-sm mb-4">{siteConfig.people.bearers.coinTitle}</h4>
              <div className="space-y-2">
                {siteConfig.people.bearers.coin.map((name, i) => (
                  <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-gray-400 tracking-widest uppercase text-sm mb-4">{siteConfig.people.bearers.ringTitle}</h4>
              <div className="space-y-2">
                {siteConfig.people.bearers.ring.map((name, i) => (
                  <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-gray-400 tracking-widest uppercase text-sm mb-4">{siteConfig.people.bearers.bibleTitle}</h4>
              <div className="space-y-2">
                {siteConfig.people.bearers.bible.map((name, i) => (
                  <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Flower Girls & Bride */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-gray-400 tracking-widest uppercase text-sm mb-6">{siteConfig.people.flowerGirlsTitle}</h3>
              <div className="space-y-2">
                {siteConfig.people.flowerGirls.map((name, i) => (
                  <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-gray-400 tracking-widest uppercase text-sm mb-6">{siteConfig.people.brideEntranceTitle}</h3>
              <div className="space-y-2">
                {siteConfig.people.brideEntrance.map((name, i) => (
                  <p key={i} className="text-gray-200 font-serif text-lg">{name}</p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* When & Where Section */}
      <section id="events" className="py-24 max-w-6xl mx-auto px-4 bg-[#0a0a0a]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16 flex flex-col md:flex-row items-center justify-center gap-4">
          <span className="text-[#D9A0A7] text-xs tracking-widest uppercase">{siteConfig.eventsSection.subtitle}</span>
          <div className="hidden md:block w-[1px] h-4 bg-[#D9A0A7]/50"></div>
          <h2 className="font-serif text-3xl md:text-4xl uppercase text-gray-100">{siteConfig.eventsSection.title}</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#D9A0A7]/20">
          {siteConfig.events.map((item, i) => {
            const Icon = item.iconName === 'Users' ? Users : item.iconName === 'Coffee' ? Coffee : Landmark;
            return (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="relative h-64 md:h-80 group overflow-hidden cursor-pointer bg-[#121212]">
              
              {/* Image Container (Slides Left on Hover) */}
              <div className="absolute inset-0 w-full h-full transition-transform duration-500 ease-in-out group-hover:-translate-x-full z-10">
                <img src={item.img} className="w-full h-full object-cover opacity-70" alt="Event" />
                
                {/* Mobile 'Click Me' Indicator */}
                <div className="absolute inset-0 flex items-center justify-center lg:hidden pointer-events-none">
                  <span className="bg-[#121212]/80 text-[#D9A0A7] border border-[#D9A0A7]/50 px-4 py-2 text-[10px] tracking-widest uppercase backdrop-blur-sm rounded-full shadow-[0_0_15px_rgba(217,160,167,0.2)] animate-pulse">
                    {siteConfig.eventsSection.mobileClickMeText}
                  </span>
                </div>

                {/* Date Box */}
                <div className="absolute bottom-0 left-0 bg-[#121212] px-4 py-3 border-t border-r border-[#D9A0A7]/30">
                  <p className="font-serif text-xl text-gray-100 leading-none">{item.date.split(' ')[0]}</p>
                  <p className="text-[10px] tracking-widest uppercase text-[#D9A0A7]">{item.date.split(' ')[1]}</p>
                </div>
              </div>

              {/* Hover Info Overlay (Slides in from Right) */}
              <div className="absolute inset-0 bg-[#121212] p-6 md:p-8 flex flex-col justify-center translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out z-20 border-l border-[#D9A0A7]/20">
                <Icon className="w-6 h-6 md:w-8 md:h-8 text-[#D9A0A7] mb-4 font-light" strokeWidth={1} />
                <h3 className="font-serif text-xl md:text-2xl text-gray-100 mb-2">{item.title}</h3>
                <p className="text-xs text-gray-400 mb-4 leading-relaxed">{item.address}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
                  <Clock className="w-3 h-3" />
                  <span>{item.time}</span>
                </div>
                <a 
                  href={item.mapUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-[10px] tracking-widest uppercase border border-[#D9A0A7] text-[#D9A0A7] hover:bg-[#D9A0A7] hover:text-[#121212] py-2 px-4 transition-colors w-max"
                >
                  <MapPin className="w-3 h-3" />
                  {siteConfig.eventsSection.viewMapText}
                </a>
              </div>
            </motion.div>
          )})}
        </div>
      </section>

      {/* Dress Code Section */}
      <section id="dress-code" className="py-24 max-w-6xl mx-auto px-4 text-center bg-[#121212]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mb-16">
          <span className="text-[#D9A0A7] text-xs tracking-widest uppercase">{siteConfig.dressCode.subtitle}</span>
          <div className="w-[1px] h-4 bg-[#D9A0A7]/50 mx-auto my-4"></div>
          <h2 className="font-serif text-4xl md:text-5xl uppercase text-[#D9A0A7]">{siteConfig.dressCode.title}</h2>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 mb-16">
          {/* For Her */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="dress-code-art flex flex-col items-center">
            <div className="w-56 h-72 md:w-64 md:h-80 rounded-sm border border-[#D9A0A7]/40 shadow-[0_0_25px_rgba(217,160,167,0.15)] overflow-hidden mb-6">
              <img src={siteConfig.images.dressCodeHer} alt="For Her" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h3 className="font-serif text-2xl text-[#D9A0A7]">{siteConfig.dressCode.forHer}</h3>
          </motion.div>

          {/* For Him */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="dress-code-art flex flex-col items-center">
            <div className="w-56 h-72 md:w-64 md:h-80 rounded-sm border border-[#D9A0A7]/40 shadow-[0_0_25px_rgba(217,160,167,0.15)] overflow-hidden mb-6">
              <img src={siteConfig.images.dressCodeHim} alt="For Him" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h3 className="font-serif text-2xl text-[#D9A0A7]">{siteConfig.dressCode.forHim}</h3>
          </motion.div>
        </div>

        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="max-w-2xl mx-auto text-gray-100 text-sm md:text-base leading-relaxed mb-16">
          {siteConfig.dressCode.description}
        </motion.p>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="flex justify-center items-center gap-8 md:gap-16">
          {siteConfig.dressCode.colors.map((colorItem, idx) => (
            <div key={idx} className="flex flex-col items-center group cursor-pointer">
              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${colorItem.color} transition-transform duration-300 group-hover:scale-110 mb-4 shadow-[0_0_15px_rgba(217,160,167,0.2)]`}></div>
              <span className="text-xs tracking-widest uppercase text-gray-300">{colorItem.name}</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Gifts Section */}
      <section id="gifts" className="py-24 max-w-6xl mx-auto px-4 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mb-16">
          <span className="text-[#D9A0A7] text-xs tracking-widest uppercase">{siteConfig.gifts.subtitle}</span>
          <div className="w-[1px] h-4 bg-[#D9A0A7]/50 mx-auto my-4"></div>
          <h2 className="font-serif text-4xl md:text-5xl uppercase text-gray-100">{siteConfig.gifts.title}</h2>
        </motion.div>

        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="max-w-2xl mx-auto text-gray-400 text-sm md:text-base leading-relaxed mb-16">
          {siteConfig.gifts.desc}
        </motion.p>

        {/* Flip Card for Wishlist */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="max-w-sm mx-auto mb-16 perspective-1000">
          <div 
            className={`relative w-full h-80 transition-transform duration-700 transform-style-preserve-3d cursor-pointer ${isRegistryFlipped ? 'rotate-y-180' : ''}`}
            onClick={() => setIsRegistryFlipped(!isRegistryFlipped)}
          >
            {/* Front of Card */}
            <div className="absolute w-full h-full backface-hidden bg-[#121212] border border-[#D9A0A7]/30 flex flex-col items-center justify-center p-8 rounded-sm shadow-[0_0_20px_rgba(217,160,167,0.05)] hover:border-[#D9A0A7]/60 transition-colors">
              <Gift className="w-12 h-12 text-[#D9A0A7] mb-6" strokeWidth={1} />
              <h3 className="font-serif text-2xl text-gray-100 mb-4">{siteConfig.gifts.wishlistTitleFront}</h3>
              <p className="text-gray-400 text-sm italic">Click to reveal</p>
            </div>
            {/* Back of Card */}
            <div className="absolute w-full h-full backface-hidden bg-[#121212] border border-[#D9A0A7]/30 flex flex-col items-center justify-center p-8 rounded-sm shadow-[0_0_20px_rgba(217,160,167,0.05)] rotate-y-180">
              <h3 className="font-serif text-xl text-[#D9A0A7] mb-6">{siteConfig.gifts.wishlistTitleBack}</h3>
              <ul className="text-gray-300 text-sm space-y-3">
                {siteConfig.gifts.wishlistItems?.map((item, idx) => (
                  <li key={idx} className="tracking-wide">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {siteConfig.gifts.options.map((option, i) => {
            const Icon = option.iconName === 'Landmark' ? Landmark : Gift;
            return (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bg-[#121212] border border-[#D9A0A7]/20 p-8 rounded-sm shadow-[0_0_20px_rgba(217,160,167,0.05)] hover:border-[#D9A0A7]/50 transition-colors">
                <Icon className="w-10 h-10 text-[#D9A0A7] mx-auto mb-6" strokeWidth={1} />
                <h3 className="font-serif text-2xl text-gray-100 mb-4">{option.name}</h3>
                <p className="text-gray-400 text-sm whitespace-pre-line leading-relaxed">{option.details}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* RSVP Section */}
      <section id="rsvp" className="py-24 max-w-6xl mx-auto px-4 text-center relative overflow-hidden">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mb-16 relative z-10">
          <span className="text-[#D9A0A7] text-xs tracking-widest uppercase">{siteConfig.rsvp.subtitle}</span>
          <div className="w-[1px] h-4 bg-[#D9A0A7]/50 mx-auto my-4"></div>
          <h2 className="font-serif text-4xl md:text-5xl uppercase text-gray-100">{siteConfig.rsvp.title}</h2>
        </motion.div>

        <motion.form 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeIn} 
          className="flex flex-col gap-4 max-w-3xl mx-auto relative z-10"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <input 
              type="text" 
              placeholder={siteConfig.rsvp.namePlaceholder} 
              className="w-full bg-[#1a1a1a]/80 border border-[#D9A0A7]/30 text-gray-200 px-4 py-4 focus:outline-none focus:border-[#D9A0A7] transition-colors placeholder:text-gray-500 font-light"
              required
            />
            <input 
              type="email" 
              placeholder={siteConfig.rsvp.emailPlaceholder} 
              className="w-full bg-[#1a1a1a]/80 border border-[#D9A0A7]/30 text-gray-200 px-4 py-4 focus:outline-none focus:border-[#D9A0A7] transition-colors placeholder:text-gray-500 font-light"
              required
            />
            <div className="w-full relative flex items-center justify-between bg-[#1a1a1a]/80 border border-[#D9A0A7]/30 text-gray-200 px-4 py-4 focus-within:border-[#D9A0A7] transition-colors font-light">
              <span className="text-gray-500 whitespace-nowrap">{siteConfig.rsvp.guestsPlaceholder}:</span>
              <div className="flex items-center gap-4">
                <button 
                  type="button"
                  onClick={() => setRsvpGuests(Math.max(0, parseInt(rsvpGuests || '0') - 1).toString())}
                  className="text-[#D9A0A7] hover:text-[#EFC0C5] transition-colors disabled:opacity-50"
                  disabled={rsvpAttendance === "no" || parseInt(rsvpGuests || '0') <= 0}
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-gray-200 w-6 text-center font-medium">
                  {rsvpGuests ? rsvpGuests : '0'}
                </span>
                <button 
                  type="button"
                  onClick={() => setRsvpGuests((parseInt(rsvpGuests || '0') + 1).toString())}
                  className="text-[#D9A0A7] hover:text-[#EFC0C5] transition-colors disabled:opacity-50"
                  disabled={rsvpAttendance === "no"}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="w-full relative">
              <select 
                className="w-full bg-[#1a1a1a]/80 border border-[#D9A0A7]/30 text-gray-200 px-4 py-4 focus:outline-none focus:border-[#D9A0A7] transition-colors appearance-none cursor-pointer font-light"
                required
                value={rsvpAttendance}
                onChange={(e) => {
                  const val = e.target.value;
                  setRsvpAttendance(val);
                  if (val === "no") {
                    setRsvpGuests("0");
                  } else if (val === "yes" && (rsvpGuests === "0" || rsvpGuests === "")) {
                    setRsvpGuests("1");
                  }
                }}
              >
                <option value="" disabled className="text-gray-500">{siteConfig.rsvp.selectPlaceholder}</option>
                <option value="yes" className="bg-[#121212] text-gray-200">{siteConfig.rsvp.optionYes}</option>
                <option value="no" className="bg-[#121212] text-gray-200">{siteConfig.rsvp.optionNo}</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#D9A0A7]">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>
          <textarea
            placeholder={siteConfig.rsvp.messagePlaceholder}
            rows={4}
            className="w-full bg-[#1a1a1a]/80 border border-[#D9A0A7]/30 text-gray-200 px-4 py-4 focus:outline-none focus:border-[#D9A0A7] transition-colors placeholder:text-gray-500 font-light resize-none"
          ></textarea>
          <button 
            type="submit" 
            className="w-full md:w-auto md:px-12 md:self-center mt-4 bg-[#D9A0A7] text-[#121212] tracking-[0.2em] uppercase py-4 hover:bg-[#EFC0C5] transition-colors font-medium text-sm"
          >
            {siteConfig.rsvp.submitButton}
          </button>
        </motion.form>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-[#D9A0A7]/20 bg-[#0a0a0a] relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-40 bg-[#D9A0A7]/5 blur-[100px] pointer-events-none"></div>

        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeIn} 
          className="max-w-6xl mx-auto px-4 flex flex-col items-center relative z-10"
        >
          {/* Wedding Branding */}
          <div className="text-3xl md:text-4xl font-serif font-bold text-blush-gradient flex items-center gap-2 mb-8">
            SO <Heart className="w-5 h-5 md:w-6 md:h-6 fill-[#D9A0A7] text-[#D9A0A7]" /> RO
          </div>

          {/* Contact Info */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-32 mb-12 w-full">
            <div className="text-center">
              <p className="text-sm font-serif mb-1 text-gray-200">{siteConfig.footer.phoneTitle}</p>
              <p className="text-gray-500 text-xs tracking-widest">{siteConfig.contact.phone}</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-serif mb-1 text-gray-200">{siteConfig.footer.emailTitle}</p>
              <p className="text-gray-500 text-xs tracking-widest">{siteConfig.contact.email}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-[#D9A0A7]/30 to-transparent mb-12"></div>

          {/* Business Flex Section */}
          <div className="text-center flex flex-col items-center">
            <span className="text-[#D9A0A7] text-[10px] tracking-[0.3em] uppercase mb-3">{siteConfig.footer.businessSubtitle}</span>
            <h3 className="font-serif text-2xl md:text-3xl text-gray-200 mb-2">{siteConfig.footer.businessName}</h3>
            <p className="text-gray-500 text-xs md:text-sm max-w-md mb-8 font-light leading-relaxed">
              {siteConfig.footer.businessDesc}
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a 
                href={siteConfig.footer.facebookLink} 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-xs tracking-widest uppercase border border-[#D9A0A7]/50 text-[#D9A0A7] hover:bg-[#D9A0A7] hover:text-[#121212] py-3 px-6 transition-all duration-300 group"
              >
                <Facebook className="w-4 h-4" />
                {siteConfig.footer.facebookText}
              </a>
              <a 
                href={siteConfig.footer.emailLink} 
                className="inline-flex items-center gap-3 text-xs tracking-widest uppercase border border-[#D9A0A7]/50 text-[#D9A0A7] hover:bg-[#D9A0A7] hover:text-[#121212] py-3 px-6 transition-all duration-300 group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                {siteConfig.footer.emailText}
              </a>
            </div>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}
