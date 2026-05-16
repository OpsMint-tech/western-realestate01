import React, { useState, useEffect } from 'react';
import { 
  motion, AnimatePresence, useScroll, useTransform, 
  useMotionValue, useSpring 
} from 'framer-motion';
import { 
  CheckCircle, User, Phone, Mail, MessageSquare, ArrowRight, Sparkles, 
  MapPin, Shield, Wind, Coffee, Trees, Home, Globe, Share2, Leaf, 
  Heart, Sun, Moon, Zap, Menu, X
} from 'lucide-react';

/* ─── Animation Components ────────────────────────── */

const CustomCursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Snappier spring configuration for zero lag
  const springConfig = { damping: 25, stiffness: 450, mass: 0.2 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);
  
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX - 22);
      mouseY.set(e.clientY - 22);
    };
    
    const handleOver = (e) => {
      const isInteractive = e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a');
      setHovering(prev => prev !== isInteractive ? isInteractive : prev);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver);
    
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="custom-cursor"
      aria-hidden="true"
      style={{
        x: cursorX,
        y: cursorY,
        scale: hovering ? 1.5 : 1,
      }}
      animate={{
        backgroundColor: hovering ? 'var(--color-accent)' : 'var(--color-accent-dim)',
        borderColor: hovering ? 'var(--color-accent)' : 'var(--color-accent)',
        opacity: 0.9
      }}
    />
  );
};

const AnimatedText = ({ text, className, delay = 0 }) => {
  const words = text.split(" ");
  
  return (
    <motion.div
      style={{ display: "flex", flexWrap: "wrap", overflow: "hidden" }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8, 
            delay: delay + (i * 0.2),
            ease: [0.2, 0.65, 0.3, 0.9]
          }}
          style={{ display: "inline-block", marginRight: "0.35em", whiteSpace: "nowrap" }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

const FloatingParticles = () => (
  <div className="particles-container">
    {[...Array(12)].map((_, i) => (
      <motion.div
        key={i}
        className="particle"
        initial={{ x: Math.random() * 100 + "%", y: "110%", opacity: 0 }}
        animate={{ y: "-10%", opacity: [0, 0.3, 0], x: (Math.random() * 100 - 10) + "%" }}
        transition={{ duration: Math.random() * 15 + 15, repeat: Infinity, delay: Math.random() * 20, ease: "linear" }}
        style={{
          position: 'absolute', width: Math.random() * 8 + 4 + 'px', height: Math.random() * 8 + 4 + 'px',
          background: 'var(--color-text-muted)', borderRadius: '1px', filter: 'blur(1px)', zIndex: 1
        }}
      />
    ))}
  </div>
);

/* ─── Shared Components ───────────────────────────── */

const LogoIcon = () => (
  <svg width="40" height="40" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 4L4 16V32H32V16L18 4Z" stroke="var(--color-text-main)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 32V20H22V32" stroke="var(--color-text-main)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="18" cy="12" r="2" fill="var(--color-accent)"/>
  </svg>
);

function FloatField({ id, label, type = 'text', value, onChange, error, rows, required }) {
  const [focused, setFocused] = useState(false);
  const active = focused || (value && value.length > 0);

  return (
    <div className={`ff-group${active ? ' ff-group--active' : ''}`}>
      <label className={`ff-label${active ? ' ff-label--up' : ''}`} htmlFor={id}>
        {label} {required && <span style={{ color: 'var(--color-accent)' }}>*</span>}
      </label>
      {rows ? (
        <textarea 
          id={id} 
          value={value} 
          onChange={onChange} 
          onFocus={() => setFocused(true)} 
          onBlur={() => setFocused(false)} 
          rows={rows} 
          className="ff-input" 
          aria-required={required}
        />
      ) : (
        <input 
          id={id} 
          type={type} 
          value={value} 
          onChange={onChange} 
          onFocus={() => setFocused(true)} 
          onBlur={() => setFocused(false)} 
          className="ff-input" 
          aria-required={required}
        />
      )}
    </div>
  );
}

/* ─── Main App Components ─────────────────────────── */

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Overview', href: '#overview' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Lifestyle', href: '#amenities' },
    { name: 'Inquire', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Main Navigation">
      <a href="#home" className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }} aria-label="Western Springs Home">
        <LogoIcon />
        <span className="logo-text" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-text-main)', letterSpacing: '1.5px' }}>WESTERN SPRINGS</span>
      </a>
      
      <div className="nav-links">
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} className="nav-link">{link.name}</a>
        ))}
      </div>

      <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Mobile Menu">
        {isOpen ? <X size={32} /> : <Menu size={32} />}
      </button>

      <a href="#contact" className="nav-cta" style={{ background: 'var(--color-text-main)', color: 'white', padding: '0.85rem 1.8rem', borderRadius: '50px', textDecoration: 'none', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '2px', transition: 'all 0.3s ease' }}>REGISTER INTEREST</a>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="mobile-nav-overlay"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="mobile-nav-link" 
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="nav-cta" 
              style={{ marginTop: '2rem', display: 'block' }}
              onClick={() => setIsOpen(false)}
            >
              REGISTER INTEREST
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);

  return (
    <section id="home" className="hero-wrapper">
      <FloatingParticles />
      <motion.img src="/family-forest.png" alt="Harmonious Sanctuary" className="bg-image" style={{ y }} />
      <div className="bg-overlay" />
      <div className="hero-content">
        <motion.div className="gold-divider" initial={{ width: 0 }} whileInView={{ width: 80 }} transition={{ duration: 1.5 }} />
        <AnimatedText 
          text="Harmonious Sanctuary" 
          className="hero-heading-main luxury-font shimmer-text" 
          delay={0.1} 
        />
        <motion.h1 className="hero-heading-sub" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }}>
          Where family roots meet mountain mist
        </motion.h1>
        <motion.p className="sub-heading" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1.5, delay: 1.2 }}>
          Experience a residential sanctuary designed for deep connection, 
          grounded wellness, and the unhurried rhythm of nature.
        </motion.p>
      </div>
    </section>
  );
};

const Philosophy = () => (
  <section id="overview" className="section" style={{ background: 'var(--color-mist)' }}>
    <div id="philosophy" className="philosophy-grid">
      <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <span className="section-subtitle">Our Inspiration</span>
        <h2 className="section-title luxury-font">The Soul of Western Springs</h2>
        <div className="phil-text-side">
          <p>
            Named after its most defining feature, <strong>Western Springs</strong> opens directly towards the majestic 
            <strong> Western Ghats</strong>—a living backdrop that shapes the climate, the views, and the way life feels here.
          </p>
          <p style={{ marginTop: '2rem' }}>
            This is where <strong>land meets light</strong>, where cool winds flow <strong>uninterrupted</strong>, 
            and where everyday living feels grounded and unhurried.
          </p>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="phil-image-wrapper">
        <div className="image-bg-motion" />
        <div className="gallery-wrapper">
          <img src="/wellness-yoga.png" alt="Wellness Yoga" className="gallery-image-main" />
        </div>
      </motion.div>
    </div>
  </section>
);

const Amenities = () => {
  const items = [
    { icon: Heart, title: "Family Integration", text: "Spaces designed for communal growth and multigenerational bonding." },
    { icon: Trees, title: "Botanical Living", text: "Homes that breathe with the lush flora of the Western Ghats range." },
    { icon: Sun, title: "Sun-Drenched Trails", text: "Private walking paths through native woodlands and wildflower meadows." },
    { icon: Wind, title: "Misty Microclimate", text: "Natural temperature regulation through carefully preserved mountain airflow." }
  ];

  return (
    <section id="amenities" className="section">
      <div className="section-title-wrap" style={{ textAlign: 'center', marginBottom: '6rem' }}>
        <span className="section-subtitle">Grounded Lifestyle</span>
        <h2 className="section-title luxury-font">Curated for Wellness</h2>
      </div>
      <div className="amenities-grid">
        {items.map((item, i) => (
          <motion.div key={i} className="amenity-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div className="amenity-icon"><item.icon size={28} /></div>
            <h3 className="amenity-title luxury-font" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
            <p className="amenity-text" style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });

  return (
    <section id="contact" className="section" style={{ background: 'var(--color-mist)' }}>
      <div className="contact-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        <div className="contact-info" style={{ background: 'var(--color-text-main)', color: 'white', padding: '5rem' }}>
          <span className="section-subtitle" style={{ color: 'var(--color-accent)' }}>Begin Your Journey</span>
          <h2 className="luxury-font" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Connect with the Sanctuary</h2>
          <p style={{ opacity: 0.7, marginBottom: '3rem' }}>Our concierge team is dedicated to helping you find your perfect grounded lifestyle.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}><MapPin color="var(--color-accent)" /> <span>Western Ghats Foothills, Silent Valley Road</span></div>
            <div style={{ display: 'flex', gap: '1rem' }}><Phone color="var(--color-accent)" /> <span>+91 800 555 0123</span></div>
          </div>
        </div>
        <div className="contact-form-side" style={{ padding: '5rem' }}>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div key="success" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center' }}>
                <CheckCircle size={72} color="var(--color-text-main)" strokeWidth={1} />
                <h3 className="luxury-font" style={{ marginTop: '2rem', fontSize: '2rem' }}>Welcome to the Sanctuary</h3>
                <p style={{ opacity: 0.7 }}>Our concierge team will reach out within 24 hours.</p>
                <button 
                  className="submit-btn" 
                  style={{ marginTop: '2rem', background: 'transparent', color: 'var(--color-text-main)', border: '1px solid var(--color-text-main)', width: 'auto', padding: '0.8rem 2rem', fontSize: '0.7rem' }} 
                  onClick={() => setSubmitted(false)}
                >
                  BACK TO FORM
                </button>
              </motion.div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} aria-label="Interest Registration Form">
                <FloatField id="name" label="Your Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
                <FloatField id="phone" label="Phone" type="tel" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} required />
                <FloatField id="email" label="Email" type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required />
                <FloatField id="message" label="Message" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} rows={3} />
                <button type="submit" className="submit-btn" style={{ width: '100%', marginTop: '2.5rem' }}>SEND INQUIRY</button>
              </form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="footer-main">
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '5rem', marginBottom: '5rem' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <LogoIcon /> <span style={{ color: 'white', fontWeight: 700, letterSpacing: '1px' }}>WESTERN SPRINGS</span>
        </div>
        <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>A Harmonious Sanctuary in the Western Ghats. Crafted for family, nature, and wellness.</p>
      </div>
      <div>
        <h4 className="footer-heading" style={{ marginBottom: '2rem' }}>Discover</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <a href="#overview" className="footer-link" style={{ textDecoration: 'none', color: 'inherit' }}>Overview</a>
          <a href="#philosophy" className="footer-link" style={{ textDecoration: 'none', color: 'inherit' }}>Philosophy</a>
          <a href="#amenities" className="footer-link" style={{ textDecoration: 'none', color: 'inherit' }}>Lifestyle</a>
        </div>
      </div>
      <div>
        <h4 className="footer-heading" style={{ marginBottom: '2rem' }}>Philosophy</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <a href="#" className="footer-link" style={{ textDecoration: 'none', color: 'inherit' }}>Family First</a>
          <a href="#" className="footer-link" style={{ textDecoration: 'none', color: 'inherit' }}>Botanical Integration</a>
          <a href="#" className="footer-link" style={{ textDecoration: 'none', color: 'inherit' }}>Sustainability</a>
        </div>
      </div>
      <div>
        <h4 className="footer-heading" style={{ marginBottom: '2rem' }}>Follow</h4>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Globe size={20} /> <Share2 size={20} />
        </div>
      </div>
    </div>
    <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '3rem', textAlign: 'center', fontSize: '0.8rem', opacity: 0.5 }}>
      © 2026 Western Springs Estates. Harmonious Sanctuary.
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />
      <Hero />
      <Philosophy />
      <Amenities />
      <Contact />
      <Footer />
    </div>
  );
}
