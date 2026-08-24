import { useState } from "react";

const WHATSAPP_NUMBER = "917224996889";
const PHONE_NUMBER = "+91 72249 96889";
const EMAIL = "sujalpanchal997@gmail.com";

const services = [
  { icon: "⚙️", code: "SVC-01", title: "Robotics Kits", desc: "Complete DIY robotics kits for students, hobbyists, and engineers. From beginner to advanced.", tags: ["DIY", "Educational"] },
  { icon: "🖨️", code: "SVC-02", title: "3D Printing", desc: "Send your 3D file, we print and deliver. FDM and resin printing with multiple material options.", tags: ["FDM", "Resin"] },
  { icon: "🏭", code: "SVC-03", title: "Workshops", desc: "Hands-on robotics and 3D printing workshops for schools, colleges, and corporate teams.", tags: ["Hands-on", "Schools"] },
  { icon: "🤖", code: "SVC-04", title: "Ready-Made Projects", desc: "Pre-built, tested robotics projects for exhibitions, competitions, and rapid prototyping.", tags: ["Pre-built", "Demo-ready"] },
  { icon: "🦾", code: "SVC-05", title: "Humanoid Robotics", desc: "Cutting-edge humanoid robot development and research solutions.", tags: ["R&D", "AI"] },
  { icon: "🔌", code: "SVC-06", title: "Electronic Components", desc: "Sensors, microcontrollers, motors, modules and components for all your robotics projects.", tags: ["Sensors", "MCU"] },
  { icon: "🔧", code: "SVC-07", title: "Automation Solutions", desc: "Industrial and home automation consulting, design, and deployment.", tags: ["Industrial", "IoT"] },
];

const products = [
  {
    id: "P001",
    name: "Arduino Uno R3",
    price: 250,
    category: "Microcontroller",
    icon: "🟦", 
    desc: "The classic ATmega328P board. Perfect for beginners and rapid prototyping.",
    badge: "Bestseller",
    badgeColor: "#f59e0b",
    specs: ["16 MHz", "14 Digital I/O", "6 Analog In"],
  },
  {
    id: "P002",
    name: "ESP32 Dev Board",
    price: 300,
    category: "Microcontroller",
    icon: "📡",
    desc: "Dual-core WiFi + Bluetooth module. Ideal for IoT and wireless projects.",
    badge: "Popular",
    badgeColor: "#0099cc",
    specs: ["240 MHz", "WiFi + BT", "34 GPIO"],
  },
  {
    id: "P003",
    name: "IR Sensor Module",
    price: 40,
    category: "Sensor",
    icon: "👁️",
    desc: "Infrared obstacle detection sensor. Great for line-following robots.",
    badge: null,
    badgeColor: null,
    specs: ["3-5V", "Digital Out", "Adjustable"],
  },
  {
    id: "P004",
    name: "Ultrasonic Sensor HC-SR04",
    price: 120,
    category: "Sensor",
    icon: "🔊",
    desc: "Distance measurement sensor with 2cm–400cm range. Essential for obstacle avoidance.",
    badge: "New Stock",
    badgeColor: "#10b981",
    specs: ["2–400 cm", "±3mm accuracy", "5V"],
  },
  {id: "P004",
    name: "Ultrasonic Sensor HC-SR04",
    price: 120,
    category: "Sensor",
    icon: "🔊",
    desc: "Distance measurement sensor with 2cm–400cm range. Essential for obstacle avoidance.",
    badge: "New Stock",
    badgeColor: "#10b981",
    specs: ["2–400 cm", "±3mm accuracy", "5V"],
  }
];

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "50+", label: "Workshop Sessions" },
  { value: "1000+", label: "Students Trained" },
  { value: "100+", label: "Products in Catalog" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", service: "", message: "" });

  function addToCart(product: (typeof products)[0]) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
    });
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function cartTotal() {
    return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  function orderOnWhatsApp() {
    const lines = cart.map((i) => `• ${i.name} x${i.qty} — ₹${i.price * i.qty}`).join("\n");
    const text = encodeURIComponent(`*Order from Ombotics Website*\n\n${lines}\n\n*Total: ₹${cartTotal()}*\n\nPlease confirm availability and shipping details.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  }

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  function handleWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    const text = encodeURIComponent(`*New Inquiry - Ombotics*\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nMessage: ${formData.message}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  }

  const navLinks = ["Services", "Components", "Workshops", "About", "Contact"];
  const categories = ["All", "Microcontroller", "Sensor"];
  const filteredProducts = activeFilter === "All" ? products : products.filter((p) => p.category === activeFilter);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const isComponentsPage = window.location.pathname === "/components";

  return (
    <div style={{ background: "#f5f7fa", color: "#111827", minHeight: "100vh" }}>

      {/* NAV */}
      <nav style={{ background: "#ffffffee", borderBottom: "1px solid #e5e9f0", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 66 }}>
            <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
              <div style={{
                width: 36, height: 36,
                background: "linear-gradient(135deg, #0099cc, #7c3aed)",
                display: "flex", alignItems: "center", justifyContent: "center",
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, color: "#fff",
              }}>OM</div>
              <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 21, letterSpacing: "0.05em", color: "#111827" }}>
                OMB<span style={{ color: "#0099cc" }}>OTICS</span>
              </span>
            </a>

            <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="hidden-mobile">
              {navLinks.map((l) => (
                <a key={l} href={l === "Components" ? "/components" : `#${l.toLowerCase()}`}
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b7280", textDecoration: "none", padding: "6px 14px", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#0099cc")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}
                >{l}</a>
              ))}

              {/* Cart */}
              <button onClick={() => setCartOpen(true)}
                style={{ position: "relative", background: "#f0f9ff", border: "1px solid #bae6fd", color: "#0099cc", padding: "7px 14px", cursor: "pointer", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#e0f4ff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#f0f9ff"; }}
              >
                🛒 Cart
                {cartCount > 0 && (
                  <span style={{ background: "#0099cc", color: "#fff", borderRadius: "50%", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontFamily: "'Inter', sans-serif", fontWeight: 700 }}>{cartCount}</span>
                )}
              </button>

              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
                className="btn-primary" style={{ textDecoration: "none", fontSize: 13 }}>
                WhatsApp Us
              </a>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)}
              style={{ background: "none", border: "1px solid #e5e9f0", color: "#111827", padding: "7px 12px", cursor: "pointer", display: "none" }}
              className="mobile-menu-btn">
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

          {menuOpen && (
            <div style={{ padding: "12px 0", borderTop: "1px solid #e5e9f0", display: "flex", flexDirection: "column", gap: 2 }}>
              {navLinks.map((l) => (
                <a key={l} href={l === "Components" ? "/components" : `#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 15, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b7280", textDecoration: "none", padding: "10px 4px" }}>
                  {l}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* CART DRAWER */}
      {cartOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200 }}>
          <div onClick={() => setCartOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
          <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 360, background: "#fff", boxShadow: "-4px 0 32px rgba(0,0,0,0.12)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid #e5e9f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20 }}>YOUR CART</span>
              <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#6b7280" }}>✕</button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0", color: "#9ca3af" }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 18 }}>Cart is empty</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {cart.map((item) => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: "#f9fafb", border: "1px solid #e5e9f0" }}>
                      <div>
                        <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 15 }}>{item.name}</div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#0099cc", marginTop: 2 }}>₹{item.price} × {item.qty}</div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 16 }}>₹{item.price * item.qty}</span>
                        <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 16, lineHeight: 1 }}>✕</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ padding: "20px 24px", borderTop: "1px solid #e5e9f0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 17 }}>Total</span>
                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 22, color: "#0099cc" }}>₹{cartTotal()}</span>
                </div>
                <button onClick={orderOnWhatsApp} className="btn-primary" style={{ width: "100%", textAlign: "center", fontSize: 14 }}>
                  Order via WhatsApp →
                </button>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#9ca3af", textAlign: "center", marginTop: 10 }}>
                  Order details will be sent to WhatsApp
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {!isComponentsPage && (<>\n      {/* HERO */}
      <section id="hero" className="grid-bg" style={{ minHeight: "90vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "15%", right: "8%", width: 480, height: 480, background: "radial-gradient(circle, rgba(0,153,204,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "3%", width: 360, height: 360, background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 24px", width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="hero-grid">
            <div>
              <div style={{ marginBottom: 20 }}>
                <span className="tag">// Robotics & Automation Startup</span>
              </div>
              <h1 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(44px, 7vw, 82px)", lineHeight: 0.95, margin: "0 0 22px", letterSpacing: "-0.01em", color: "#111827" }}>
                BUILD THE{" "}
                <span style={{ color: "#0099cc", display: "block" }}>FUTURE</span>
                WITH US
              </h1>
              <p style={{ color: "#6b7280", fontSize: 17, lineHeight: 1.7, maxWidth: 460, margin: "0 0 36px" }}>
                Ombotics delivers robotics kits, 3D printing, workshops, humanoid robotics, and full automation solutions across India.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <a href="#shop" className="btn-primary" style={{ textDecoration: "none", fontSize: 14 }}>Shop Now →</a>
                <a href="#services" className="btn-outline" style={{ textDecoration: "none", fontSize: 14 }}>Our Services</a>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, marginTop: 56, paddingTop: 36, borderTop: "1px solid #e5e9f0" }} className="stats-grid">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 30, color: "#0099cc", lineHeight: 1 }}>{s.value}</div>
                    <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 4, fontFamily: "'JetBrains Mono', monospace" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-float">
              <div style={{ background: "#fff", border: "1px solid #e5e9f0", overflow: "hidden", boxShadow: "0 24px 64px rgba(0,153,204,0.12)" }}>
                <img
                  src="https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?w=700&h=500&fit=crop&auto=format"
                  alt="Robotic arm"
                  style={{ width: "100%", height: 400, objectFit: "cover", display: "block" }}
                />
                <div style={{ padding: "14px 18px", borderTop: "1px solid #e5e9f0", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 8, height: 8, background: "#10b981", borderRadius: "50%" }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#6b7280" }}>OMBOTICS SYSTEM ONLINE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      </>)}\n\n      {isComponentsPage && (<>\n      {/* SHOP */}
      <section id="shop" style={{ padding: "100px 24px", background: "#ffffff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 20 }}>
            <div>
              <div className="section-label" style={{ marginBottom: 10 }}>// Electronic Components Store</div>
              <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 56px)", margin: 0, lineHeight: 1 }}>
                SHOP <span style={{ color: "#0099cc" }}>COMPONENTS</span>
              </h2>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {categories.map((c) => (
                <button key={c} onClick={() => setActiveFilter(c)}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase",
                    padding: "7px 16px", border: "1px solid", cursor: "pointer", transition: "all 0.2s",
                    background: activeFilter === c ? "#0099cc" : "transparent",
                    color: activeFilter === c ? "#fff" : "#6b7280",
                    borderColor: activeFilter === c ? "#0099cc" : "#e5e9f0",
                  }}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                {/* Image area */}
                <div style={{ background: "#f0f9ff", height: 180, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <span style={{ fontSize: 72 }}>{product.icon}</span>
                  {product.badge && (
                    <span style={{
                      position: "absolute", top: 12, right: 12,
                      background: product.badgeColor!, color: "#fff",
                      fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                      padding: "3px 10px", letterSpacing: "0.08em",
                    }}>{product.badge}</span>
                  )}
                  <span style={{
                    position: "absolute", top: 12, left: 12,
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#9ca3af",
                  }}>{product.id}</span>
                </div>

                <div style={{ padding: "20px 20px 24px" }}>
                  <div style={{ marginBottom: 8 }}>
                    <span className="tag">{product.category}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 19, margin: "8px 0 6px" }}>{product.name}</h3>
                  <p style={{ color: "#6b7280", fontSize: 13, lineHeight: 1.55, margin: "0 0 14px" }}>{product.desc}</p>

                  {/* Specs */}
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
                    {product.specs.map((spec) => (
                      <span key={spec} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, background: "#f5f7fa", border: "1px solid #e5e9f0", color: "#6b7280", padding: "2px 8px" }}>{spec}</span>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 26, color: "#111827" }}>₹{product.price}</span>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#9ca3af", marginLeft: 4 }}>/ piece</span>
                    </div>
                    <button onClick={() => addToCart(product)} className="btn-primary" style={{ fontSize: 13, padding: "9px 18px" }}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, padding: "20px 28px", background: "#f0f9ff", border: "1px solid #bae6fd", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <span style={{ fontSize: 24 }}>💬</span>
            <div>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 16, color: "#0099cc" }}>Need bulk order or custom components?</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>Contact us on WhatsApp for wholesale pricing and custom sourcing.</div>
            </div>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I need bulk order pricing for components.")}`}
              target="_blank" rel="noopener noreferrer"
              className="btn-primary" style={{ textDecoration: "none", fontSize: 13, marginLeft: "auto" }}>
              Get Bulk Quote →
            </a>
          </div>
        </div>
      </section>

      <div className="divider" />

      </>)}\n\n      {!isComponentsPage && (<>\n      {/* SERVICES */}
      <section id="services" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 56 }}>
            <div className="section-label" style={{ marginBottom: 10 }}>// What We Do</div>
            <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 56px)", margin: 0, lineHeight: 1 }}>
              OUR <span style={{ color: "#0099cc" }}>SERVICES</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
            {services.map((s) => (
              <div key={s.code} className="service-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <span style={{ fontSize: 32 }}>{s.icon}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#d1d5db" }}>{s.code}</span>
                </div>
                <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, margin: "0 0 8px" }}>{s.title}</h3>
                <p style={{ color: "#6b7280", fontSize: 14, lineHeight: 1.6, margin: "0 0 16px" }}>{s.desc}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
                  {s.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I want to know more about your ${s.title} service.`)}`}
                  target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#0099cc", textDecoration: "none", letterSpacing: "0.08em" }}>
                  INQUIRE →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* WORKSHOPS */}
      <section id="workshops" style={{ padding: "100px 24px", background: "#ffffff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="hero-grid">
            <div>
              <div className="section-label" style={{ marginBottom: 10 }}>// Learn & Build</div>
              <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 52px)", margin: "0 0 20px", lineHeight: 1.05 }}>
                ROBOTICS & 3D PRINTING <span style={{ color: "#0099cc" }}>WORKSHOPS</span>
              </h2>
              <p style={{ color: "#6b7280", fontSize: 15, lineHeight: 1.75, margin: "0 0 28px" }}>
                Expert-led, hands-on workshops for schools, colleges, and corporate teams. From basic electronics to building a fully functional robot.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
                {[
                  { label: "School & College Programs", detail: "Curriculum-aligned robotics for grades 6–12 and undergrads" },
                  { label: "Corporate Training", detail: "Automation and IoT workshops for teams and enterprises" },
                  { label: "Weekend Bootcamps", detail: "Intensive 1–2 day sessions open to all skill levels" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: 14, padding: "14px 18px", background: "#f5f7fa", border: "1px solid #e5e9f0" }}>
                    <div style={{ width: 3, background: "#0099cc", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 15, marginBottom: 2 }}>{item.label}</div>
                      <div style={{ color: "#9ca3af", fontSize: 13 }}>{item.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to book a robotics workshop.")}`}
                target="_blank" rel="noopener noreferrer"
                className="btn-primary" style={{ textDecoration: "none", fontSize: 14 }}>
                Book a Workshop →
              </a>
            </div>
            <div style={{ position: "relative" }}>
              <img
                src="https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?w=600&h=480&fit=crop&auto=format"
                alt="Robot arm workshop"
                style={{ width: "100%", height: 440, objectFit: "cover", display: "block", boxShadow: "0 20px 60px rgba(0,153,204,0.12)" }}
              />
              <div style={{ position: "absolute", top: 18, right: 18, background: "#fff", border: "1px solid #e5e9f0", padding: "10px 16px", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#0099cc" }}>50+ SESSIONS CONDUCTED</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 56 }}>
            <div className="section-label" style={{ marginBottom: 10 }}>// The Team</div>
            <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 56px)", margin: 0, lineHeight: 1 }}>
              BEHIND <span style={{ color: "#0099cc" }}>OMBOTICS</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }} className="hero-grid">
            <div>
              <p style={{ color: "#6b7280", fontSize: 16, lineHeight: 1.8, margin: "0 0 20px" }}>
                Ombotics was born from a passion for engineering and a vision to make robotics and automation accessible to every student, maker, and enterprise in India.
              </p>
              <p style={{ color: "#6b7280", fontSize: 16, lineHeight: 1.8, margin: "0 0 36px" }}>
                We combine deep technical expertise with a commitment to education — delivering everything from hands-on kits and workshops to industrial automation and humanoid robotics research.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[{ label: "Founded", value: "2024" }, { label: "Domain", value: "Robotics & Automation" }, { label: "Reach", value: "Pan-India" }, { label: "Mode", value: "B2C + B2B" }].map((item) => (
                  <div key={item.label} style={{ padding: "14px 18px", background: "#ffffff", border: "1px solid #e5e9f0" }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#9ca3af", marginBottom: 4 }}>{item.label}</div>
                    <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 17 }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { initials: "SP", name: "Sujal Panchal", role: "FOUNDER", color: "#0099cc", desc: "Robotics engineer and innovator driving Ombotics' vision of accessible, world-class automation." },
                { initials: "AM", name: "Aaditya Mulewa", role: "CO-FOUNDER", color: "#7c3aed", desc: "Co-leading Ombotics' growth, partnerships, and cutting-edge robotics research initiatives." },
              ].map((person) => (
                <div key={person.name}
                  style={{ display: "flex", gap: 18, padding: 24, background: "#ffffff", border: "1px solid #e5e9f0", transition: "all 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = person.color + "44"; e.currentTarget.style.boxShadow = `0 8px 24px ${person.color}11`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e5e9f0"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ width: 64, height: 64, background: person.color + "14", border: `2px solid ${person.color}44`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: person.color }}>
                    {person.initials}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: person.color, marginBottom: 4 }}>{person.role}</div>
                    <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 4 }}>{person.name}</div>
                    <p style={{ color: "#9ca3af", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{person.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 24px", background: "#ffffff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 56 }}>
            <div className="section-label" style={{ marginBottom: 10 }}>// Get In Touch</div>
            <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 56px)", margin: 0, lineHeight: 1 }}>
              CONTACT <span style={{ color: "#0099cc" }}>US</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }} className="hero-grid">
            <div>
              <p style={{ color: "#6b7280", fontSize: 16, lineHeight: 1.7, margin: "0 0 32px" }}>
                Have a project in mind? Want to book a workshop or order components? Reach out — we respond fastest on WhatsApp.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { href: `https://wa.me/${WHATSAPP_NUMBER}`, icon: "💬", label: "WHATSAPP — FASTEST RESPONSE", value: PHONE_NUMBER, color: "#25d366" },
                  { href: `tel:${PHONE_NUMBER}`, icon: "📞", label: "CALL US", value: PHONE_NUMBER, color: "#0099cc" },
                  { href: `mailto:${EMAIL}`, icon: "✉️", label: "EMAIL US", value: EMAIL, color: "#7c3aed" },
                ].map((c) => (
                  <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                    style={{ display: "flex", gap: 16, alignItems: "center", padding: "18px 22px", background: "#f9fafb", border: "1px solid #e5e9f0", textDecoration: "none", transition: "all 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = c.color + "55"; e.currentTarget.style.background = c.color + "08"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e5e9f0"; e.currentTarget.style.background = "#f9fafb"; }}
                  >
                    <div style={{ width: 44, height: 44, background: c.color + "12", border: `1px solid ${c.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: c.color, marginBottom: 3 }}>{c.label}</div>
                      <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 17, color: "#111827" }}>{c.value}</div>
                    </div>
                    <div style={{ marginLeft: "auto", color: c.color, fontSize: 18 }}>→</div>
                  </a>
                ))}
              </div>
            </div>

            <div style={{ background: "#f9fafb", border: "1px solid #e5e9f0", padding: 36 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#0099cc", marginBottom: 24 }}>&gt; SEND INQUIRY — FORWARDED TO WHATSAPP</div>
              <form onSubmit={handleWhatsApp} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#9ca3af", marginBottom: 6 }}>NAME *</div>
                    <input name="name" required placeholder="Your name" value={formData.name} onChange={handleFormChange} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#9ca3af", marginBottom: 6 }}>PHONE *</div>
                    <input name="phone" required placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={handleFormChange} />
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#9ca3af", marginBottom: 6 }}>EMAIL</div>
                  <input name="email" type="email" placeholder="your@email.com" value={formData.email} onChange={handleFormChange} />
                </div>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#9ca3af", marginBottom: 6 }}>SERVICE *</div>
                  <select name="service" required value={formData.service} onChange={handleFormChange}
                    style={{ background: "#fff", border: "1px solid #e5e9f0", color: formData.service ? "#111827" : "#9ca3af", padding: "12px 16px", fontFamily: "'Inter', sans-serif", width: "100%", outline: "none" }}>
                    <option value="" disabled>Select a service</option>
                    {services.map((s) => <option key={s.code} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#9ca3af", marginBottom: 6 }}>MESSAGE *</div>
                  <textarea name="message" required rows={4} placeholder="Tell us about your project..." value={formData.message} onChange={handleFormChange} style={{ resize: "vertical", background: "#fff" }} />
                </div>
                <button type="submit" className="btn-primary" style={{ fontSize: 14 }}>Send via WhatsApp →</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      </>)}\n\n      {/* FOOTER */}
      <footer style={{ padding: "48px 24px", background: "#111827" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 40 }} className="footer-grid">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #0099cc, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 12, color: "#fff" }}>OM</div>
                <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 19, letterSpacing: "0.05em", color: "#fff" }}>
                  OMB<span style={{ color: "#0099cc" }}>OTICS</span>
                </span>
              </div>
              <p style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.7, maxWidth: 280, margin: 0 }}>
                Engineering the future of robotics and automation — one kit, one workshop, one robot at a time.
              </p>
            </div>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#0099cc", marginBottom: 14, letterSpacing: "0.1em" }}>SERVICES</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                {services.slice(0, 5).map((s) => (
                  <a key={s.code} href="#services" style={{ color: "#6b7280", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}>{s.title}</a>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#0099cc", marginBottom: 14, letterSpacing: "0.1em" }}>CONTACT</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" style={{ color: "#6b7280", fontSize: 13, textDecoration: "none" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#25d366")} onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}>💬 WhatsApp</a>
                <a href={`tel:${PHONE_NUMBER}`} style={{ color: "#6b7280", fontSize: 13, textDecoration: "none" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#0099cc")} onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}>📞 {PHONE_NUMBER}</a>
                <a href={`mailto:${EMAIL}`} style={{ color: "#6b7280", fontSize: 13, textDecoration: "none" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#7c3aed")} onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}>✉️ {EMAIL}</a>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 24, borderTop: "1px solid #1f2937", flexWrap: "wrap", gap: 10 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#4b5563" }}>© 2024 Ombotics. All rights reserved. | Founded by Sujal Panchal</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#374151" }}>MADE IN INDIA 🇮🇳</div>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
        @media (max-width: 600px) {
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
