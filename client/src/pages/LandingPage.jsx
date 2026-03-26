import React, { useEffect, useRef, useState } from "react";

const products = [
  { id: 1, name: "Obsidian Tote", price: "$348", tag: "NEW", emoji: "🖤", color: "#1a1a1a" },
  { id: 2, name: "Ivory Cashmere", price: "$520", tag: "BESTSELLER", emoji: "🤍", color: "#2a2520" },
  { id: 3, name: "Amber Glass Set", price: "$195", tag: "LIMITED", emoji: "🟤", color: "#1e1810" },
  { id: 4, name: "Slate Sneakers", price: "$289", tag: "NEW", emoji: "⚫", color: "#161618" },
  { id: 5, name: "Gold Cufflinks", price: "$165", tag: "SALE", emoji: "✨", color: "#1e1a10" },
  { id: 6, name: "Velvet Clutch", price: "$410", tag: "LIMITED", emoji: "🟣", color: "#18121e" },
];

const categories = ["ALL", "BAGS", "APPAREL", "ACCESSORIES", "FOOTWEAR"];

export default function LandingPage({ navigate }) {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [cartCount, setCartCount] = useState(0);
  const [addedId, setAddedId] = useState(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e) => {
      const { clientX: x, clientY: y } = e;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      hero.style.setProperty("--mx", `${(x - cx) / cx}`);
      hero.style.setProperty("--my", `${(y - cy) / cy}`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const addToCart = (id) => {
    setCartCount((c) => c + 1);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <div className="noise-bg" style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">LUXE.</div>
        <div className="nav-links">
          {categories.slice(1).map((c) => (
            <button key={c} className="nav-link" onClick={() => setActiveCategory(c)}>{c}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <button className="nav-link" onClick={() => navigate("login")}>Sign In</button>
          <button className="nav-cta" onClick={() => navigate("signup")}>Join LUXE</button>
          <CartIcon count={cartCount} />
        </div>
      </nav>

      {/* HERO */}
      <section ref={heroRef} className="hero-section" style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        textAlign: "center",
        padding: "120px 24px 80px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Animated orbs */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />

        <div style={{ position: "relative", zIndex: 2 }}>
          <div className="hero-badge">✦ SUMMER COLLECTION 2026</div>
          <h1 className="hero-title">
            Dress the Part.<br />
            <em style={{ color: "var(--accent)", fontStyle: "italic" }}>Own the Moment.</em>
          </h1>
          <p className="hero-sub">
            Curated luxury for those who refuse to blend in.<br />
            From runway to your door.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => document.getElementById("shop").scrollIntoView({ behavior: "smooth" })}>
              Shop Collection <span>→</span>
            </button>
            <button className="btn-ghost" onClick={() => navigate("login")}>
              Member Preview
            </button>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            {[["12K+", "Happy Clients"], ["340+", "Luxury Brands"], ["Free", "Express Delivery"]].map(([n, l]) => (
              <div key={l} className="hero-stat">
                <span className="stat-num">{n}</span>
                <span className="stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {Array(3).fill(["LUXURY", "✦", "CURATED", "✦", "EXCLUSIVE", "✦", "TIMELESS", "✦", "REFINED", "✦"]).flat().map((w, i) => (
            <span key={i} className={w === "✦" ? "marquee-dot" : "marquee-word"}>{w}</span>
          ))}
        </div>
      </div>

      {/* SHOP */}
      <section id="shop" style={{ padding: "80px 48px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 40 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", fontWeight: 700 }}>
            Featured <em style={{ color: "var(--accent)" }}>Pieces</em>
          </h2>
          <div style={{ display: "flex", gap: 8 }}>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                style={{
                  background: activeCategory === c ? "var(--accent)" : "var(--surface)",
                  color: activeCategory === c ? "#1a1208" : "var(--muted)",
                  border: "1px solid var(--border)",
                  padding: "8px 20px",
                  borderRadius: 50,
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  fontWeight: 500,
                }}
              >{c}</button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {products.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              delay={i * 0.08}
              added={addedId === p.id}
              onAdd={() => addToCart(p.id)}
            />
          ))}
        </div>
      </section>

      {/* BANNER */}
      <section style={{
        margin: "0 48px 80px",
        borderRadius: 20,
        background: "linear-gradient(135deg, #1a1208 0%, #2a1e08 50%, #1a1208 100%)",
        border: "1px solid rgba(200,169,110,0.2)",
        padding: "64px 80px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 40,
        flexWrap: "wrap",
      }}>
        <div>
          <p style={{ color: "var(--accent)", fontSize: "0.8rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>✦ MEMBERS ONLY</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
            Unlock Early Access<br />& Exclusive Drops.
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "0.95rem", maxWidth: 380, lineHeight: 1.7 }}>
            Join thousands of style-first members who get first access to new arrivals, seasonal sales, and private showroom events.
          </p>
        </div>
        <button className="btn-primary" style={{ flexShrink: 0 }} onClick={() => navigate("signup")}>
          Create Free Account →
        </button>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid var(--border)", padding: "32px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "var(--muted)", fontSize: "0.82rem" }}>
        <div className="nav-logo" style={{ fontSize: "1.1rem" }}>LUXE.</div>
        <div>© 2026 Luxe Commerce. All rights reserved.</div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy", "Terms", "Contact"].map((l) => (
            <span key={l} style={{ cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "var(--accent)"}
              onMouseLeave={e => e.target.style.color = "var(--muted)"}
            >{l}</span>
          ))}
        </div>
      </footer>

      <style>{`
        .hero-badge {
          display: inline-block;
          background: rgba(200,169,110,0.1);
          border: 1px solid rgba(200,169,110,0.25);
          color: var(--accent);
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          padding: 8px 20px;
          border-radius: 50px;
          margin-bottom: 28px;
          text-transform: uppercase;
          animation: fadeUp 0.7s 0.1s both;
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(3rem, 7vw, 6rem);
          font-weight: 900;
          line-height: 1.05;
          margin-bottom: 24px;
          animation: fadeUp 0.7s 0.2s both;
        }
        .hero-sub {
          color: var(--muted);
          font-size: 1.05rem;
          line-height: 1.8;
          margin-bottom: 40px;
          animation: fadeUp 0.7s 0.3s both;
          max-width: 480px;
          margin-left: auto;
          margin-right: auto;
        }
        .hero-stats {
          display: flex;
          gap: 56px;
          justify-content: center;
          margin-top: 60px;
          animation: fadeUp 0.7s 0.5s both;
          flex-wrap: wrap;
        }
        .hero-stat { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .stat-num { font-family: var(--font-display); font-size: 2rem; font-weight: 700; color: var(--accent); }
        .stat-label { font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          transition: transform 0.1s linear;
        }
        .orb-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(200,169,110,0.12) 0%, transparent 70%);
          top: -100px; left: -80px;
          animation: float1 8s ease-in-out infinite;
        }
        .orb-2 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(180,120,80,0.08) 0%, transparent 70%);
          bottom: 0; right: -100px;
          animation: float2 10s ease-in-out infinite;
        }
        .orb-3 {
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%);
          top: 40%; left: 50%;
          transform: translate(-50%, -50%);
          animation: float3 12s ease-in-out infinite;
        }
        @keyframes float1 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(30px,-40px)} }
        @keyframes float2 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-20px,30px)} }
        @keyframes float3 { 0%,100%{transform:translate(-50%,-50%) scale(1)} 50%{transform:translate(-50%,-50%) scale(1.2)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }

        .marquee-wrap {
          overflow: hidden;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 18px 0;
          background: var(--surface);
        }
        .marquee-track {
          display: flex;
          gap: 32px;
          width: max-content;
          animation: marquee 22s linear infinite;
          align-items: center;
        }
        .marquee-word {
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--muted);
          font-weight: 500;
        }
        .marquee-dot { color: var(--accent); font-size: 0.8rem; }
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
      `}</style>
    </div>
  );
}

function ProductCard({ product, delay, added, onAdd }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--surface)",
        border: `1px solid ${hovered ? "rgba(200,169,110,0.35)" : "var(--border)"}`,
        borderRadius: 16,
        overflow: "hidden",
        transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 24px 64px rgba(0,0,0,0.5)" : "none",
        animation: `fadeUp 0.6s ${delay}s both`,
        cursor: "pointer",
      }}
    >
      {/* Image area */}
      <div style={{
        height: 240,
        background: product.color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "5rem",
        position: "relative",
        transition: "height 0.3s",
      }}>
        <span style={{ transform: hovered ? "scale(1.15)" : "scale(1)", transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)", display: "block" }}>
          {product.emoji}
        </span>
        <span style={{
          position: "absolute",
          top: 14, left: 14,
          background: "var(--accent)",
          color: "#1a1208",
          fontSize: "0.65rem",
          letterSpacing: "0.12em",
          fontWeight: 700,
          padding: "5px 12px",
          borderRadius: 50,
        }}>{product.tag}</span>
      </div>
      {/* Info */}
      <div style={{ padding: "20px 24px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 600, marginBottom: 4 }}>{product.name}</p>
          <p style={{ color: "var(--accent)", fontSize: "0.95rem", fontWeight: 500 }}>{product.price}</p>
        </div>
        <button
          onClick={onAdd}
          style={{
            background: added ? "#2a5c2a" : "var(--surface2)",
            border: "1px solid var(--border)",
            color: added ? "#7fff7f" : "var(--text)",
            width: 42, height: 42,
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1.1rem",
            cursor: "pointer",
            transition: "all 0.25s",
            transform: added ? "scale(0.9)" : "scale(1)",
          }}
        >{added ? "✓" : "+"}</button>
      </div>
    </div>
  );
}

function CartIcon({ count }) {
  return (
    <div style={{ position: "relative", cursor: "pointer", display: "flex", alignItems: "center" }}>
      <span style={{ fontSize: "1.3rem" }}>🛒</span>
      {count > 0 && (
        <span style={{
          position: "absolute",
          top: -6, right: -8,
          background: "var(--accent)",
          color: "#1a1208",
          fontSize: "0.65rem",
          fontWeight: 700,
          minWidth: 18, height: 18,
          borderRadius: 9,
          display: "flex", alignItems: "center", justifyContent: "center",
          animation: "pop 0.2s cubic-bezier(0.22,1,0.36,1)",
        }}>{count}</span>
      )}
      <style>{`@keyframes pop{from{transform:scale(0)}to{transform:scale(1)}}`}</style>
    </div>
  );
}
