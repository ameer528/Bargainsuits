import { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu, X, ArrowUpRight, MapPin, Phone,
  CalendarDays, Users, Sparkles, Instagram, Facebook, ArrowRight
} from "lucide-react";
import "./index.css";

const PHONE = "2348033929993";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Guests");

  const whatsapp = (message) =>
    `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

  const bookNow = () => {
    const message = `Hello Bargain Suits, I would like to make an accommodation enquiry.
Check-in: ${checkIn || "Not specified"}
Check-out: ${checkOut || "Not specified"}
Guests: ${guests}`;
    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  };

  const contact = () => {
    window.open(
      whatsapp("Hello Bargain Suits, I would like to make an accommodation enquiry."),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const navLinks = [
    ["Home", "#home"],
    ["The Experience", "#experience"],
    ["Gallery", "#gallery"],
    ["About", "#about"],
    ["Location", "#location"]
  ];

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark">B.</span>
          <span>
            <strong>BARGAIN SUITS</strong>
            <small>VICTORIA ISLAND · LAGOS</small>
          </span>
        </a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map(([label, link]) => (
            <a key={label} href={link} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <button className="mobile-book" onClick={contact}>
            Make an enquiry <ArrowUpRight size={16} />
          </button>
        </div>

        <button className="nav-cta" onClick={contact}>
          Make an enquiry <ArrowUpRight size={16} />
        </button>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              YOUR LAGOS STAY, REIMAGINED
            </span>
            <h1>A place to<br /><em>feel at home.</em></h1>
            <p>
              Discover a welcoming accommodation experience
              in the heart of Victoria Island, Lagos.
            </p>
            <div className="hero-actions">
              <button className="button-light" onClick={contact}>
                Explore your stay <ArrowUpRight size={18} />
              </button>
              <a href="#experience" className="text-link">
                Discover more <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
        <div className="hero-bottom">
          <span>LAGOS, NIGERIA</span>
          <span>6°25' N · 3°25' E</span>
        </div>
      </section>

      <section className="booking-section">
        <div className="booking-intro">
          <span className="eyebrow dark-eyebrow">PLAN YOUR VISIT</span>
          <h2>Let's find your <em>space.</em></h2>
        </div>
        <div className="booking-form">
          <label>
            <span><CalendarDays size={15} /> CHECK IN</span>
            <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
          </label>
          <label>
            <span><CalendarDays size={15} /> CHECK OUT</span>
            <input type="date" value={checkOut} min={checkIn || undefined} onChange={(e) => setCheckOut(e.target.value)} />
          </label>
          <label>
            <span><Users size={15} /> GUESTS</span>
            <select value={guests} onChange={(e) => setGuests(e.target.value)}>
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4 Guests</option>
              <option>5+ Guests</option>
            </select>
          </label>
          <button className="booking-button" onClick={bookNow}>
            Enquire now <ArrowUpRight size={18} />
          </button>
        </div>
      </section>

      <section className="experience section-pad" id="experience">
        <div className="section-heading">
          <div>
            <span className="eyebrow dark-eyebrow">THE BARGAIN SUITS EXPERIENCE</span>
            <h2>More than a stay.<br /><em>A feeling.</em></h2>
          </div>
          <p>
            Whether you're visiting Lagos for business or leisure,
            make your time here count. Find a comfortable place
            to unwind and make yourself at home.
          </p>
        </div>
        <div className="experience-grid">
          <motion.div className="experience-image main-experience" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=85" alt="Elegant hotel bedroom" />
            <div className="image-caption">
              <span>01</span>
              <strong>Your own space to unwind.</strong>
            </div>
          </motion.div>
          <div className="experience-side">
            <motion.div className="experience-image" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85" alt="Contemporary interior" />
            </motion.div>
            <div className="experience-note">
              <Sparkles size={20} />
              <h3>Designed around your comfort.</h3>
              <p>Your next Lagos experience begins with a place to call your own.</p>
              <button className="dark-link" onClick={contact}>
                Make an enquiry <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="statement">
        <span className="eyebrow">THE ART OF A GOOD STAY</span>
        <h2>Find your rhythm.<br /><em>Enjoy every moment.</em></h2>
        <p>A welcoming address in one of Lagos' most recognised neighbourhoods.</p>
      </section>

      <section className="gallery section-pad" id="gallery">
        <div className="gallery-heading">
          <div>
            <span className="eyebrow dark-eyebrow">A GLIMPSE INSIDE</span>
            <h2>Spaces worth <em>staying for.</em></h2>
          </div>
          <button className="dark-link" onClick={contact}>
            Ask about accommodation <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000&q=85" alt="Beautiful interior" />
          <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&q=85" alt="Modern living space" />
          <img src="https://images.unsplash.com/photo-1617104678098-de229db51175?w=1000&q=85" alt="Elegant room interior" />
        </div>
        <p className="gallery-disclaimer">
          Illustrative interior photography. Actual accommodation photographs
          and room details will be added after confirmation.
        </p>
      </section>

      <section className="about-section" id="about">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85" alt="Warm modern accommodation interior" />
        </div>
        <div className="about-content">
          <span className="eyebrow">A WELCOME IN LAGOS</span>
          <h2>Your time in Lagos deserves a <em>good beginning.</em></h2>
          <p>
            Located on Kofo Abayomi Street, Victoria Island,
            Bargain Suits offers an accommodation address in the heart of Lagos.
          </p>
          <p>
            Get in touch with our team to discuss your visit,
            accommodation needs and reservation enquiries.
          </p>
          <button className="button-light" onClick={contact}>
            Talk to us <ArrowUpRight size={17} />
          </button>
        </div>
      </section>

      <section className="location-section section-pad" id="location">
        <div className="location-copy">
          <span className="eyebrow dark-eyebrow">FIND YOUR WAY HERE</span>
          <h2>Right where<br />you need to <em>be.</em></h2>
          <div className="location-detail">
            <MapPin size={21} />
            <div>
              <strong>Our address</strong>
              <p>25C, Kofo Abayomi Street,<br />Victoria Island, Lagos, Nigeria.</p>
            </div>
          </div>
          <div className="location-detail">
            <Phone size={20} />
            <div>
              <strong>Call us</strong>
              <p>+234 803 392 9993</p>
            </div>
          </div>
          <a className="dark-link" href="https://www.google.com/maps/search/?api=1&query=25C+Kofo+Abayomi+Street+Victoria+Island+Lagos" target="_blank" rel="noreferrer">
            Get directions <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="map-frame">
          <iframe
            title="Bargain Suits location"
            src="https://maps.google.com/maps?q=Kofo%20Abayomi%20Street%20Victoria%20Island%20Lagos&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <section className="final-cta">
        <span className="eyebrow">YOUR NEXT STAY STARTS HERE</span>
        <h2>Let's make Lagos <em>memorable.</em></h2>
        <p>Have questions or planning a visit? We'd love to hear from you.</p>
        <button className="button-light" onClick={contact}>
          Enquire on WhatsApp <ArrowUpRight size={18} />
        </button>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a href="#home" className="brand footer-brand">
            <span className="brand-mark">B.</span>
            <span>
              <strong>BARGAIN SUITS</strong>
              <small>VICTORIA ISLAND · LAGOS</small>
            </span>
          </a>
          <p>A welcoming address in the heart of Lagos.</p>
          <div className="social-links">
            <a href="https://instagram.com/" aria-label="Instagram"><Instagram /></a>
            <a href="https://facebook.com/" aria-label="Facebook"><Facebook /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Bargain Suits. All rights reserved.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}

export default App;
