import { useState, useEffect, useRef } from "react";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nodes = el.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

const WHATSAPP_NUMBER = "917224996889";
const PHONE_NUMBER = "+91 72249 96889";
const EMAIL = "sujalpanchal997@gmail.com";

const services = [
  {
    icon: "⚙️", code: "SVC-01", title: "Robotics Kits",
    desc: "Complete DIY robotics kits for students, hobbyists, and engineers. From beginner to advanced.",
    tags: ["DIY", "Educational"],
    details: [
      { name: "Beginner Arduino Robotics Kit", desc: "Starter kit with Arduino Uno, sensors, motors, and step-by-step guide." },
      { name: "Line Follower Robot Kit", desc: "Complete kit to build a robot that follows a track using IR sensors." },
      { name: "Obstacle Avoidance Robot Kit", desc: "Ultrasonic sensor-based kit for building a smart obstacle-avoiding bot." },
      { name: "Bluetooth Controlled Robot Kit", desc: "Build and control a robot wirelessly via a mobile app over Bluetooth." },
      { name: "Advanced IoT Robotics Kit", desc: "ESP32-based kit combining robotics with WiFi connectivity and cloud control." },
    ],
  },
  {
    icon: "🖨️", code: "SVC-02", title: "3D Printing",
    desc: "Send your 3D file, we print and deliver. FDM and resin printing with multiple material options.",
    tags: ["FDM", "Resin"],
    details: [
      { name: "FDM Printing (PLA/ABS/PETG)", desc: "Durable functional parts printed in a range of engineering materials." },
      { name: "Resin Printing (High Detail)", desc: "High-precision SLA/resin prints for miniatures, jewelry, and fine detail." },
      { name: "Prototype Printing", desc: "Rapid prototyping to validate design and fit before mass production." },
      { name: "Custom Enclosure Printing", desc: "Tailor-made enclosures and housings for electronics projects." },
      { name: "Multi-color Printing", desc: "Multi-material and multi-color prints for models, signage, and demos." },
    ],
  },
  {
    icon: "🏭", code: "SVC-03", title: "Workshops",
    desc: "Hands-on robotics and 3D printing workshops for schools, colleges, and corporate teams.",
    tags: ["Hands-on", "Schools"],
    details: [
      { name: "School Robotics Workshop", desc: "Curriculum-aligned, hands-on robotics sessions for grades 6–12." },
      { name: "College Robotics Bootcamp", desc: "Intensive multi-day bootcamp covering electronics to embedded systems." },
      { name: "Corporate Automation Training", desc: "Upskilling sessions on automation and IoT for engineering teams." },
      { name: "3D Printing Workshop", desc: "Learn 3D modeling, slicing, and printing from scratch." },
      { name: "IoT & Sensors Workshop", desc: "Hands-on training on sensors, microcontrollers, and connected devices." },
    ],
  },
  {
    icon: "🤖", code: "SVC-04", title: "Ready-Made Projects",
    desc: "Pre-built, tested robotics projects for exhibitions, competitions, and rapid prototyping.",
    tags: ["Pre-built", "Demo-ready"],
    details: [
      { name: "Line Follower Robot", desc: "Ready-to-run robot that tracks a path automatically." },
      { name: "Obstacle Avoiding Robot", desc: "Pre-built bot that senses and navigates around obstacles." },
      { name: "Fire Fighting Robot", desc: "Demo-ready robot that detects and responds to a flame source." },
      { name: "Smart Home Automation Demo", desc: "Working model showcasing app-controlled home automation." },
      { name: "Robotic Arm Project", desc: "Multi-axis robotic arm for pick-and-place demonstrations." },
    ],
  },
  {
    icon: "🦾", code: "SVC-05", title: "Humanoid Robotics",
    desc: "Cutting-edge humanoid robot development and research solutions.",
    tags: ["R&D", "AI"],
    details: [
      { name: "Bipedal Walking Robot R&D", desc: "Research and prototyping of two-legged walking mechanisms." },
      { name: "Humanoid Gesture Control", desc: "Motion and gesture-based control systems for humanoid robots." },
      { name: "AI-based Voice Interaction", desc: "Voice recognition and natural conversation modules for robots." },
      { name: "Vision & Object Recognition", desc: "Computer vision systems for object and face recognition." },
      { name: "Custom Humanoid Prototyping", desc: "End-to-end custom humanoid builds for research and exhibitions." },
    ],
  },
  {
    icon: "🔌", code: "SVC-06", title: "Electronic Components",
    desc: "Sensors, microcontrollers, motors, modules and components for all your robotics projects.",
    tags: ["Sensors", "MCU"],
    details: [
      { name: "Microcontrollers (Arduino/ESP32)", desc: "Wide range of dev boards for every project scale." },
      { name: "Sensors (IR/Ultrasonic/PIR)", desc: "Sensing modules for distance, motion, light, and more." },
      { name: "Motors & Drivers", desc: "DC, servo, and stepper motors with matching driver modules." },
      { name: "Power Modules", desc: "Batteries, regulators, and power management components." },
      { name: "Wireless Modules (WiFi/BT/RF)", desc: "Connectivity modules for IoT and remote-controlled projects." },
    ],
  },
  {
    icon: "🔧", code: "SVC-07", title: "Automation Solutions",
    desc: "Industrial and home automation consulting, design, and deployment.",
    tags: ["Industrial", "IoT"],
    details: [
      { name: "Home Automation Setup", desc: "App and voice-controlled automation for lights, fans, and appliances." },
      { name: "Industrial Process Automation", desc: "Automating repetitive industrial processes for efficiency." },
      { name: "IoT Based Monitoring Systems", desc: "Real-time remote monitoring for equipment and environments." },
      { name: "Automated Attendance Systems", desc: "RFID/biometric based automated attendance solutions." },
      { name: "Custom PLC/Sensor Integration", desc: "Tailored integration of PLCs and sensors for custom workflows." },
    ],
  },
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
    badgeColor: "#ff5b1f",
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
  {
    id: "P005",
    name: "Ultrasonic Sensor HC-SR04",
    price: 120,
    category: "Sensor",
    icon: "🔊",
    desc: "Distance measurement sensor with 2cm–400cm range. Essential for obstacle avoidance.",
    badge: "New Stock",
    badgeColor: "#10b981",
    specs: ["2–400 cm", "±3mm accuracy", "5V"],
  },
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
  const [activeService, setActiveService] = useState<(typeof services)[0] | null>(null);
  const pageRef = useReveal();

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

  const navLinks = ["Services", "Shop", "Workshops", "About", "Contact"];
  const categories = ["All", "Microcontroller", "Sensor"];
  const filteredProducts = activeFilter === "All" ? products : products.filter((p) => p.category === activeFilter);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div ref={pageRef} style={{ background: "#0a0a0a", color: "#f5f5f5", minHeight: "100vh" }}>

      {/* NAV */}
      <nav style={{ background: "#0a0a0aee", borderBottom: "1px solid #262626", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 66 }}>
            <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
              <div style={{
                width: 36, height: 36,
                background: "linear-gradient(135deg, #ff5b1f, #7c3aed)",
                display: "flex", alignItems: "center", justifyContent: "center",
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, color: "#fff",
              }}>OM</div>
              <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 21, letterSpacing: "0.05em", color: "#f5f5f5" }}>
                OMB<span style={{ color: "#ff5b1f" }}>OTICS</span>
              </span>
            </a>

            <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="hidden-mobile">
              {navLinks.map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`}
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase", color: "#71717a", textDecoration: "none", padding: "6px 14px", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#ff5b1f")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#71717a")}
                >{l}</a>
              ))}

              {/* Cart */}
              <button onClick={() => setCartOpen(true)}
                style={{ position: "relative", background: "#1a1a1a", border: "1px solid #3a3a3a", color: "#ff5b1f", padding: "7px 14px", cursor: "pointer", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#e0f4ff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#1a1a1a"; }}
              >
                🛒 Cart
                {cartCount > 0 && (
                  <span style={{ background: "#ff5b1f", color: "#fff", borderRadius: "50%", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontFamily: "'Inter', sans-serif", fontWeight: 700 }}>{cartCount}</span>
                )}
              </button>

              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
                className="btn-primary" style={{ textDecoration: "none", fontSize: 13 }}>
                WhatsApp Us
              </a>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)}
              style={{ background: "none", border: "1px solid #262626", color: "#f5f5f5", padding: "7px 12px", cursor: "pointer", display: "none" }}
              className="mobile-menu-btn">
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

          {menuOpen && (
            <div style={{ padding: "12px 0", borderTop: "1px solid #262626", display: "flex", flexDirection: "column", gap: 2 }}>
              {navLinks.map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 15, letterSpacing: "0.08em", textTransform: "uppercase", color: "#71717a", textDecoration: "none", padding: "10px 4px" }}>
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
          <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 360, background: "#111111", boxShadow: "-4px 0 32px rgba(0,0,0,0.5)", display: "flex", flexDirection: "column", overflow: "hidden", animation: "slideInRight 0.35s cubic-bezier(0.16,1,0.3,1)" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid #262626", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20 }}>YOUR CART</span>
              <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#71717a" }}>✕</button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0", color: "#71717a" }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 18 }}>Cart is empty</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {cart.map((item) => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: "#161616", border: "1px solid #262626" }}>
                      <div>
                        <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 15 }}>{item.name}</div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#ff5b1f", marginTop: 2 }}>₹{item.price} × {item.qty}</div>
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
              <div style={{ padding: "20px 24px", borderTop: "1px solid #262626" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 17 }}>Total</span>
                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 22, color: "#ff5b1f" }}>₹{cartTotal()}</span>
                </div>
                <button onClick={orderOnWhatsApp} className="btn-primary" style={{ width: "100%", textAlign: "center", fontSize: 14 }}>
                  Order via WhatsApp →
                </button>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#71717a", textAlign: "center", marginTop: 10 }}>
                  Order details will be sent to WhatsApp
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SERVICE DETAILS MODAL */}
      {activeService && (
        <div style={{ position: "fixed", inset: 0, zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={() => setActiveService(null)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)" }} />
          <div style={{ position: "relative", background: "#111111", maxWidth: 640, width: "100%", maxHeight: "85vh", overflowY: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.6)", animation: "scaleIn 0.3s cubic-bezier(0.16,1,0.3,1)" }}>
            <div style={{ padding: "24px 28px", borderBottom: "1px solid #262626", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <span style={{ fontSize: 36 }}>{activeService.icon}</span>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#71717a", marginBottom: 4 }}>{activeService.code}</div>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 24 }}>{activeService.title}</div>
                </div>
              </div>
              <button onClick={() => setActiveService(null)} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#71717a", flexShrink: 0 }}>✕</button>
            </div>

            <div style={{ padding: "24px 28px" }}>
              <p style={{ color: "#71717a", fontSize: 14, lineHeight: 1.7, margin: "0 0 24px" }}>{activeService.desc}</p>

              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#ff5b1f", marginBottom: 14, letterSpacing: "0.08em" }}>&gt; WHAT'S INCLUDED</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {activeService.details.map((d, i) => (
                  <div key={d.name} style={{ display: "flex", gap: 14, padding: "14px 16px", background: "#161616", border: "1px solid #262626" }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#ff5b1f", fontWeight: 700, flexShrink: 0 }}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{d.name}</div>
                      <div style={{ color: "#71717a", fontSize: 13, lineHeight: 1.5 }}>{d.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I want to know more about your ${activeService.title} service.`)}`}
                target="_blank" rel="noopener noreferrer"
                className="btn-primary" style={{ textDecoration: "none", fontSize: 14, display: "inline-block" }}>
                Inquire on WhatsApp →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* HERO */}
      <section id="hero" style={{ minHeight: "100vh", background: "#0a0a0a", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {/* top bar inside hero (dark nav overlay look) */}
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 24px 0", width: "100%", display: "flex", justifyContent: "flex-end" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="pulse-badge" style={{ width: 46, height: 46, borderRadius: "50%", background: "#ff5b1f", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ color: "#fff", fontSize: 16 }}>✦</span>
            </div>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 13, color: "#f5f5f5", lineHeight: 1.25 }}>
              Latest<br />Works
            </div>
          </div>
        </div>

        {/* decorative stars */}
        <div style={{ position: "absolute", top: "22%", left: "18%", fontSize: 46, color: "#3a3a3a", pointerEvents: "none", animationDelay: "0s" }} className="hidden-mobile twinkle-star">✦</div>
        <div style={{ position: "absolute", bottom: "18%", left: "8%", fontSize: 22, color: "#2a2a2a", pointerEvents: "none", animationDelay: "0.8s" }} className="hidden-mobile twinkle-star">✦</div>
        <div style={{ position: "absolute", top: "30%", right: "14%", fontSize: 20, color: "#2a2a2a", pointerEvents: "none", animationDelay: "1.4s" }} className="hidden-mobile twinkle-star">✦</div>

        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "20px 24px 60px" }}>
          <div style={{ position: "relative", width: "100%", maxWidth: 1100, display: "flex", flexDirection: "column", alignItems: "center" }}>

            {/* BUILD - top */}
            <h1 style={{
              fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(48px, 8vw, 92px)",
              color: "#f5f5f5", margin: "0 0 -18px", lineHeight: 1, letterSpacing: "-0.02em", zIndex: 2,
            }}>Build</h1>

            {/* Think — Robot — Innovate row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", position: "relative" }} className="hero-robot-row">
              <h1 style={{
                fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(38px, 6.5vw, 76px)",
                color: "#f5f5f5", margin: 0, lineHeight: 1, letterSpacing: "-0.02em", flexShrink: 0, zIndex: 2,
              }} className="hero-side-word">Think</h1>

              <div className="hero-robot-float" style={{ width: "clamp(280px, 34vw, 460px)", flexShrink: 0, position: "relative", zIndex: 1, margin: "0 -8px" }}>
                <img
                  src="https://images.unsplash.com/photo-1737644467636-6b0053476bb2?w=800&h=1000&fit=crop&auto=format&q=80"
                  alt="Ombotics humanoid robot"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?w=800&h=1000&fit=crop&auto=format&q=80";
                  }}
                  style={{
                    width: "100%", height: "auto", display: "block",
                    filter: "brightness(1.05) contrast(1.1)",
                  }}
                />
              </div>

              <h1 style={{
                fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(38px, 6.5vw, 76px)",
                color: "#f5f5f5", margin: 0, lineHeight: 1, letterSpacing: "-0.02em", flexShrink: 0, zIndex: 2,
              }} className="hero-side-word">Innovate</h1>
            </div>

            {/* tagline + CTAs */}
            <div style={{ textAlign: "center", marginTop: 28, zIndex: 2 }}>
              <p style={{ color: "#71717a", fontSize: 15, lineHeight: 1.7, maxWidth: 480, margin: "0 auto 28px" }}>
                Ombotics delivers robotics kits, 3D printing, workshops, humanoid robotics, and full automation solutions across India.
              </p>
              <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                <a href="#shop" style={{ textDecoration: "none", fontSize: 14, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, padding: "12px 26px", background: "#ff5b1f", color: "#fff" }}>Shop Now →</a>
                <a href="#services" style={{ textDecoration: "none", fontSize: 14, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, padding: "12px 26px", border: "1px solid #3a3a3a", color: "#f5f5f5" }}>Our Services</a>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #1f1f1f", padding: "28px 24px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }} className="stats-grid">
            {stats.map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 28, color: "#ff5b1f", lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "#71717a", marginTop: 4, fontFamily: "'JetBrains Mono', monospace" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* SHOP */}
      <section id="shop" style={{ padding: "100px 24px", background: "#111111" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 20 }}>
            <div>
              <div className="section-label" style={{ marginBottom: 10 }}>// Electronic Components Store</div>
              <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 56px)", margin: 0, lineHeight: 1 }}>
                SHOP <span style={{ color: "#ff5b1f" }}>COMPONENTS</span>
              </h2>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {categories.map((c) => (
                <button key={c} onClick={() => setActiveFilter(c)}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase",
                    padding: "7px 16px", border: "1px solid", cursor: "pointer", transition: "all 0.2s",
                    background: activeFilter === c ? "#ff5b1f" : "transparent",
                    color: activeFilter === c ? "#fff" : "#71717a",
                    borderColor: activeFilter === c ? "#ff5b1f" : "#262626",
                  }}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
            {filteredProducts.map((product, idx) => (
              <div key={product.id + idx} className="product-card" data-reveal style={{ transitionDelay: `${(idx % 4) * 70}ms` }}>
                {/* Image area */}
                <div style={{ background: "#1a1a1a", height: 180, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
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
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#71717a",
                  }}>{product.id}</span>
                </div>

                <div style={{ padding: "20px 20px 24px" }}>
                  <div style={{ marginBottom: 8 }}>
                    <span className="tag">{product.category}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 19, margin: "8px 0 6px" }}>{product.name}</h3>
                  <p style={{ color: "#71717a", fontSize: 13, lineHeight: 1.55, margin: "0 0 14px" }}>{product.desc}</p>

                  {/* Specs */}
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
                    {product.specs.map((spec) => (
                      <span key={spec} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, background: "#0a0a0a", border: "1px solid #262626", color: "#71717a", padding: "2px 8px" }}>{spec}</span>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 26, color: "#f5f5f5" }}>₹{product.price}</span>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#71717a", marginLeft: 4 }}>/ piece</span>
                    </div>
                    <button onClick={() => addToCart(product)} className="btn-primary" style={{ fontSize: 13, padding: "9px 18px" }}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, padding: "20px 28px", background: "#1a1a1a", border: "1px solid #3a3a3a", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <span style={{ fontSize: 24 }}>💬</span>
            <div>
              <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 16, color: "#ff5b1f" }}>Need bulk order or custom components?</div>
              <div style={{ fontSize: 13, color: "#71717a" }}>Contact us on WhatsApp for wholesale pricing and custom sourcing.</div>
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

      {/* SERVICES */}
      <section id="services" style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 56 }}>
            <div className="section-label" style={{ marginBottom: 10 }}>// What We Do</div>
            <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 56px)", margin: 0, lineHeight: 1 }}>
              OUR <span style={{ color: "#ff5b1f" }}>SERVICES</span>
            </h2>
            <p style={{ color: "#71717a", fontSize: 13, marginTop: 10, fontFamily: "'JetBrains Mono', monospace" }}>// Click any service to view all 5 offerings inside it</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
            {services.map((s, idx) => (
              <div key={s.code} className="service-card" data-reveal onClick={() => setActiveService(s)} style={{ cursor: "pointer", transitionDelay: `${(idx % 4) * 70}ms` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <span style={{ fontSize: 32 }}>{s.icon}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#4b4b4b" }}>{s.code}</span>
                </div>
                <h3 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, margin: "0 0 8px" }}>{s.title}</h3>
                <p style={{ color: "#71717a", fontSize: 14, lineHeight: 1.6, margin: "0 0 16px" }}>{s.desc}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
                  {s.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#ff5b1f", letterSpacing: "0.08em" }}>
                    VIEW 5 OFFERINGS →
                  </span>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I want to know more about your ${s.title} service.`)}`}
                    target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
                    style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#71717a", textDecoration: "none", letterSpacing: "0.08em" }}>
                    INQUIRE →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* WORKSHOPS */}
      <section id="workshops" style={{ padding: "100px 24px", background: "#111111" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div data-reveal style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="hero-grid">
            <div>
              <div className="section-label" style={{ marginBottom: 10 }}>// Learn & Build</div>
              <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 52px)", margin: "0 0 20px", lineHeight: 1.05 }}>
                ROBOTICS & 3D PRINTING <span style={{ color: "#ff5b1f" }}>WORKSHOPS</span>
              </h2>
              <p style={{ color: "#71717a", fontSize: 15, lineHeight: 1.75, margin: "0 0 28px" }}>
                Expert-led, hands-on workshops for schools, colleges, and corporate teams. From basic electronics to building a fully functional robot.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
                {[
                  { label: "School & College Programs", detail: "Curriculum-aligned robotics for grades 6–12 and undergrads" },
                  { label: "Corporate Training", detail: "Automation and IoT workshops for teams and enterprises" },
                  { label: "Weekend Bootcamps", detail: "Intensive 1–2 day sessions open to all skill levels" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: 14, padding: "14px 18px", background: "#0a0a0a", border: "1px solid #262626" }}>
                    <div style={{ width: 3, background: "#ff5b1f", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, fontSize: 15, marginBottom: 2 }}>{item.label}</div>
                      <div style={{ color: "#71717a", fontSize: 13 }}>{item.detail}</div>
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
              <div style={{ position: "absolute", top: 18, right: 18, background: "#111111", border: "1px solid #262626", padding: "10px 16px", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#ff5b1f" }}>50+ SESSIONS CONDUCTED</span>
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
              BEHIND <span style={{ color: "#ff5b1f" }}>OMBOTICS</span>
            </h2>
          </div>
          <div data-reveal style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }} className="hero-grid">
            <div>
              <p style={{ color: "#71717a", fontSize: 16, lineHeight: 1.8, margin: "0 0 20px" }}>
                Ombotics was born from a passion for engineering and a vision to make robotics and automation accessible to every student, maker, and enterprise in India.
              </p>
              <p style={{ color: "#71717a", fontSize: 16, lineHeight: 1.8, margin: "0 0 36px" }}>
                We combine deep technical expertise with a commitment to education — delivering everything from hands-on kits and workshops to industrial automation and humanoid robotics research.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[{ label: "Founded", value: "2024" }, { label: "Domain", value: "Robotics & Automation" }, { label: "Reach", value: "Pan-India" }, { label: "Mode", value: "B2C + B2B" }].map((item) => (
                  <div key={item.label} style={{ padding: "14px 18px", background: "#111111", border: "1px solid #262626" }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#71717a", marginBottom: 4 }}>{item.label}</div>
                    <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 17 }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { initials: "SP", name: "Sujal Panchal", role: "FOUNDER", color: "#ff5b1f", desc: "Robotics engineer and innovator driving Ombotics' vision of accessible, world-class automation." },
                { initials: "XY", name: "XYZ", role: "CO-FOUNDER", color: "#7c3aed", desc: "Co-leading Ombotics' growth, partnerships, and cutting-edge robotics research initiatives." },
              ].map((person) => (
                <div key={person.name}
                  style={{ display: "flex", gap: 18, padding: 24, background: "#111111", border: "1px solid #262626", transition: "all 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = person.color + "44"; e.currentTarget.style.boxShadow = `0 8px 24px ${person.color}11`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#262626"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ width: 64, height: 64, background: person.color + "14", border: `2px solid ${person.color}44`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: person.color }}>
                    {person.initials}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: person.color, marginBottom: 4 }}>{person.role}</div>
                    <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 4 }}>{person.name}</div>
                    <p style={{ color: "#71717a", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{person.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 24px", background: "#111111" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 56 }}>
            <div className="section-label" style={{ marginBottom: 10 }}>// Get In Touch</div>
            <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 56px)", margin: 0, lineHeight: 1 }}>
              CONTACT <span style={{ color: "#ff5b1f" }}>US</span>
            </h2>
          </div>
          <div data-reveal style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }} className="hero-grid">
            <div>
              <p style={{ color: "#71717a", fontSize: 16, lineHeight: 1.7, margin: "0 0 32px" }}>
                Have a project in mind? Want to book a workshop or order components? Reach out — we respond fastest on WhatsApp.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { href: `https://wa.me/${WHATSAPP_NUMBER}`, icon: "💬", label: "WHATSAPP — FASTEST RESPONSE", value: PHONE_NUMBER, color: "#25d366" },
                  { href: `tel:${PHONE_NUMBER}`, icon: "📞", label: "CALL US", value: PHONE_NUMBER, color: "#ff5b1f" },
                  { href: `mailto:${EMAIL}`, icon: "✉️", label: "EMAIL US", value: EMAIL, color: "#7c3aed" },
                ].map((c) => (
                  <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                    style={{ display: "flex", gap: 16, alignItems: "center", padding: "18px 22px", background: "#161616", border: "1px solid #262626", textDecoration: "none", transition: "all 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = c.color + "55"; e.currentTarget.style.background = c.color + "08"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#262626"; e.currentTarget.style.background = "#161616"; }}
                  >
                    <div style={{ width: 44, height: 44, background: c.color + "12", border: `1px solid ${c.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: c.color, marginBottom: 3 }}>{c.label}</div>
                      <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 17, color: "#f5f5f5" }}>{c.value}</div>
                    </div>
                    <div style={{ marginLeft: "auto", color: c.color, fontSize: 18 }}>→</div>
                  </a>
                ))}
              </div>
            </div>

            <div style={{ background: "#161616", border: "1px solid #262626", padding: 36 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#ff5b1f", marginBottom: 24 }}>&gt; SEND INQUIRY — FORWARDED TO WHATSAPP</div>
              <form onSubmit={handleWhatsApp} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#71717a", marginBottom: 6 }}>NAME *</div>
                    <input name="name" required placeholder="Your name" value={formData.name} onChange={handleFormChange} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#71717a", marginBottom: 6 }}>PHONE *</div>
                    <input name="phone" required placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={handleFormChange} />
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#71717a", marginBottom: 6 }}>EMAIL</div>
                  <input name="email" type="email" placeholder="your@email.com" value={formData.email} onChange={handleFormChange} />
                </div>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#71717a", marginBottom: 6 }}>SERVICE *</div>
                  <select name="service" required value={formData.service} onChange={handleFormChange}
                    style={{ background: "#1a1a1a", border: "1px solid #262626", color: formData.service ? "#f5f5f5" : "#71717a", padding: "12px 16px", fontFamily: "'Inter', sans-serif", width: "100%", outline: "none" }}>
                    <option value="" disabled>Select a service</option>
                    {services.map((s) => <option key={s.code} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#71717a", marginBottom: 6 }}>MESSAGE *</div>
                  <textarea name="message" required rows={4} placeholder="Tell us about your project..." value={formData.message} onChange={handleFormChange} style={{ resize: "vertical", background: "#1a1a1a", color: "#f5f5f5", border: "1px solid #262626" }} />
                </div>
                <button type="submit" className="btn-primary" style={{ fontSize: 14 }}>Send via WhatsApp →</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* FOOTER */}
      <footer style={{ padding: "48px 24px", background: "#050505", borderTop: "1px solid #1a1a1a" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 40 }} className="footer-grid">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #ff5b1f, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 12, color: "#fff" }}>OM</div>
                <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 19, letterSpacing: "0.05em", color: "#fff" }}>
                  OMB<span style={{ color: "#ff5b1f" }}>OTICS</span>
                </span>
              </div>
              <p style={{ color: "#71717a", fontSize: 14, lineHeight: 1.7, maxWidth: 280, margin: 0 }}>
                Engineering the future of robotics and automation — one kit, one workshop, one robot at a time.
              </p>
            </div>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#ff5b1f", marginBottom: 14, letterSpacing: "0.1em" }}>SERVICES</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                {services.slice(0, 5).map((s) => (
                  <a key={s.code} href="#services" style={{ color: "#71717a", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#71717a")}>{s.title}</a>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#ff5b1f", marginBottom: 14, letterSpacing: "0.1em" }}>CONTACT</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" style={{ color: "#71717a", fontSize: 13, textDecoration: "none" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#25d366")} onMouseLeave={(e) => (e.currentTarget.style.color = "#71717a")}>💬 WhatsApp</a>
                <a href={`tel:${PHONE_NUMBER}`} style={{ color: "#71717a", fontSize: 13, textDecoration: "none" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#ff5b1f")} onMouseLeave={(e) => (e.currentTarget.style.color = "#71717a")}>📞 {PHONE_NUMBER}</a>
                <a href={`mailto:${EMAIL}`} style={{ color: "#71717a", fontSize: 13, textDecoration: "none" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#7c3aed")} onMouseLeave={(e) => (e.currentTarget.style.color = "#71717a")}>✉️ {EMAIL}</a>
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
        * { box-sizing: border-box; }

        /* ---- base component classes (dark theme) ---- */
        .tag {
          display: inline-block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.06em;
          color: #ff9a66;
          background: rgba(255, 91, 31, 0.1);
          border: 1px solid rgba(255, 91, 31, 0.28);
          padding: 3px 10px;
        }

        .section-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.1em;
          color: #ff5b1f;
          text-transform: uppercase;
        }

        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, #262626 20%, #262626 80%, transparent);
        }

        .btn-primary {
          display: inline-block;
          font-family: 'Rajdhani', sans-serif;
          font-weight: 700;
          color: #fff !important;
          background: #ff5b1f;
          border: 1px solid #ff5b1f;
          padding: 11px 22px;
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }
        .btn-primary:hover {
          background: #ff7440;
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(255, 91, 31, 0.35);
        }
        .btn-primary:active { transform: translateY(0); }

        .btn-outline {
          display: inline-block;
          font-family: 'Rajdhani', sans-serif;
          font-weight: 700;
          color: #f5f5f5 !important;
          background: transparent;
          border: 1px solid #3a3a3a;
          padding: 11px 22px;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .btn-outline:hover {
          border-color: #ff5b1f;
          color: #ff5b1f !important;
          transform: translateY(-2px);
        }

        input, select, textarea {
          background: #1a1a1a;
          border: 1px solid #262626;
          color: #f5f5f5;
          padding: 12px 16px;
          font-family: 'Inter', sans-serif;
          width: 100%;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        input::placeholder, textarea::placeholder { color: #55555a; }
        input:focus, select:focus, textarea:focus {
          border-color: #ff5b1f;
          box-shadow: 0 0 0 3px rgba(255, 91, 31, 0.15);
        }

        .product-card, .service-card {
          background: #101010;
          border: 1px solid #232323;
          overflow: hidden;
          transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .product-card:hover, .service-card:hover {
          transform: translateY(-6px);
          border-color: rgba(255, 91, 31, 0.4);
          box-shadow: 0 18px 40px rgba(255, 91, 31, 0.12);
        }

        /* ---- scroll reveal ---- */
        [data-reveal] {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1);
        }
        [data-reveal].in-view {
          opacity: 1;
          transform: translateY(0);
        }

        /* ---- hero animations ---- */
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        .hero-robot-float { animation: floatY 5s ease-in-out infinite; }

        @keyframes twinkle {
          0%, 100% { opacity: 0.35; transform: scale(1) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.25) rotate(15deg); }
        }
        .twinkle-star { animation: twinkle 3.5s ease-in-out infinite; display: inline-block; }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255, 91, 31, 0.55); }
          70% { box-shadow: 0 0 0 12px rgba(255, 91, 31, 0); }
        }
        .pulse-badge { animation: pulseGlow 2.2s ease-out infinite; }

        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        #hero h1 { animation: fadeInDown 0.9s cubic-bezier(0.16,1,0.3,1) both; }
        #hero h1.hero-side-word:nth-of-type(1) { animation-delay: 0.15s; }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        #hero p { animation: fadeIn 1s ease 0.4s both; }

        /* cart / modal slide-in */
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.94); }
          to { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
        @media (max-width: 720px) {
          .hero-robot-row { flex-wrap: wrap !important; }
          .hero-side-word { font-size: clamp(30px, 10vw, 44px) !important; }
        }
        @media (max-width: 600px) {
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}