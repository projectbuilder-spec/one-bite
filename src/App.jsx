import React, { useState, useEffect } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Star,
  ExternalLink,
  Instagram,
  MessageCircle,
  Sparkles,
  Utensils,
  Car,
  PackageCheck,
  ShieldCheck,
  CheckCircle2,
  Flame,
  PartyPopper,
  Plus,
  Minus,
  ShoppingBag,
  Navigation,
} from 'lucide-react';
import OneBiteLogo from './components/OneBiteLogo';
import AdminPage from './components/AdminPage';
import { FestiveBanner, FestiveSnowOverlay } from './components/FestiveEffects';
import { loadStore, saveStore, resetStore, MENU_CATEGORIES, getDishImage } from './data/store';
import { isFestiveActive } from './utils/festiveTheme';

export default function App() {
  const [store, setStore] = useState(() => loadStore());
  const [isAdminRoute, setIsAdminRoute] = useState(() => window.location.hash === '#admin');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [orderMode, setOrderMode] = useState('Dine-in'); // 'Dine-in' | 'Takeaway'
  const [cart, setCart] = useState({}); // { [itemId]: quantity }
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    guests: '4',
    date: '2026-12-25',
    occasion: 'Family / Friends Hangout',
    notes: '',
  });
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setIsAdminRoute(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleUpdateStore = (nextStore) => {
    setStore(nextStore);
    saveStore(nextStore);
  };

  const handleResetStore = () => {
    const fresh = resetStore();
    setStore(fresh);
  };

  const openAdmin = () => {
    window.location.hash = 'admin';
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backHome = () => {
    window.location.hash = '';
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const festiveOn = isFestiveActive(store.festive.themeOverride);

  if (isAdminRoute) {
    return (
      <AdminPage
        store={store}
        onUpdateStore={handleUpdateStore}
        onResetStore={handleResetStore}
        onBackHome={backHome}
      />
    );
  }

  const filteredMenu = store.menu.filter((item) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Popular') return item.popular;
    return item.category === selectedCategory;
  });

  const updateCart = (id, delta) => {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => {
      const item = store.menu.find((m) => m.id === id);
      return item ? { ...item, qty } : null;
    })
    .filter(Boolean);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const buildWhatsAppOrderUrl = () => {
    if (cartItems.length === 0) {
      return `${store.socials.whatsapp}?text=${encodeURIComponent(
        `Hi ONEBITE Shivamogga! I'd like to place a ${orderMode} order.`
      )}`;
    }
    const lines = cartItems.map(
      (item) => `• ${item.name} x${item.qty} (${item.priceLabel || `₹${item.price}`})`
    );
    const message = [
      `Hi ONEBITE Shivamogga!`,
      `Order Type: *${orderMode}*`,
      ``,
      `*Items:*`,
      ...lines,
      ``,
      `Estimated Total: *₹${cartTotal}*`,
      `Please confirm my ${orderMode} order!`,
    ].join('\n');
    return `${store.socials.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingForm.name.trim() || !bookingForm.phone.trim()) return;
    const newInquiry = {
      id: `inq-${Date.now()}`,
      ...bookingForm,
      guests: Number(bookingForm.guests) || 2,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    handleUpdateStore({
      ...store,
      inquiries: [newInquiry, ...store.inquiries],
    });
    setBookingSubmitted(true);
    setBookingForm({
      name: '',
      phone: '',
      guests: '4',
      date: '2026-12-25',
      occasion: 'Family / Friends Hangout',
      notes: '',
    });
    setTimeout(() => setBookingSubmitted(false), 4500);
  };

  const { shop, socials, festive, reviews } = store;

  return (
    <div className={`app-shell ${festiveOn ? 'theme-festive' : 'theme-standard'}`}>
      {festiveOn && <FestiveSnowOverlay />}

      {festiveOn && (
        <FestiveBanner
          title={festive.bannerTitle}
          subtitle={festive.bannerSubtitle}
        />
      )}

      {/* Navigation */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="nav-brand" aria-label="ONEBITE Home">
            <OneBiteLogo height={44} />
          </a>

          <nav className="nav-links">
            <a href="#menu">Menu</a>
            <a href="#our-space">Our Space</a>
            <a href="#reviews">Reviews</a>
            <a href="#socials">Socials</a>
            <a href="#visit">Location &amp; Book</a>
          </nav>

          <div className="nav-actions">
            <a href={`tel:${shop.phoneHref}`} className="btn btn-outline btn-sm">
              <Phone size={15} /> {shop.phoneDisplay}
            </a>
            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
            >
              <MessageCircle size={15} /> WhatsApp Order
            </a>
            <button type="button" className="btn btn-ghost btn-sm" onClick={openAdmin}>
              <ShieldCheck size={15} /> Admin
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="hero-badges">
                <span className="badge-rating">
                  <Star size={15} fill="#FFD400" stroke="#FFD400" />
                  <strong>{shop.rating}</strong> ({shop.reviewCount} reviews)
                </span>
                <span className="badge-price">{shop.priceRange}</span>
                {festiveOn && (
                  <span className="badge-festive">
                    <Sparkles size={14} /> Winter · Christmas &amp; New Year
                  </span>
                )}
              </div>

              <h1 className="hero-title">
                Fresh Pizzas, Juicy Burgers, Pasta &amp; Momos in{' '}
                <span className="text-yellow">Shivamogga</span>
              </h1>

              <p className="hero-subtitle">
                {shop.tagline}. Cozy family ambiance, birthday celebration favorite, and open daily
                until <strong>11:30 PM</strong> at Jayanagar, Shivamogga.
              </p>

              <div className="hero-services">
                <span><Utensils size={15} /> Dine-in</span>
                <span><ShoppingBag size={15} /> Takeaway</span>
                <span><Car size={15} /> Drive-through</span>
                <span><PackageCheck size={15} /> No-contact delivery</span>
              </div>

              <div className="hero-cta-row">
                <a href="#menu" className="btn btn-primary btn-lg">
                  Explore Menu &amp; Order
                </a>
                <a
                  href={shop.orderOnlineUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-lg"
                >
                  Google Order <ExternalLink size={16} />
                </a>
                <a href={`tel:${shop.phoneHref}`} className="btn btn-ghost btn-lg">
                  <Phone size={17} /> {shop.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-logo-card">
                {festiveOn && (
                  <div className="festive-corner-tag">
                    ❄️ Winter · Christmas &amp; New Year (Till Dec 31)
                  </div>
                )}
                <div className="hero-shop-photo-wrap">
                  <img
                    src="/images/space/shop-front.jpg"
                    alt="ONEBITE Shivamogga Shop Front"
                    className="hero-shop-photo"
                  />
                </div>
                <div className="hero-info-strip">
                  <div>
                    <Clock size={16} className="text-yellow" />
                    <span>{shop.hours}</span>
                  </div>
                  <div>
                    <MapPin size={16} className="text-yellow" />
                    <span>Jayanagar, Shivamogga · {shop.plusCode}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Section with Dine-in / Takeaway + WhatsApp Cart */}
        <section id="menu" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow">FULL ONEBITE MENU</span>
                <h2>Order for Dine-in or Takeaway via WhatsApp</h2>
                <p className="section-sub">
                  Add items below, choose <strong>Dine-in</strong> or <strong>Takeaway</strong>, and
                  send your order straight to our WhatsApp ({shop.phoneDisplay}).
                </p>
              </div>

              <div className="order-mode-switch" role="group" aria-label="Order Mode">
                <button
                  type="button"
                  className={`mode-btn ${orderMode === 'Dine-in' ? 'active' : ''}`}
                  onClick={() => setOrderMode('Dine-in')}
                >
                  <Utensils size={15} /> Dine-in
                </button>
                <button
                  type="button"
                  className={`mode-btn ${orderMode === 'Takeaway' ? 'active' : ''}`}
                  onClick={() => setOrderMode('Takeaway')}
                >
                  <ShoppingBag size={15} /> Takeaway
                </button>
              </div>
            </div>

            <div className="category-pills">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="menu-grid">
              {filteredMenu.map((item) => {
                const qty = cart[item.id] || 0;
                return (
                  <article
                    key={item.id}
                    className={`menu-card ${!item.available ? 'sold-out' : ''}`}
                  >
                    <div className="menu-card-img-wrap">
                      <img
                        src={getDishImage(item)}
                        alt={item.name}
                        loading="lazy"
                        className="menu-card-img"
                      />
                    </div>
                    <div className="menu-card-top">
                      <div className="menu-badges">
                        <span
                          className={item.veg ? 'veg-dot' : 'nonveg-dot'}
                          title={item.veg ? 'Veg' : 'Non-Veg / Egg'}
                        >
                          <span />
                        </span>
                        <span className="menu-cat">{item.category}</span>
                        {item.popular && (
                          <span className="popular-tag">
                            <Flame size={12} /> Popular
                          </span>
                        )}
                      </div>
                      <span className="menu-price">{item.priceLabel || `₹${item.price}`}</span>
                    </div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <div className="menu-card-footer">
                      {item.available ? (
                        <div className="menu-action-row">
                          {qty === 0 ? (
                            <button
                              type="button"
                              className="btn-add-cart"
                              onClick={() => updateCart(item.id, 1)}
                            >
                              <Plus size={14} /> Add to {orderMode}
                            </button>
                          ) : (
                            <div className="qty-stepper">
                              <button
                                type="button"
                                onClick={() => updateCart(item.id, -1)}
                                aria-label="Decrease quantity"
                              >
                                <Minus size={14} />
                              </button>
                              <span>{qty}</span>
                              <button
                                type="button"
                                onClick={() => updateCart(item.id, 1)}
                                aria-label="Increase quantity"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                          )}
                          <a
                            href={`${socials.whatsapp}?text=${encodeURIComponent(
                              `Hi ONEBITE Shivamogga! (${orderMode}) I would like to order: ${item.name} (${item.priceLabel || `₹${item.price}`})`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="order-item-link"
                          >
                            <MessageCircle size={14} /> Quick Order
                          </a>
                        </div>
                      ) : (
                        <span className="sold-out-label">Currently Sold Out</span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Sticky WhatsApp Order Bar when items are in cart */}
        {cartCount > 0 && (
          <div className="whatsapp-cart-bar">
            <div className="container whatsapp-cart-inner">
              <div>
                <strong>
                  {cartCount} item{cartCount > 1 ? 's' : ''} ({orderMode})
                </strong>
                <span> · Est. ₹{cartTotal}</span>
              </div>
              <div className="whatsapp-cart-actions">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setCart({})}
                >
                  Clear
                </button>
                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={16} /> Send {orderMode} Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Our Space Section */}
        <section id="our-space" className="section section-alt">
          <div className="container">
            <div className="section-header-center">
              <span className="eyebrow">AMBIENCE &amp; VIBES</span>
              <h2>Our Space</h2>
              <p className="section-sub">
                Cozy, lively, and family-friendly cafe vibes in Jayanagar, Shivamogga — perfect for
                birthdays, neon-wing selfies, and hanging out with friends.
              </p>
            </div>

            <div className="space-gallery">
              {[
                { src: '/images/space/space-1.jpg', alt: 'ONEBITE Wall Art & Neon Sign' },
                { src: '/images/space/space-2.jpg', alt: 'ONEBITE Illuminated Signboard' },
                { src: '/images/space/space-3.jpg', alt: 'I Love One Bite Shivamogga Neon Wings' },
                { src: '/images/space/space-4.jpg', alt: 'ONEBITE Evening Storefront' },
                { src: '/images/space/space-5.jpg', alt: 'Order Here Counter at ONEBITE' },
                { src: '/images/space/space-6.jpg', alt: 'Signature Yellow Scooter & Dining Area' },
                { src: '/images/space/space-7.jpg', alt: 'Full Cafe Interior & Seating' },
              ].map((photo, idx) => (
                <div key={idx} className="space-photo-card">
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow">4.7 ★ ON GOOGLE (4,485+ REVIEWS)</span>
                <h2>Loved by Shivamogga Families &amp; Friends</h2>
                <p className="section-sub">
                  Highlighted for great value (₹200–400), friendly staff, and a lively atmosphere
                  for birthdays &amp; hangouts.
                </p>
              </div>
              <div className="rating-summary-box">
                <div className="rating-big">{shop.rating}</div>
                <div>
                  <div className="stars-row">★★★★★</div>
                  <div className="rating-count">{shop.reviewCount} Google Reviews</div>
                </div>
              </div>
            </div>

            <div className="reviews-grid">
              {reviews.map((rev) => (
                <article key={rev.id} className="review-card">
                  <div className="review-stars">{'★'.repeat(rev.rating)}</div>
                  <p className="review-text">“{rev.text}”</p>
                  <div className="review-author">
                    <strong>{rev.author}</strong>
                    <span>
                      {rev.badge} · {rev.time}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Social Media Hub */}
        <section id="socials" className="section">
          <div className="container">
            <div className="section-header-center">
              <span className="eyebrow">CONNECT WITH ONEBITE</span>
              <h2>Follow Us on All Social Media Platforms</h2>
              <p className="section-sub">
                Tag us in your pizza &amp; birthday reels, DM for party bookings, or order directly
                on WhatsApp!
              </p>
            </div>

            <div className="socials-grid">
              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="social-card social-instagram"
              >
                <Instagram size={28} />
                <div>
                  <strong>Instagram</strong>
                  <span>{socials.instagramHandle}</span>
                </div>
              </a>

              <a
                href={socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="social-card social-whatsapp"
              >
                <MessageCircle size={28} />
                <div>
                  <strong>WhatsApp Order &amp; Chat</strong>
                  <span>{shop.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={shop.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="social-card social-maps"
              >
                <MapPin size={28} />
                <div>
                  <strong>Google Maps Pin</strong>
                  <span>4.7★ · Get Directions</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Visit Us, Pin Location Drop & Book Table */}
        <section id="visit" className="section section-alt">
          <div className="container visit-grid">
            <div className="visit-info">
              <span className="eyebrow">PIN LOCATION &amp; CONTACT</span>
              <h2>Find ONEBITE in Jayanagar, Shivamogga</h2>

              <div className="map-pin-card">
                <div className="map-pin-header">
                  <span><MapPin size={16} className="text-yellow" /> Live Pin Location · {shop.plusCode}</span>
                  <a
                    href={shop.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <Navigation size={14} /> Drop Pin / Directions
                  </a>
                </div>
                <iframe
                  title="ONEBITE Shivamogga Pin Location"
                  src={shop.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="map-embed"
                />
              </div>

              <div className="info-cards">
                <div className="info-row">
                  <MapPin size={20} className="text-yellow" />
                  <div>
                    <strong>Address</strong>
                    <p>{shop.address}</p>
                    <small>{shop.landmark} · Plus Code: {shop.plusCode}</small>
                  </div>
                </div>

                <div className="info-row">
                  <Phone size={20} className="text-yellow" />
                  <div>
                    <strong>Phone &amp; WhatsApp</strong>
                    <p>
                      <a href={`tel:${shop.phoneHref}`} className="phone-link">
                        {shop.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="info-row">
                  <Clock size={20} className="text-yellow" />
                  <div>
                    <strong>Opening Hours</strong>
                    <p>{shop.hours}</p>
                    <small>Dine-in · Takeaway · Drive-through · No-contact delivery</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="booking-card">
              <h3>
                <PartyPopper size={20} className="text-yellow" /> Book a Table or Birthday Party
              </h3>
              <p>
                Planning a family dinner, dine-in hangout, or birthday celebration? Reserve your
                table and we’ll keep everything ready!
              </p>

              {bookingSubmitted && (
                <div className="booking-success">
                  <CheckCircle2 size={18} /> Reservation sent! We’ll confirm shortly on your phone.
                </div>
              )}

              <form onSubmit={handleBookingSubmit} className="booking-form">
                <div className="form-row-2">
                  <label>
                    Your Name
                    <input
                      type="text"
                      placeholder="e.g. Aditya"
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                      required
                    />
                  </label>
                  <label>
                    Phone Number
                    <input
                      type="tel"
                      placeholder="e.g. 90363 09537"
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                      required
                    />
                  </label>
                </div>

                <div className="form-row-2">
                  <label>
                    Guests
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={bookingForm.guests}
                      onChange={(e) => setBookingForm({ ...bookingForm, guests: e.target.value })}
                    />
                  </label>
                  <label>
                    Date
                    <input
                      type="date"
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                    />
                  </label>
                </div>

                <label>
                  Occasion
                  <select
                    value={bookingForm.occasion}
                    onChange={(e) => setBookingForm({ ...bookingForm, occasion: e.target.value })}
                  >
                    <option>Family / Friends Hangout</option>
                    <option>Birthday Celebration</option>
                    <option>Winter / Christmas / New Year Party</option>
                    <option>Quick Dine-In</option>
                  </select>
                </label>

                <label>
                  Special Notes (Optional)
                  <textarea
                    rows={2}
                    placeholder="e.g. Window seating, extra cheese pizza..."
                    value={bookingForm.notes}
                    onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                  />
                </label>

                <button type="submit" className="btn btn-primary btn-full">
                  Reserve Table at ONEBITE
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <OneBiteLogo height={40} />
            <p>
              {shop.address}
              <br />
              Phone: <a href={`tel:${shop.phoneHref}`}>{shop.phoneDisplay}</a> · {shop.hours}
            </p>
          </div>
          <div className="footer-links">
            <a href="#menu">Menu</a>
            <a href="#reviews">Reviews</a>
            <a href="#socials">Socials</a>
            <a href="#visit">Location</a>
            <button type="button" className="footer-admin-btn" onClick={openAdmin}>
              Admin Login
            </button>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} ONEBITE Shivamogga. All rights reserved.</span>
          {festiveOn && (
            <span className="footer-festive-note">
              ❄️ Winter, Christmas &amp; New Year Theme active through Dec 31
            </span>
          )}
        </div>
      </footer>
    </div>
  );
}
