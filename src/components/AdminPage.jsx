import React, { useState } from 'react';
import {
  ArrowLeft,
  Lock,
  Plus,
  Trash2,
  Sparkles,
  UtensilsCrossed,
  Share2,
  CalendarCheck,
  RotateCcw,
  CheckCircle2,
  LogOut,
} from 'lucide-react';
import OneBiteLogo from './OneBiteLogo';
import { getFestiveStatusText } from '../utils/festiveTheme';
import { MENU_CATEGORIES } from '../data/store';

const CATEGORIES = MENU_CATEGORIES.filter((c) => c !== 'All' && c !== 'Popular');

export default function AdminPage({ store, onUpdateStore, onResetStore, onBackHome }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('menu');
  const [toast, setToast] = useState('');

  // New menu item form state
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Pizza',
    price: '',
    description: '',
    popular: true,
    veg: true,
    available: true,
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() === 'admin' && password === 'onebite2026') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Use admin / onebite2026');
    }
  };

  const handleAddMenuItem = (e) => {
    e.preventDefault();
    if (!newItem.name.trim() || !newItem.price) return;
    const item = {
      id: `m-${Date.now()}`,
      name: newItem.name.trim(),
      category: newItem.category,
      price: Number(newItem.price),
      description: newItem.description.trim() || 'Freshly prepared at ONEBITE Shivamogga.',
      popular: newItem.popular,
      veg: newItem.veg,
      available: newItem.available,
    };
    onUpdateStore({
      ...store,
      menu: [item, ...store.menu],
    });
    setNewItem({
      name: '',
      category: 'Pizza',
      price: '',
      description: '',
      popular: true,
      veg: true,
      available: true,
    });
    showToast(`Added "${item.name}" to the menu!`);
  };

  const toggleMenuField = (id, field) => {
    onUpdateStore({
      ...store,
      menu: store.menu.map((item) =>
        item.id === id ? { ...item, [field]: !item[field] } : item
      ),
    });
  };

  const deleteMenuItem = (id) => {
    onUpdateStore({
      ...store,
      menu: store.menu.filter((item) => item.id !== id),
    });
    showToast('Menu item removed.');
  };

  const updateShopField = (field, value) => {
    onUpdateStore({
      ...store,
      shop: { ...store.shop, [field]: value },
    });
  };

  const updateSocialField = (field, value) => {
    onUpdateStore({
      ...store,
      socials: { ...store.socials, [field]: value },
    });
  };

  const updateFestiveField = (field, value) => {
    onUpdateStore({
      ...store,
      festive: { ...store.festive, [field]: value },
    });
  };

  const updateInquiryStatus = (id, status) => {
    onUpdateStore({
      ...store,
      inquiries: store.inquiries.map((inq) =>
        inq.id === id ? { ...inq, status } : inq
      ),
    });
    showToast(`Booking marked as ${status}.`);
  };

  const deleteInquiry = (id) => {
    onUpdateStore({
      ...store,
      inquiries: store.inquiries.filter((inq) => inq.id !== id),
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <div className="admin-login-logo">
            <OneBiteLogo height={48} />
          </div>
          <h1>ONEBITE Admin Portal</h1>
          <p className="admin-login-sub">
            Manage menu items, Christmas &amp; New Year theme settings, social links, and table bookings.
          </p>
          <form onSubmit={handleLogin} className="admin-form">
            <label>
              Username
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            {loginError && <div className="admin-error">{loginError}</div>}
            <button type="submit" className="btn btn-primary btn-full">
              <Lock size={16} /> Sign In to Admin
            </button>
          </form>
          <div className="admin-demo-hint">
            <span>Demo credentials: <code>admin</code> / <code>onebite2026</code></span>
            <button
              type="button"
              className="btn-link"
              onClick={() => {
                setUsername('admin');
                setPassword('onebite2026');
              }}
            >
              Auto-fill
            </button>
          </div>
          <button type="button" className="btn btn-ghost btn-full" onClick={onBackHome}>
            <ArrowLeft size={16} /> Back to ONEBITE Website
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="container admin-header-inner">
          <div className="admin-brand">
            <OneBiteLogo height={36} />
            <span className="admin-badge">ADMIN PANEL</span>
          </div>
          <div className="admin-header-actions">
            <button type="button" className="btn btn-outline btn-sm" onClick={onBackHome}>
              <ArrowLeft size={15} /> View Live Site
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                onResetStore();
                showToast('Reset all settings to defaults.');
              }}
            >
              <RotateCcw size={15} /> Reset
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setIsAuthenticated(false)}
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="admin-toast">
          <CheckCircle2 size={16} /> {toast}
        </div>
      )}

      <div className="container admin-body">
        <nav className="admin-tabs">
          <button
            type="button"
            className={`admin-tab ${activeTab === 'menu' ? 'active' : ''}`}
            onClick={() => setActiveTab('menu')}
          >
            <UtensilsCrossed size={16} /> Menu ({store.menu.length})
          </button>
          <button
            type="button"
            className={`admin-tab ${activeTab === 'festive' ? 'active' : ''}`}
            onClick={() => setActiveTab('festive')}
          >
            <Sparkles size={16} /> Christmas &amp; New Year Theme
          </button>
          <button
            type="button"
            className={`admin-tab ${activeTab === 'socials' ? 'active' : ''}`}
            onClick={() => setActiveTab('socials')}
          >
            <Share2 size={16} /> Shop &amp; Socials
          </button>
          <button
            type="button"
            className={`admin-tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            <CalendarCheck size={16} /> Bookings ({store.inquiries.length})
          </button>
        </nav>

        {activeTab === 'menu' && (
          <div className="admin-panel-grid">
            <section className="admin-card">
              <h2>Add New Menu Item</h2>
              <form onSubmit={handleAddMenuItem} className="admin-form">
                <label>
                  Item Name
                  <input
                    type="text"
                    placeholder="e.g. Loaded Cheese Fries"
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                    required
                  />
                </label>
                <div className="admin-row-2">
                  <label>
                    Category
                    <select
                      value={newItem.category}
                      onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Price (₹)
                    <input
                      type="number"
                      min="1"
                      placeholder="199"
                      value={newItem.price}
                      onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                      required
                    />
                  </label>
                </div>
                <label>
                  Description
                  <textarea
                    rows={3}
                    placeholder="Describe ingredients and flavor..."
                    value={newItem.description}
                    onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                  />
                </label>
                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={newItem.popular}
                    onChange={(e) => setNewItem({ ...newItem, popular: e.target.checked })}
                  />
                  Mark as Popular / Bestseller
                </label>
                <button type="submit" className="btn btn-primary btn-full">
                  <Plus size={16} /> Add Dish to Menu
                </button>
              </form>
            </section>

            <section className="admin-card">
              <h2>Current Menu Items</h2>
              <div className="admin-list">
                {store.menu.map((item) => (
                  <div key={item.id} className="admin-list-item">
                    <div>
                      <div className="admin-item-title">
                        <strong>{item.name}</strong>
                        <span className="pill-cat">{item.category}</span>
                        <span className="pill-price">₹{item.price}</span>
                      </div>
                      <p className="admin-item-desc">{item.description}</p>
                    </div>
                    <div className="admin-item-controls">
                      <button
                        type="button"
                        className={`btn-toggle ${item.popular ? 'on' : ''}`}
                        onClick={() => toggleMenuField(item.id, 'popular')}
                      >
                        {item.popular ? '★ Popular' : 'Standard'}
                      </button>
                      <button
                        type="button"
                        className={`btn-toggle ${item.available ? 'on' : 'off'}`}
                        onClick={() => toggleMenuField(item.id, 'available')}
                      >
                        {item.available ? 'In Stock' : 'Sold Out'}
                      </button>
                      <button
                        type="button"
                        className="btn-icon-danger"
                        onClick={() => deleteMenuItem(item.id)}
                        title="Delete item"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'festive' && (
          <section className="admin-card admin-card-single">
            <h2>Christmas &amp; New Year Theme Automation</h2>
            <div className="festive-status-box">
              <strong>Current Status:</strong>{' '}
              <span>{getFestiveStatusText(store.festive.themeOverride)}</span>
            </div>
            <p className="admin-help">
              By default (<strong>Auto</strong>), the Christmas &amp; New Year theme is active throughout
              December and <strong>automatically turns off after December 31st</strong> (starting Jan 1st).
              You can also preview both modes below.
            </p>
            <div className="admin-form">
              <label>
                Theme Mode
                <select
                  value={store.festive.themeOverride}
                  onChange={(e) => {
                    updateFestiveField('themeOverride', e.target.value);
                    showToast('Theme mode updated!');
                  }}
                >
                  <option value="auto">Auto (Active Dec 1–31, Turns Off After Dec 31)</option>
                  <option value="festive">Force ON (Preview Christmas &amp; New Year Theme)</option>
                  <option value="standard">Force OFF (Preview Post-Dec 31 Standard Theme)</option>
                </select>
              </label>
              <label>
                Festive Banner Headline
                <input
                  type="text"
                  value={store.festive.bannerTitle}
                  onChange={(e) => updateFestiveField('bannerTitle', e.target.value)}
                />
              </label>
              <label>
                Festive Banner Subtitle
                <textarea
                  rows={2}
                  value={store.festive.bannerSubtitle}
                  onChange={(e) => updateFestiveField('bannerSubtitle', e.target.value)}
                />
              </label>
            </div>
          </section>
        )}

        {activeTab === 'socials' && (
          <section className="admin-card admin-card-single">
            <h2>Shop Details &amp; Social Media Links</h2>
            <div className="admin-form">
              <div className="admin-row-2">
                <label>
                  Phone Number (Display)
                  <input
                    type="text"
                    value={store.shop.phoneDisplay}
                    onChange={(e) => updateShopField('phoneDisplay', e.target.value)}
                  />
                </label>
                <label>
                  Opening Hours
                  <input
                    type="text"
                    value={store.shop.hours}
                    onChange={(e) => updateShopField('hours', e.target.value)}
                  />
                </label>
              </div>
              <label>
                Full Address
                <input
                  type="text"
                  value={store.shop.address}
                  onChange={(e) => updateShopField('address', e.target.value)}
                />
              </label>
              <div className="admin-row-2">
                <label>
                  Instagram Handle
                  <input
                    type="text"
                    value={store.socials.instagramHandle}
                    onChange={(e) => updateSocialField('instagramHandle', e.target.value)}
                  />
                </label>
                <label>
                  Instagram URL
                  <input
                    type="url"
                    value={store.socials.instagram}
                    onChange={(e) => updateSocialField('instagram', e.target.value)}
                  />
                </label>
              </div>
              <div className="admin-row-2">
                <label>
                  WhatsApp Link
                  <input
                    type="url"
                    value={store.socials.whatsapp}
                    onChange={(e) => updateSocialField('whatsapp', e.target.value)}
                  />
                </label>
                <label>
                  Google Maps Link
                  <input
                    type="url"
                    value={store.shop.mapsUrl}
                    onChange={(e) => updateShopField('mapsUrl', e.target.value)}
                  />
                </label>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'bookings' && (
          <section className="admin-card admin-card-single">
            <h2>Table &amp; Party Reservations</h2>
            {store.inquiries.length === 0 ? (
              <p className="admin-help">No reservations yet. Bookings submitted on the website appear here.</p>
            ) : (
              <div className="admin-list">
                {store.inquiries.map((inq) => (
                  <div key={inq.id} className="admin-list-item">
                    <div>
                      <div className="admin-item-title">
                        <strong>{inq.name}</strong>
                        <span className="pill-cat">{inq.occasion}</span>
                        <span className="pill-price">{inq.guests} Guests</span>
                      </div>
                      <p className="admin-item-desc">
                        Phone: <strong>{inq.phone}</strong> · Date: <strong>{inq.date}</strong>
                        {inq.notes ? ` · "${inq.notes}"` : ''}
                      </p>
                    </div>
                    <div className="admin-item-controls">
                      <select
                        value={inq.status}
                        onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                        className="status-select"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                      </select>
                      <button
                        type="button"
                        className="btn-icon-danger"
                        onClick={() => deleteInquiry(inq.id)}
                        title="Delete booking"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
