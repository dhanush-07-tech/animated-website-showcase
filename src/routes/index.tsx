import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Instagram,
  Menu,
  Scissors,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import cutPhoto from "@/assets/glowence-cut.jpg.asset.json";
import heroPhoto from "@/assets/glowence-portrait.jpg.asset.json";
import stylingPhoto from "@/assets/glowence-styling.jpg.asset.json";
import washPhoto from "@/assets/glowence-wash.jpg.asset.json";

const navigation = [
  { label: "Our story", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "Kind words", href: "#kind-words" },
  { label: "Pricing", href: "#pricing" },
];

const services = [
  {
    number: "01",
    category: "Hair",
    name: "Cut & finish",
    description: "A thoughtful shape, a beautiful finish, and a style that feels like yours.",
    detail: "45–75 minutes",
    price: "from ₹1,200",
    tone: "rose",
  },
  {
    number: "02",
    category: "Colour",
    name: "Colour, softly",
    description: "Dimension and shine that grow out gracefully and feel entirely your own.",
    detail: "2–3 hours",
    price: "from ₹3,500",
    tone: "sage",
  },
  {
    number: "03",
    category: "Beauty",
    name: "Little rituals",
    description: "Restorative care for your scalp, skin, and the space between busy days.",
    detail: "30–60 minutes",
    price: "from ₹900",
    tone: "gold",
  },
];

const workPhotos = [
  {
    src: stylingPhoto.url,
    alt: "A stylist shaping a guest’s hair with a round brush.",
    title: "The softest finish",
    className: "work-tall",
  },
  {
    src: cutPhoto.url,
    alt: "A close look at a careful, detailed haircut.",
    title: "In good hands",
    className: "work-short",
  },
  {
    src: washPhoto.url,
    alt: "A guest relaxing during a gentle hair wash.",
    title: "A moment to exhale",
    className: "work-short",
  },
];

const guestNotes = [
  {
    quote: "I finally found a cut that feels like me on my very best day.",
    name: "A regular guest",
    service: "Cut & finish",
  },
  {
    quote: "The whole appointment felt calm, considered, and completely personal.",
    name: "A first-time guest",
    service: "Colour consultation",
  },
  {
    quote: "I came in for a refresh and left feeling like the most relaxed version of myself.",
    name: "A returning guest",
    service: "Little rituals",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eddy & Joy — Hair, Colour & Beauty Studio" },
      {
        name: "description",
        content:
          "Thoughtful cuts, expressive colour, and a little time just for you at Eddy & Joy, a warm and personal hair and beauty studio.",
      },
      { property: "og:title", content: "Eddy & Joy — Hair, Colour & Beauty Studio" },
      {
        property: "og:description",
        content:
          "Thoughtful cuts, expressive colour, and a little time just for you at Eddy & Joy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap",
      },
    ],
  }),
  component: EddyAndJoy,
});

function EddyAndJoy() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [selectedService, setSelectedService] = useState(services[0]?.name ?? "Cut & finish");
  const [activeNoteIndex, setActiveNoteIndex] = useState(0);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const item of revealItems) {
        item.setAttribute("data-visible", "true");
      }

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14 },
    );

    for (const item of revealItems) {
      observer.observe(item);
    }

    return () => observer.disconnect();
  }, []);

  function openBooking(serviceName?: string): void {
    if (serviceName !== undefined) {
      setSelectedService(serviceName);
    }

    setBookingComplete(false);
    setBookingOpen(true);
  }

  const currentNote = guestNotes[activeNoteIndex];

  return (
    <div className="salon-site" id="home">
      <div className="announcement-bar">
        <Sparkles aria-hidden="true" size={14} />
        <span>A softer kind of salon experience</span>
        <Sparkles aria-hidden="true" size={14} />
      </div>

      <header className="site-header">
        <div className="header-inner site-shell">
          <a className="brand-lockup" href="#home" aria-label="Eddy and Joy home">
            <span className="brand-mark" aria-hidden="true">
              E<span>&amp;</span>J
            </span>
            <span className="brand-name">Eddy <span>&amp;</span> Joy</span>
          </a>

          <nav className="desktop-navigation" aria-label="Main navigation">
            {navigation.map((item) => (
              <a className="navigation-link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <Button
              className="site-button header-booking"
              onClick={() => openBooking()}
              type="button"
            >
              Book a visit <ArrowUpRight aria-hidden="true" />
            </Button>
            <Button
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
              size="icon"
              type="button"
              variant="ghost"
            >
              {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <nav className="mobile-navigation" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a
                className="mobile-navigation-link"
                href={item.href}
                key={item.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label} <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main>
        <section className="hero-section site-shell" aria-labelledby="hero-title">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" />
              A little care goes a long way
            </p>
            <h1 id="hero-title">
              Beauty that
              <br />
              <em>feels like you.</em>
            </h1>
            <p className="hero-description">
              Thoughtful hair, feel-good beauty, and a moment that’s entirely your own.
            </p>
            <div className="hero-actions">
              <Button className="site-button" onClick={() => openBooking()} size="lg" type="button">
                Find your next visit <ArrowUpRight aria-hidden="true" />
              </Button>
              <a className="quiet-link" href="#services">
                Take a look <ArrowDown aria-hidden="true" size={15} />
              </a>
            </div>
            <div className="hero-note">
              <span className="hero-note-mark" aria-hidden="true"><Scissors size={15} /></span>
              <span>Good hair starts with a good conversation.</span>
            </div>
          </div>

          <div className="hero-image-wrap" data-reveal>
            <div className="hero-image-frame">
              <img
                alt="A guest with softly styled, flowing hair at Eddy & Joy."
                className="hero-image"
                fetchPriority="high"
                src={heroPhoto.url}
              />
            </div>
            <div className="hero-image-caption">
              <span className="caption-number">EJ / 01</span>
              <span>Made to feel like you</span>
            </div>
            <div className="hero-photo-seal" aria-hidden="true">
              <span>your time</span>
              <span>your style</span>
              <span>your glow</span>
            </div>
          </div>
        </section>

        <div className="value-strip" aria-label="What makes Eddy and Joy special">
          <div className="value-strip-inner site-shell">
            <span><Sparkles aria-hidden="true" /> Thoughtful by nature</span>
            <span><Check aria-hidden="true" /> Personal, never rushed</span>
            <span><Star aria-hidden="true" /> A little joy in every visit</span>
          </div>
        </div>

        <section className="story-section section-pad" id="about" aria-labelledby="story-title">
          <div className="story-layout site-shell">
            <div className="story-image-column" data-reveal>
              <div className="story-image-wrap">
                <img
                  alt="A stylist creating soft, natural movement with a round brush."
                  className="story-image"
                  loading="lazy"
                  src={stylingPhoto.url}
                />
              </div>
              <p className="image-footnote"><span>01</span> Considered care, from the first hello.</p>
            </div>

            <div className="story-copy" data-reveal>
              <p className="eyebrow"><span className="eyebrow-line" />Our point of view</p>
              <h2 id="story-title">A little more <em>you.</em></h2>
              <p className="story-intro">
                We believe the best kind of beauty doesn’t change who you are. It helps you feel
                more at home in it.
              </p>
              <p className="story-detail">
                So we listen first, work with what makes you wonderfully you, and make room for a
                little breathing space along the way.
              </p>
              <a className="text-link" href="#services">
                Find your kind of care <ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <div className="story-signature" aria-label="Eddy and Joy">
                <span>With care,</span>
                <strong>Eddy <span>&amp;</span> Joy</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services" aria-labelledby="services-title">
          <div className="site-shell">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow"><span className="eyebrow-line" />A little something for you</p>
                <h2 id="services-title">Find your <em>feel-good.</em></h2>
              </div>
              <p className="section-aside">
                The right cut. A colour that feels natural. A reason to slow down.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <article className={`service-card service-${service.tone}`} data-reveal key={service.number}>
                  <div className="service-card-topline">
                    <span className="service-number">{service.number}</span>
                    <span className="service-category">{service.category}</span>
                  </div>
                  <div className="service-icon" aria-hidden="true">
                    {service.number === "01" ? <Scissors /> : <Sparkles />}
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <div className="service-card-bottom">
                    <span>{service.detail}<br /><strong>{service.price}</strong></span>
                    <Button
                      aria-label={`Ask about ${service.name}`}
                      className="service-book-button"
                      onClick={() => openBooking(service.name)}
                      size="icon"
                      type="button"
                      variant="outline"
                    >
                      <ArrowUpRight aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work" aria-labelledby="work-title">
          <div className="site-shell">
            <div className="section-heading work-heading" data-reveal>
              <div>
                <p className="eyebrow"><span className="eyebrow-line" />A glimpse inside</p>
                <h2 id="work-title">Our work speaks <em>softly.</em></h2>
              </div>
              <p className="section-aside">
                Little details. Thoughtful hands. And a look that still feels like you.
              </p>
            </div>

            <div className="work-gallery">
              {workPhotos.map((photo, index) => (
                <figure className={`work-photo ${photo.className}`} data-reveal key={photo.title}>
                  <div className="work-photo-image">
                    <img alt={photo.alt} loading="lazy" src={photo.src} />
                    <span className="work-photo-index">0{index + 1}</span>
                  </div>
                  <figcaption>{photo.title}</figcaption>
                </figure>
              ))}
            </div>

            <p className="gallery-note" data-reveal>
              <span className="eyebrow-line" /> Every look begins with listening.
            </p>
          </div>
        </section>

        <section className="kind-words-section section-pad" id="kind-words" aria-labelledby="kind-words-title">
          <div className="kind-words-layout site-shell">
            <div className="kind-words-intro" data-reveal>
              <p className="eyebrow"><span className="eyebrow-line" />A few kind words</p>
              <h2 id="kind-words-title">The best part is <em>how you feel.</em></h2>
              <p>A little note from someone who’s sat in our chair.</p>
              <div className="review-controls">
                <Button
                  aria-label="Previous guest note"
                  className="review-arrow"
                  onClick={() => setActiveNoteIndex((index) => (index + guestNotes.length - 1) % guestNotes.length)}
                  size="icon"
                  type="button"
                  variant="outline"
                >
                  <ArrowLeft aria-hidden="true" />
                </Button>
                <span className="review-count">0{activeNoteIndex + 1} <span>/</span> 0{guestNotes.length}</span>
                <Button
                  aria-label="Next guest note"
                  className="review-arrow"
                  onClick={() => setActiveNoteIndex((index) => (index + 1) % guestNotes.length)}
                  size="icon"
                  type="button"
                  variant="outline"
                >
                  <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="review-quote" aria-live="polite" data-reveal>
              {currentNote !== undefined ? (
                <>
                  <div className="quote-stars" aria-label="Five stars">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star aria-hidden="true" fill="currentColor" key={index} size={15} />
                    ))}
                  </div>
                  <blockquote>“{currentNote.quote}”</blockquote>
                  <div className="quote-author">
                    <span className="quote-avatar" aria-hidden="true">EJ</span>
                    <span><strong>{currentNote.name}</strong><small>{currentNote.service}</small></span>
                    <Sparkles aria-hidden="true" className="quote-sparkle" />
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </section>

        <section className="pricing-section section-pad" id="pricing" aria-labelledby="pricing-title">
          <div className="pricing-layout site-shell">
            <div className="pricing-intro" data-reveal>
              <p className="eyebrow"><span className="eyebrow-line" />A little clarity</p>
              <h2 id="pricing-title">Good things, <em>made simple.</em></h2>
              <p>Every visit is personal. Here’s a gentle place to start.</p>
              <a className="text-link" href="#services">
                Explore our services <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>

            <div className="price-list" data-reveal>
              {services.map((service) => (
                <div className="price-row" key={service.number}>
                  <span className="price-index">{service.number}</span>
                  <span className="price-name"><strong>{service.name}</strong><small>{service.category} · {service.detail}</small></span>
                  <span className="price-value">{service.price}</span>
                  <Button
                    aria-label={`Book ${service.name}`}
                    className="price-arrow"
                    onClick={() => openBooking(service.name)}
                    size="icon"
                    type="button"
                    variant="ghost"
                  >
                    <ArrowUpRight aria-hidden="true" />
                  </Button>
                </div>
              ))}
              <p className="pricing-footnote">A quick conversation helps us find the right fit for you.</p>
            </div>
          </div>
        </section>

        <section className="closing-section" id="visit" aria-labelledby="closing-title">
          <div className="closing-inner site-shell" data-reveal>
            <div className="closing-stamp" aria-hidden="true"><Sparkles /><span>A little joy<br />goes a long way</span></div>
            <p className="eyebrow">A good hair day is calling</p>
            <h2 id="closing-title">Come as you are.<br /><em>Leave feeling like you.</em></h2>
            <Button className="site-button closing-button" onClick={() => openBooking()} size="lg" type="button">
              Let’s find a time <ArrowUpRight aria-hidden="true" />
            </Button>
            <p className="closing-note">We’ll make a little room for you.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main site-shell">
          <a className="brand-lockup footer-brand" href="#home" aria-label="Eddy and Joy home">
            <span className="brand-mark" aria-hidden="true">E<span>&amp;</span>J</span>
            <span className="brand-name">Eddy <span>&amp;</span> Joy</span>
          </a>
          <p>For the hair, the heart,<br />and the in-between.</p>
          <div className="footer-links">
            <span className="footer-label">Find your way</span>
            <a href="#services">Services</a>
            <a href="#work">Our work</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div className="footer-social">
            <span className="footer-label">Stay a little longer</span>
            <a aria-label="Eddy and Joy on Instagram" href="https://www.instagram.com/" rel="noreferrer" target="_blank">
              <Instagram aria-hidden="true" /> Instagram <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </div>
        </div>
        <div className="footer-bottom site-shell">
          <span>© 2026 Eddy <span>&amp;</span> Joy</span>
          <a href="#home">Back to the beginning <ArrowUpRight aria-hidden="true" size={14} /></a>
          <span>Made with a little more joy.</span>
        </div>
      </footer>

      <Dialog onOpenChange={setBookingOpen} open={bookingOpen}>
        <DialogContent className="booking-dialog">
          <DialogHeader className="booking-dialog-header">
            <p className="eyebrow"><span className="eyebrow-line" />A little time for you</p>
            <DialogTitle className="booking-title">Let’s plan your <em>visit.</em></DialogTitle>
            <DialogDescription className="booking-description">
              Tell us what you’re looking for and we’ll help find a time that feels right.
            </DialogDescription>
          </DialogHeader>
          {bookingComplete ? (
            <div className="booking-success" role="status">
              <span className="success-mark"><Check aria-hidden="true" /></span>
              <h3>Thank you for reaching out.</h3>
              <p>Your request is ready. Please contact the salon directly to confirm your appointment.</p>
              <Button className="site-button" onClick={() => setBookingOpen(false)} type="button">
                Close <ArrowUpRight aria-hidden="true" />
              </Button>
            </div>
          ) : (
            <form
              className="booking-form"
              onSubmit={(event: FormEvent<HTMLFormElement>) => {
                event.preventDefault();
                setBookingComplete(true);
              }}
            >
              <label className="form-field">
                <span>Your name</span>
                <input autoComplete="name" name="name" placeholder="How should we greet you?" required />
              </label>
              <label className="form-field">
                <span>Email address</span>
                <input autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
              </label>
              <div className="form-row">
                <label className="form-field">
                  <span>I’m interested in</span>
                  <select
                    onChange={(event) => setSelectedService(event.currentTarget.value)}
                    value={selectedService}
                  >
                    {services.map((service) => <option key={service.number} value={service.name}>{service.name}</option>)}
                  </select>
                </label>
                <label className="form-field">
                  <span>A day that suits me</span>
                  <input min={new Date().toISOString().slice(0, 10)} name="date" type="date" />
                </label>
              </div>
              <Button className="site-button form-submit" type="submit">
                Prepare my request <ArrowUpRight aria-hidden="true" />
              </Button>
              <p className="form-note">We’ll help with the details when you connect with us.</p>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
