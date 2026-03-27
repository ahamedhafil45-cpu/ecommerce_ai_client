import { useState, useEffect, useRef } from "react";
import "./Landing.css";

const CATEGORIES = [
  { id: 1, name: "Fruits",        tag: "Farm Fresh",       sub: "48 items", emoji: "🍎", tall: true  },
  { id: 2, name: "Vegetables",    tag: "Organic Picks",    sub: "62 items", emoji: "🥦", tall: false },
  { id: 3, name: "Dairy",         tag: "Cold & Fresh",     sub: "34 items", emoji: "🥛", tall: false },
  { id: 4, name: "Beverages",     tag: "Stay Refreshed",   sub: "40 items", emoji: "🧃", tall: false },
  { id: 5, name: "Snacks",        tag: "Always Crispy",    sub: "55 items", emoji: "🍟", tall: false },
  { id: 6, name: "Bakery",        tag: "Baked Today",      sub: "28 items", emoji: "🍞", tall: false },
  { id: 7, name: "Meat & Fish",   tag: "Premium Cuts",     sub: "22 items", emoji: "🥩", tall: false },
  { id: 8, name: "Organic",       tag: "100% Natural",     sub: "36 items", emoji: "🌿", tall: false },
];

const ALL_PRODUCTS = [
  { id: 1, name: "Organic Apples",    cat: "Fruits",     price: "₹149", old: "₹189", emoji: "🍎", badge: "fresh", rating: 5, tab: "new"     },
  { id: 2, name: "Whole Milk 500ml",  cat: "Dairy",      price: "₹68",  old: null,   emoji: "🥛", badge: null,    rating: 4, tab: "popular"  },
  { id: 3, name: "Basmati Rice 5kg",  cat: "Grains",     price: "₹320", old: "₹380", emoji: "🍚", badge: "sale",  rating: 5, tab: "sale"     },
  { id: 4, name: "Multigrain Bread",  cat: "Bakery",     price: "₹45",  old: null,   emoji: "🍞", badge: null,    rating: 4, tab: "popular"  },
  { id: 5, name: "Strawberries 250g", cat: "Fruits",     price: "₹199", old: "₹240", emoji: "🍓", badge: "fresh", rating: 5, tab: "new"      },
  { id: 6, name: "Amul Butter 100g",  cat: "Dairy",      price: "₹55",  old: null,   emoji: "🧈", badge: null,    rating: 4, tab: "popular"  },
  { id: 7, name: "Organic Honey",     cat: "Wellness",   price: "₹320", old: "₹380", emoji: "🍯", badge: "sale",  rating: 5, tab: "sale"     },
  { id: 8, name: "Green Tea 100 bags",cat: "Beverages",  price: "₹145", old: null,   emoji: "🍵", badge: "hot",   rating: 4, tab: "new"      },
];

const TABS = ["all", "new", "popular", "sale"];

const TESTIMONIALS = [
  { text: "SmartBazar has completely changed how I shop for groceries. Everything arrives fresh and the selection is outstanding.", name: "Priya Sharma", role: "Food Blogger, Mumbai", avatar: "👩", rating: 5 },
  { text: "The quality of their organic produce is unmatched. I trust SmartBazar for every single weekly shop.", name: "Arjun Mehta", role: "Nutritionist, Bengaluru", avatar: "👨", rating: 5 },
  { text: "Same-day delivery, zero compromises on freshness. SmartBazar sets the gold standard for online grocery.", name: "Kavya Nair", role: "Home Chef, Chennai", avatar: "👩‍🍳", rating: 5 },
];

const FLOATERS = [
  { emoji: "🍎", name: "Organic Apples", price: "₹149" },
  { emoji: "🥛", name: "Farm Fresh Milk", price: "₹68"  },
  { emoji: "🍯", name: "Raw Honey",       price: "₹320" },
];

const MARQUEE_ITEMS = [
  "Free Delivery Above ₹499",
  "100% Fresh Guarantee",
  "Easy 30-Day Returns",
  "Exclusive Member Offers",
  "New Arrivals Every Week",
  "Secure Payments",
];

function useCountdown(h = 5, m = 42, s = 17) {
  const end = useRef(Date.now() + (h * 3600 + m * 60 + s) * 1000);
  const [time, setTime] = useState({ h, m, s });
  useEffect(() => {
    const id = setInterval(() => {
      const diff = Math.max(0, Math.floor((end.current - Date.now()) / 1000));
      setTime({ h: Math.floor(diff / 3600), m: Math.floor((diff % 3600) / 60), s: diff % 60 });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Stars({ rating }) {
  return (
    <div className="prod-stars">
      {[1, 2, 3, 4, 5].map(s => (
        <span key={s} className={`star ${s <= rating ? "star-fill" : "star-empty"}`}>★</span>
      ))}
    </div>
  );
}

function ProductCard({ product, onAddToCart, wished, onWish }) {
  const [adding, setAdding] = useState(false);
  const handleAdd = async () => {
    setAdding(true);
    await new Promise(r => setTimeout(r, 600));
    onAddToCart(product);
    setAdding(false);
  };
  return (
    <div className="prod-card">
      <div className="prod-img">
        {product.emoji}
        {product.badge && <div className={`prod-badge badge-${product.badge}`}>{product.badge}</div>}
        <button className={`prod-wish${wished ? " wished" : ""}`} onClick={() => onWish(product.id)}>
          {wished ? "♥" : "♡"}
        </button>
      </div>
      <div className="prod-info">
        <div className="prod-cat">{product.cat}</div>
        <div className="prod-name">{product.name}</div>
        <Stars rating={product.rating} />
        <div className="prod-pricing">
          <span className="prod-price">{product.price}</span>
          {product.old && <span className="prod-old">{product.old}</span>}
        </div>
        <button className={`prod-atc${adding ? " adding" : ""}`} onClick={handleAdd}>
          {adding ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default function LandingPage({ user }) {
  const [cartOpen, setCartOpen]   = useState(false);
  const [cart, setCart]           = useState([]);
  const [scrolled, setScrolled]   = useState(false);
  const [wished, setWished]       = useState(new Set());
  const [activeTab, setActiveTab] = useState("all");
  const [nlEmail, setNlEmail]     = useState("");
  const [nlDone, setNlDone]       = useState(false);
  const { h, m, s } = useCountdown(5, 42, 17);

  const r1 = useReveal(), r2 = useReveal(), r3 = useReveal();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const addToCart     = (product) => setCart(c => c.find(i => i.id === product.id) ? c : [...c, product]);
  const removeFromCart = (id)    => setCart(c => c.filter(i => i.id !== id));
  const toggleWish    = (id)     => setWished(w => { const n = new Set(w); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const filteredProducts = activeTab === "all" ? ALL_PRODUCTS : ALL_PRODUCTS.filter(p => p.tab === activeTab);
  const pad = n => String(n).padStart(2, "0");
  const cartTotal = cart.reduce((sum, item) => sum + parseInt(item.price.replace(/[₹,]/g, ""), 10), 0);
  const handleNl = (e) => { e.preventDefault(); if (nlEmail) setNlDone(true); };

  return (
    <div className="landing">

      {/* ── NAV ── */}
      <nav className={`nav${scrolled ? " stuck" : ""}`}>
        <div className="nav-logo">
          <div className="nav-logo-mark">S</div>
          <span className="nav-logo-text">SmartBazar</span>
        </div>
        <ul className="nav-links">
          {["Shop", "Fresh Arrivals", "Offers", "Organic", "About"].map(l => (
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="nav-icon" aria-label="Search">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <button className="nav-icon" aria-label="Wishlist">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button className="nav-icon" aria-label="Cart" onClick={() => setCartOpen(true)} style={{ position: "relative" }}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cart.length > 0 && <div className="cart-count">{cart.length}</div>}
          </button>
          {user && <button className="nav-cta">{user.name?.split(" ")[0] || "Account"}</button>}
        </div>
      </nav>

      {/* ── MARQUEE ── */}
      <div className="marquee-bar">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div className="marquee-item" key={i}>
              {item}
              <div className="marquee-dot" />
            </div>
          ))}
        </div>
      </div>

      {/* ── HERO ── */}
      <div className="hero">
        <div className="hero-bg" />
        <div className="hero-floaters">
          {FLOATERS.map((f, i) => (
            <div className="floater-card" key={i}>
              <div className="floater-emoji">{f.emoji}</div>
              <div className="floater-info">
                <div className="floater-name">{f.name}</div>
                <div className="floater-price">{f.price}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="hero-eyebrow">Fresh Arrivals 2025</div>
        <h1 className="hero-title">
          Fresh groceries,<br /><span>delivered fast.</span>
        </h1>
        <p className="hero-sub">
          The finest farm-fresh produce, daily essentials, and gourmet ingredients —
          curated and delivered to your door within hours.
        </p>
        <div className="hero-actions">
          <button className="btn-primary">Shop the Collection</button>
          <button className="btn-ghost">Learn More</button>
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <div style={{ padding: "72px 0 0" }}>
        <div className="section" style={{ padding: "0 48px 28px" }}>
          <div className="sec-header reveal" ref={r1}>
            <div>
              <div className="sec-eyebrow">Browse by Category</div>
              <h2 className="sec-title">Shop by <em>Interest</em></h2>
            </div>
            <button className="view-all-btn">View All ›</button>
          </div>
        </div>
        <div className="cat-scroll">
          {CATEGORIES.map(cat => (
            <div className={`cat-card${cat.tall ? " tall" : ""}`} key={cat.id}>
              <span className="cat-emoji">{cat.emoji}</span>
              <div className="cat-name">{cat.name}</div>
              <div className="cat-tag">{cat.tag}</div>
              <div className="cat-sub">{cat.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PRODUCTS ── */}
      <div className="section-gray" style={{ marginTop: 72 }}>
        <div className="section">
          <div className="sec-header reveal" ref={r2}>
            <div>
              <div className="sec-eyebrow">Hand-Picked For You</div>
              <h2 className="sec-title"><em>Featured</em> Products</h2>
            </div>
            <button className="view-all-btn">View All ›</button>
          </div>
          <div className="product-tabs">
            {TABS.map(tab => (
              <button key={tab} className={`tab-btn${activeTab === tab ? " active" : ""}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div className="product-grid">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart} wished={wished.has(p.id)} onWish={toggleWish} />
            ))}
          </div>
        </div>
      </div>

      {/* ── FLASH BANNER ── */}
      <div className="flash-banner">
        <div>
          <div className="flash-tag">
            <div className="flash-dot" />
            <span className="flash-tag-text">Flash Sale — Limited Time</span>
          </div>
          <h2 className="flash-title">Up to <em>40% Off</em><br />Fresh Produce</h2>
          <p className="flash-sub">
            Premium groceries at unbeatable prices — available for a limited time only.
            Don't miss out on the freshest deals of the season.
          </p>
          <button className="btn-gold">Shop the Sale</button>
        </div>
        <div className="countdown">
          <div className="cd-block"><span className="cd-num">{pad(h)}</span><div className="cd-lbl">Hours</div></div>
          <div className="cd-colon">:</div>
          <div className="cd-block"><span className="cd-num">{pad(m)}</span><div className="cd-lbl">Mins</div></div>
          <div className="cd-colon">:</div>
          <div className="cd-block"><span className="cd-num">{pad(s)}</span><div className="cd-lbl">Secs</div></div>
        </div>
      </div>

      {/* ── TESTIMONIALS ── */}
      <div className="section">
        <div className="sec-header reveal" ref={r3}>
          <div>
            <div className="sec-eyebrow">Customer Stories</div>
            <h2 className="sec-title">What our <em>Shoppers</em> say</h2>
          </div>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <div className="testi-card" key={i}>
              <div className="testi-quote-mark">"</div>
              <p className="testi-text">{t.text}</p>
              <div className="testi-stars">
                {[1,2,3,4,5].map(s => <span key={s} className={`star ${s <= t.rating ? "star-fill" : "star-empty"}`}>★</span>)}
              </div>
              <div className="testi-author">
                <div className="testi-avatar">{t.avatar}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── NEWSLETTER ── */}
      <div className="newsletter">
        <div className="nl-eyebrow">Stay Fresh</div>
        <h2 className="nl-title">Never miss a deal.</h2>
        <p className="nl-sub">
          Subscribe for exclusive drops, member-only discounts, and early access to new arrivals.
        </p>
        {!nlDone ? (
          <form className="nl-form" onSubmit={handleNl}>
            <input className="nl-input" type="email" placeholder="Your email address" value={nlEmail} onChange={e => setNlEmail(e.target.value)} required />
            <button className="nl-btn" type="submit">Subscribe</button>
          </form>
        ) : (
          <div className="nl-success-msg">✓ You're in. Watch your inbox for fresh deals.</div>
        )}
      </div>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <div className="footer-brand-row">
              <div className="footer-logo-mark">S</div>
              <div className="footer-brand-name">SmartBazar</div>
            </div>
            <p className="footer-brand-desc">
              A curated destination for fresh groceries and daily essentials —
              where quality and convenience are never optional.
            </p>
          </div>
          {[
            { title: "Shop",    links: ["Fresh Arrivals", "Best Sellers", "Offers", "Organic", "Gift Cards"] },
            { title: "Company", links: ["About Us", "Careers", "Press", "Sustainability", "Blog"]            },
            { title: "Support", links: ["FAQ", "Delivery Info", "Returns", "Track Order", "Contact Us"]      },
          ].map(col => (
            <div className="footer-col" key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              <ul>{col.links.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">Copyright © {new Date().getFullYear()} SmartBazar. All rights reserved.</p>
          <div className="socials">
            {["𝕏", "in", "f", "◉"].map((icon, i) => (
              <a className="social-icon" key={i} href="#">{icon}</a>
            ))}
          </div>
        </div>
      </footer>

      {/* ── CART DRAWER ── */}
      <div className={`cart-mask${cartOpen ? " open" : ""}`} onClick={() => setCartOpen(false)} />
      <div className={`cart-drawer${cartOpen ? " open" : ""}`}>
        <div className="cart-head">
          <div className="cart-head-title">Bag ({cart.length})</div>
          <button className="cart-close" onClick={() => setCartOpen(false)}>✕</button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div style={{ fontSize: 36, marginBottom: 10 }}>🛍️</div>
              Your bag is empty.<br />Start exploring fresh picks.
            </div>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="ci-img">{item.emoji}</div>
                <div>
                  <div className="ci-name">{item.name}</div>
                  <div className="ci-price">{item.price}</div>
                  <button className="ci-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-foot">
            <div className="cart-total-row">
              <span className="cart-total-lbl">Total</span>
              <span className="cart-total-val">₹{cartTotal.toLocaleString("en-IN")}</span>
            </div>
            <button className="checkout-btn">Check Out →</button>
          </div>
        )}
      </div>
    </div>
  );
}
