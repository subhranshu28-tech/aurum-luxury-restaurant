import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  Play,
  Sparkles,
  UtensilsCrossed,
  Wine,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const photos = {
  hero: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1500&q=88",
  pasta: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
  salmon: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85",
  dessert: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=85",
  dining: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85",
  chef: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=85",
  interior: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85",
  ingredients: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",
  oysters: "https://images.unsplash.com/photo-1579684947550-22e945225d9a?auto=format&fit=crop&w=900&q=85",
};

const dishes = [
  { name: "Wild mushroom tagliatelle", category: "Mains", price: "$32", note: "Hand-cut pasta, woodland mushrooms, aged parmesan", image: photos.pasta },
  { name: "Miso-glazed king salmon", category: "Mains", price: "$40", note: "Wild-caught salmon, spring greens, citrus beurre blanc", image: photos.salmon },
  { name: "Dark chocolate fondant", category: "Dessert", price: "$18", note: "Valrhona chocolate, vanilla bean, sour cherry", image: photos.dessert },
  { name: "Citrus-cured scallop", category: "Starters", price: "$24", note: "Hokkaido scallop, bergamot, garden herbs", image: photos.oysters },
  { name: "Burrata & heirloom tomato", category: "Starters", price: "$22", note: "Creamy burrata, late-summer tomato, basil oil", image: photos.ingredients },
  { name: "AURUM tasting selection", category: "Dessert", price: "$26", note: "A little something sweet, chosen by our pastry chef", image: photos.dessert },
];
const categories = ["All", "Starters", "Mains", "Dessert"];
const navItems = [["Home", "#home"], ["Our story", "#story"], ["Menu", "#menu"], ["Gallery", "#gallery"], ["Contact", "#contact"]];

function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? "brand-footer" : ""}`} href="#home" aria-label="AURUM Restaurant home">
      <span className="brand-monogram" aria-hidden="true">A</span>
      <span className="brand-lockup"><strong>AURUM</strong><small>FINE DINING</small></span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, italic, copy, light = false }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
      <h2>{title} {italic && <em>{italic}</em>}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [videoOpen, setVideoOpen] = useState(false);
  const [reservationStatus, setReservationStatus] = useState("");
  const [reservationError, setReservationError] = useState("");
  const [today, setToday] = useState("");
  const heroRef = useRef(null);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const visibleDishes = category === "All" ? dishes : dishes.filter((dish) => dish.category === category);

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  useEffect(() => {
    const updateHeader = () => setHeaderScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal-up").forEach((element) => {
        gsap.fromTo(element, { y: 30, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: reduceMotion ? 0 : 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
    });
    return () => ctx.revert();
  }, [reduceMotion]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setVideoOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleReservation = (event) => {
    event.preventDefault();
    setReservationError("");
    setReservationStatus("");
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const date = String(data.get("date") || "");
    if (!name || date < today) {
      setReservationError(!name ? "Please enter your name." : "Choose a date that is today or later.");
      return;
    }
    if (!/^[+0-9().\s-]{7,24}$/.test(phone)) {
      setReservationError("Please enter a valid phone number.");
      return;
    }
    setReservationStatus(`Thank you, ${name.split(" ")[0]}. Your request is ready — our reservations team will be in touch to confirm. This is a demo request, not a confirmed booking.`);
    form.reset();
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className={`site-header ${headerScrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <Brand />
          <nav className={`desktop-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
            {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          </nav>
          <a className="header-book" href="#reservation">Reserve a table <ArrowRight size={15} strokeWidth={1.6} /></a>
          <button className="mobile-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
            {menuOpen ? <X size={21} /> : <MenuIcon size={21} />}
          </button>
        </div>
      </header>

      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <span className="eyebrow hero-eyebrow"><span className="eyebrow-line" />A quieter kind of extraordinary</span>
            <h1>Taste the<br /><em>extraordinary.</em></h1>
            <p className="hero-description">An evening shaped by the season. Thoughtful ingredients, quietly confident craft, and the pleasure of being right where you are.</p>
            <div className="hero-actions">
              <a className="button-gold" href="#menu">Explore the menu <ArrowRight size={16} /></a>
              <button className="watch-button" onClick={() => setVideoOpen(true)} type="button"><span className="play-ring"><Play size={13} fill="currentColor" /></span> Discover AURUM</button>
            </div>
            <div className="hero-note"><span className="note-rule" />Season-led. Always considered.</div>
          </motion.div>
          <motion.div
            className="hero-visual"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94, x: 22 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="hero-image-halo" />
            <img className="hero-food" src={photos.hero} alt="A beautifully plated chef's tasting dish at AURUM" fetchpriority="high" />
            <div className="hero-image-shade" />
            <div className="image-caption"><span>01 / 04</span><span className="caption-line" /><span>THE FIRST COURSE</span></div>
            <div className="image-stamp" aria-hidden="true"><span>CRAFTED<br />WITH INTENTION</span><span className="stamp-star">✳</span></div>
          </motion.div>
        </div>
        <a className="scroll-cue" href="#experience"><span>Scroll to discover</span><ArrowDown size={14} /></a>
        <div className="hero-index">EST. MMXXIV <span>—</span> NEW YORK</div>
      </section>

      <section className="experience-strip" id="experience" aria-label="The AURUM experience">
        <div className="experience-item"><UtensilsCrossed /><div><strong>Season-led cuisine</strong><span>Ingredients with a story</span></div></div>
        <span className="strip-divider" />
        <div className="experience-item"><Sparkles /><div><strong>Considered surroundings</strong><span>Room to settle in</span></div></div>
        <span className="strip-divider" />
        <div className="experience-item"><Wine /><div><strong>Made for the moment</strong><span>Memories, not occasions</span></div></div>
      </section>

      <section className="story section-pad" id="story">
        <div className="story-image-wrap reveal-up">
          <img src={photos.dining} alt="Warmly lit AURUM dining room set for dinner" loading="lazy" />
          <div className="story-image-label"><span>THE AURUM TABLE</span><span>40° 43' 12.4&quot; N</span></div>
        </div>
        <div className="story-copy reveal-up">
          <SectionHeading eyebrow="A little about us" title="The art of" italic="being here." />
          <p>We believe the best meals are never just about what is on the plate. They are the unhurried conversations, the last light through the window, and the feeling that everything is exactly as it should be.</p>
          <p>Our kitchen follows the seasons and lets each ingredient speak for itself. Our room is made for gathering, lingering, and finding a reason to stay for one more glass.</p>
          <a className="text-link" href="#contact">A place at our table <ArrowDownRight size={16} /></a>
        </div>
      </section>

      <section className="menu-section section-pad" id="menu">
        <div className="menu-top reveal-up">
          <SectionHeading eyebrow="From our kitchen" title="A taste of" italic="the season." copy="Good things, simply done. Our menu moves gently with the seasons and the people who grow them." />
          <a className="text-link menu-link" href="#reservation">View a sample menu <ArrowRight size={16} /></a>
        </div>
        <div className="menu-filter" role="group" aria-label="Filter dishes by category">
          {categories.map((item) => <button key={item} type="button" className={category === item ? "filter-active" : ""} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
        </div>
        <div className="dish-grid">
          <AnimatePresence mode="popLayout">
            {visibleDishes.map((dish, index) => (
              <motion.article className="dish-card" key={dish.name} layout initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.3, delay: index * 0.035 }}>
                <a className="dish-image" href="#reservation" aria-label={`Reserve a table to enjoy ${dish.name}`}>
                  <img src={dish.image} alt={dish.name} loading="lazy" />
                  <span className="dish-order" aria-hidden="true"><ArrowRight size={17} /></span>
                </a>
                <div className="dish-details"><div><h3>{dish.name}</h3><span>{dish.note}</span></div><strong>{dish.price}</strong></div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        <p className="menu-footnote">Our menu changes with the seasons. Please let us know about dietary requirements when booking.</p>
      </section>

      <section className="quote-band">
        <img src={photos.interior} alt="" loading="lazy" aria-hidden="true" />
        <div className="quote-overlay" />
        <div className="quote-content reveal-up">
          <span className="eyebrow"><span className="eyebrow-line" />A note from the kitchen</span>
          <blockquote>“The finest ingredient<br />is <em>attention.</em>”</blockquote>
          <span className="quote-credit">CHEF ELIAS MOREAU <span>·</span> EXECUTIVE CHEF</span>
        </div>
      </section>

      <section className="chef-section section-pad">
        <div className="chef-copy reveal-up">
          <SectionHeading eyebrow="Meet the chef" title="A little less," italic="a little better." />
          <p>Chef Elias Moreau's cooking is guided by a simple idea: start with something beautiful, then know when to stop. After years in kitchens across Europe and the East Coast, he has found his home in the ingredients and growers around ours.</p>
          <div className="chef-signature">Elias Moreau<span>Executive Chef</span></div>
        </div>
        <div className="chef-photo reveal-up"><img src={photos.chef} alt="Chef Elias Moreau in the AURUM kitchen" loading="lazy" /><span className="photo-note">IN THE KITCHEN, EVERY DAY</span></div>
      </section>

      <section className="gallery-section section-pad" id="gallery">
        <div className="gallery-heading reveal-up"><SectionHeading eyebrow="A feeling, in frames" title="Come on" italic="in." /><p>A few small moments from around the table.</p></div>
        <div className="gallery-grid">
          {[{ src: photos.dining, alt: "Candlelit tables in the dining room", cls: "gallery-large" }, { src: photos.salmon, alt: "A seasonal salmon course", cls: "" }, { src: photos.interior, alt: "The warm details of the AURUM dining room", cls: "" }, { src: photos.pasta, alt: "Fresh pasta with seasonal ingredients", cls: "gallery-wide" }].map((image) => (
            <a className={`gallery-image ${image.cls}`} key={image.alt} href="#reservation" aria-label="Reserve your own evening at AURUM">
              <img src={image.src} alt={image.alt} loading="lazy" /><span className="gallery-view"><ArrowRight size={17} /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="reservation section-pad" id="reservation">
        <div className="reservation-intro reveal-up">
          <SectionHeading eyebrow="Your evening, considered" title="Make an" italic="occasion." copy="Some evenings deserve a little more time. Tell us when you have in mind and we’ll take it from there." />
          <div className="reservation-aside">
            <span><Clock3 size={16} /> Tuesday – Sunday, 5 pm – 10 pm</span>
            <span><MapPin size={16} /> 18 Mercer Street, New York</span>
            <a href="tel:+12125550184">+1 (212) 555-0184</a>
          </div>
        </div>
        <form className="reservation-form reveal-up" onSubmit={handleReservation} noValidate>
          <div className="form-row">
            <label>Your name<input name="name" autoComplete="name" placeholder="How should we address you?" required maxLength={80} /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
          </div>
          <div className="form-row">
            <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" required /></label>
            <label>Number of guests<span className="select-wrap"><select name="guests" defaultValue="2" required><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5 guests</option><option value="6">6 guests</option><option value="7+">7+ guests</option></select><ChevronDown size={15} /></span></label>
          </div>
          <div className="form-row">
            <label>Date<input name="date" type="date" min={today || undefined} required /></label>
            <label>Preferred time<span className="select-wrap"><select name="time" defaultValue="" required><option value="" disabled>Select a time</option><option>5:00 pm</option><option>5:30 pm</option><option>6:00 pm</option><option>6:30 pm</option><option>7:00 pm</option><option>7:30 pm</option><option>8:00 pm</option><option>8:30 pm</option><option>9:00 pm</option></select><ChevronDown size={15} /></span></label>
          </div>
          <label>Anything we should know? <span className="optional">(optional)</span><textarea name="requests" rows="3" maxLength="500" placeholder="A celebration, dietary needs, or a favorite table..." /></label>
          {reservationError && <p className="form-message form-error" role="alert">{reservationError}</p>}
          {reservationStatus && <p className="form-message form-success" role="status"><Check size={16} />{reservationStatus}</p>}
          <div className="form-bottom"><button className="button-gold" type="submit">Request a table <ArrowRight size={16} /></button><small>We’ll be in touch to confirm your request.<br />Demo only — no booking is made online.</small></div>
        </form>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-content section-pad">
          <div className="contact-left reveal-up"><SectionHeading eyebrow="Find your way here" title="We saved" italic="you a seat." /><p>In the heart of downtown, just around the corner from wherever your evening begins.</p><a className="text-link" href="https://maps.google.com/?q=18+Mercer+Street+New+York" target="_blank" rel="noreferrer">Get directions <ArrowRight size={16} /></a></div>
          <div className="contact-details reveal-up">
            <div><span className="detail-label">VISIT</span><p>18 Mercer Street<br />New York, NY 10013</p></div>
            <div><span className="detail-label">SAY HELLO</span><a href="tel:+12125550184">+1 (212) 555-0184</a><a href="mailto:hello@aurum.restaurant">hello@aurum.restaurant</a></div>
            <div><span className="detail-label">WHEN</span><p>Tuesday – Sunday<br />Dinner, 5 pm – 10 pm</p></div>
          </div>
        </div>
        <div className="map-panel" role="img" aria-label="Map showing AURUM at 18 Mercer Street, New York">
          <div className="map-lines" aria-hidden="true" />
          <div className="map-pin"><span className="pin-dot" /><span>AURUM <small>18 MERCER STREET</small></span></div>
          <span className="map-neighborhood">SOHO · NEW YORK</span>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top"><Brand footer /><p>Good food. Good company.<br />A little more time.</p><a className="social-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Visit AURUM on Instagram"><Instagram size={19} /></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} AURUM RESTAURANT. ALL RIGHTS RESERVED.</span><nav aria-label="Footer navigation">{navItems.slice(1).map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav><a href="#home" className="back-top">Back to top ↑</a></div>
      </footer>

      <AnimatePresence>
        {videoOpen && (
          <motion.div className="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setVideoOpen(false); }}>
            <button type="button" className="modal-close" onClick={() => setVideoOpen(false)} aria-label="Close AURUM introduction"><X size={20} /></button>
            <motion.div className="video-card" initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97 }}>
              <img src={photos.dining} alt="" />
              <div className="video-card-shade" />
              <div className="video-card-copy"><span className="eyebrow"><span className="eyebrow-line" />AURUM, after hours</span><h2 id="video-title">The evening<br /><em>is yours.</em></h2><p>Seasonal plates, a softly lit room, and nowhere else you need to be.</p><a className="button-gold" href="#reservation" onClick={() => setVideoOpen(false)}>Find your table <ArrowRight size={16} /></a></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
