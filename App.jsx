import { useState, useEffect, useRef } from "react";

const services = [
  {
    icon: "🖨️",
    fontFamily: "poppins",
    title: "3D Printing",
    desc: "Models, parts, enclosures, prototypes — we print it all with precision.",
    color: "#a855f7",
  },
  {
    icon: "🎓",
    fontFamily: "poppins",
    title: "Final Year Projects",
    desc: "Complete guidance from concept to working prototype with documentation.",
    color: "#6d28d9",
  },
  {
    icon: "🔧",
    fontFamily: "poppins",
    title: "Hardware + Software",
    desc: "Full-stack integration — from microcontrollers to mobile/web dashboards.",
    color: "#8b5cf6",
  },
  {
    icon: "🛠️",
    fontFamily: "poppins",
    title: "Custom Project Builds",
    desc: "Any idea, any complexity. We scope it, build it, deliver it.",
    color: "#9333ea",
  },
  {
    icon: "📐",
    title: "CAD & PCB Design",
    fontFamily: "poppins",
    desc: "Professional mechanical drawings and custom PCB layouts for your product.",
    color: "#7e22ce",
  },
];

const steps = [
  { num: "01", label: "Submit Your Idea", desc: "Tell us what you want to build — no tech knowledge needed." },
  { num: "02", label: "Get a Quote", desc: "We scope the work and give you transparent, student-friendly pricing." },
  { num: "03", label: "We Build It", desc: "Fast turnaround in 2–5 days with regular updates." },
  { num: "04", label: "You Deliver", desc: "Walk into your presentation or demo with a working prototype." },
];

function ServiceRequestModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", phone: "", college: "", idea: "", deadline: "", budget: "", service: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
      zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem",
    }}>
      <div style={{
        background: "linear-gradient(135deg, #0f0a1e 0%, #1a0f35 100%)",
        border: "1px solid rgba(168,85,247,0.4)",
        borderRadius: "20px", padding: "2.5rem", maxWidth: "520px", width: "100%",
        boxShadow: "0 0 60px rgba(168,85,247,0.2), 0 0 120px rgba(168,85,247,0.05)",
        position: "relative",
      }}>
        <button onClick={onClose} style={{
          position: "absolute", top: "1.2rem", right: "1.5rem",
          background: "none", border: "none", color: "#a855f7", fontSize: "1.5rem", cursor: "pointer",
        }}>✕</button>

        {!submitted ? (
          <>
            <div style={{ marginBottom: "2rem" }}>
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
                {[1, 2, 3].map((s) => (
                  <div key={s} style={{
                    flex: 1, height: "3px", borderRadius: "2px",
                    background: s <= step ? "#a855f7" : "rgba(255,255,255,0.1)",
                    transition: "background 0.3s",
                  }} />
                ))}
              </div>
              <p style={{ color: "#a855f7", fontSize: "0.75rem", fontFamily: "monospace", letterSpacing: "0.15em", marginBottom: "0.5rem" }}>
                STEP {step} OF 3
              </p>
              <h2 style={{ color: "#fff", fontSize: "1.6rem", fontFamily: "poppins", fontWeight: 800, margin: 0 }}>
                {step === 1 ? "Who are you?" : step === 2 ? "What's the idea?" : "Timeline & Budget"}
              </h2>
            </div>

            {step === 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <Input label="Full Name" value={form.name} onChange={v => update("name", v)} placeholder="Your Name"/>
                <Input label="WhatsApp Number" value={form.phone} onChange={v => update("phone", v)} placeholder="+910000000" />
                <Input label="College / University" value={form.college} onChange={v => update("college", v)} placeholder="College Name, Place" />
              </div>
            )}
            {step === 2 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={{ color: "#a0a0b0", fontSize: "0.8rem", letterSpacing: "0.1em", display: "block", marginBottom: "0.4rem" }}>SERVICE TYPE</label>
                  <select value={form.service} onChange={e => update("service", e.target.value)} style={inputStyle}>
                    <option value="">Select a service...</option>
                    <option>3D Printing</option>
                    <option>Electronics & IoT</option>
                    <option>Final Year Project</option>
                    <option>Hardware + Software Integration</option>
                    <option>Custom Project Build</option>
                    <option>CAD & PCB Design</option>
                  </select>
                </div>
                <div>
                  <label style={{ color: "#a0a0b0", fontSize: "0.8rem", letterSpacing: "0.1em", display: "block", marginBottom: "0.4rem" }}>DESCRIBE YOUR IDEA</label>
                  <textarea value={form.idea} onChange={e => update("idea", e.target.value)}
                    placeholder="I want to build a smart irrigation system that uses soil sensors and sends alerts on WhatsApp..."
                    rows={4} style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }} />
                </div>
              </div>
            )}
            {step === 3 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <Input label="Project Deadline" value={form.deadline} onChange={v => update("deadline", v)} placeholder="e.g. May 15, 2026 (exam date)" />
                <div>
                  <label style={{ color: "#a0a0b0", fontSize: "0.8rem", letterSpacing: "0.1em", display: "block", marginBottom: "0.4rem" }}>BUDGET RANGE</label>
                  <select value={form.budget} onChange={e => update("budget", e.target.value)} style={inputStyle}>
                    <option value="">Select range...</option>
                    <option>₹500 – ₹2,000</option>
                    <option>₹2,000 – ₹5,000</option>
                    <option>₹5,000 – ₹10,000</option>
                    <option>₹10,000 – ₹20,000</option>
                    <option>₹20,000+</option>
                  </select>
                </div>
                <div style={{
                  background: "rgba(168,85,247,0.08)", border: "1px solid rgba(168,85,247,0.2)",
                  borderRadius: "10px", padding: "1rem", marginTop: "0.5rem",
                }}>
                  <p style={{ color: "#c4b5fd", fontSize: "0.85rem", margin: 0, lineHeight: 1.6 }}>
                    After submitting, we'll WhatsApp you within <strong>2 hours</strong> with a detailed quote and timeline.
                  </p>
                </div>
              </div>
            )}

            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
              {step > 1 && (
                <button onClick={() => setStep(s => s - 1)} style={{
                  flex: 1, padding: "0.9rem", borderRadius: "10px",
                  border: "1px solid rgba(168,85,247,0.4)", background: "transparent",
                  color: "#a855f7", fontFamily: "'Syne', sans-serif", fontWeight: 700,
                  cursor: "pointer", fontSize: "0.95rem",
                }}>← Back</button>
              )}
              <button onClick={() => step < 3 ? setStep(s => s + 1) : handleSubmit()} style={{
                flex: 2, padding: "0.9rem", borderRadius: "10px",
                background: "linear-gradient(135deg, #a855f7, #7c3aed)",
                border: "none", color: "#fff", fontFamily: "'Syne', sans-serif",
                fontWeight: 800, cursor: "pointer", fontSize: "1rem",
                boxShadow: "0 4px 20px rgba(168,85,247,0.4)",
              }}>
                {step < 3 ? "Continue →" : " Submit Request"}
              </button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}></div>
            <h2 style={{ color: "#fff", fontFamily: "'Syne', sans-serif", fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.5rem" }}>
              Request Received!
            </h2>
            <p style={{ color: "#c4b5fd", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              Hey <strong>{form.name || "there"}</strong>! We've got your project idea. Expect a WhatsApp message from us within <strong>2 hours</strong> with a quote and next steps.
            </p>
            <p style={{ color: "#7c3aed", fontFamily: "monospace", fontSize: "0.9rem" }}>
             
            </p>
            <button onClick={onClose} style={{
              marginTop: "1.5rem", padding: "0.8rem 2rem", borderRadius: "10px",
              background: "linear-gradient(135deg, #a855f7, #7c3aed)",
              border: "none", color: "#fff", fontFamily: "'Syne', sans-serif",
              fontWeight: 700, cursor: "pointer", fontSize: "0.95rem",
            }}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "0.8rem 1rem", borderRadius: "10px",
  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(168,85,247,0.25)",
  color: "#fff", fontSize: "0.95rem", outline: "none", boxSizing: "border-box",
  fontFamily: "'DM Sans', sans-serif",
};

function Input({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label style={{ color: "#a0a0b0", fontSize: "0.8rem", letterSpacing: "0.1em", display: "block", marginBottom: "0.4rem" }}>
        {label.toUpperCase()}
      </label>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={inputStyle} />
    </div>
  );
}

export default function TinyWiresBuildLab() {
  const [modalOpen, setModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState({});
  const refs = useRef({});

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=Space+Mono&display=swap";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setVisible(v => ({ ...v, [e.target.dataset.id]: true }));
      });
    }, { threshold: 0.15 });
    Object.values(refs.current).forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const observe = (id) => (el) => {
    refs.current[id] = el;
    if (el) el.dataset.id = id;
  };

  const fadeIn = (id, delay = 0) => ({
    opacity: visible[id] ? 1 : 0,
    transform: visible[id] ? "translateY(0)" : "translateY(30px)",
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  });

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#07041a", color: "#fff", overflowX: "hidden" }}>
      {/* Noise overlay */}
      <div style={{
        position: "fixed", inset: 0, opacity: 0.025, pointerEvents: "none", zIndex: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: scrolled ? "1rem 3rem" : "1.5rem 3rem",
        background: scrolled ? "rgba(7,4,26,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(168,85,247,0.15)" : "none",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        transition: "all 0.3s ease",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <div style={{
            width: "36px", height: "36px",
            background: "linear-gradient(135deg, #a855f7, #7c3aed)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1.1rem", boxShadow: "0 0 20px rgba(168,85,247,0.5)",
          }}></div>
          <div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.05rem", color: "#7c3aed" }}>TinyWires</span>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 400, fontSize: "1.05rem", color: "#a855f7" }}> BuildLab</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
          {["Services", "How It Works", "Why Us"].map(item => (
            <a key={item} href={`#${item.toLowerCase().replace(/ /g, "-")}`} style={{
              color: "#a0a0b0", textDecoration: "none", fontSize: "0.9rem",
              transition: "color 0.2s",
              onMouseEnter: e => e.target.style.color = "#fff",
            }}>{item}</a>
          ))}
          <button onClick={() => setModalOpen(true)} style={{
            padding: "0.6rem 1.4rem", borderRadius: "8px",
            background: "linear-gradient(135deg, #a855f7, #7c3aed)",
            border: "none", color: "#fff", fontFamily: "poppins",
            fontWeight: 700, cursor: "pointer", fontSize: "0.9rem",
            boxShadow: "0 4px 15px rgba(168,85,247,0.35)",
          }}>Request Service</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center",
        padding: "8rem 2rem 4rem", position: "relative", overflow: "hidden",
      }}>
        {/* Glow blobs */}
        <div style={{
          position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
          width: "600px", height: "600px",
          background: "radial-gradient(ellipse, rgba(124,58,237,0.25) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "10%", left: "10%",
          width: "300px", height: "300px",
          background: "radial-gradient(ellipse, rgba(168,85,247,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <h1 style={{
          color: "#fdf6e3",
          fontFamily: "poppins", fontWeight: 800,
          fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: 1.1,
          margin: "0 0 1.5rem", maxWidth: "900px",
          animation: "fadeUp 0.9s ease 0.1s both",
        }}>
          Got an Idea?<br />
          <span style={{ color: "#a855f7" }}>We'll Build It</span> for You.
        </h1>

        <p style={{
          color: "#9090a8", fontSize: "clamp(1rem, 2vw, 1.2rem)", maxWidth: "560px",
          lineHeight: 1.8, margin: "0 auto 3rem",
          animation: "fadeUp 0.9s ease 0.2s both",
        }}>
          From 3D printing to IoT systems — we turn your project concepts into working prototypes. Fast turnaround, student-friendly pricing, full support.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", animation: "fadeUp 0.9s ease 0.3s both" }}>
          <button onClick={() => setModalOpen(true)} style={{
            padding: "1rem 2.5rem", borderRadius: "12px",
            background: "linear-gradient(135deg, #a855f7, #6d28d9)",
            border: "none", color: "#fff", fontFamily: "poppins",
            fontWeight: 800, cursor: "pointer", fontSize: "1.05rem",
            boxShadow: "0 8px 30px rgba(168,85,247,0.45)",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 12px 40px rgba(168,85,247,0.6)"; }}
            onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = "0 8px 30px rgba(168,85,247,0.45)"; }}
          >
            Submit Your Project Idea
          </button>
          <a href="#services" style={{
            padding: "1rem 2rem", borderRadius: "12px",
            border: "1px solid rgba(168,85,247,0.35)", color: "#c4b5fd",
            textDecoration: "none", fontFamily: "'Syne', sans-serif",
            fontWeight: 600, fontSize: "1rem", display: "inline-flex", alignItems: "center", gap: "0.5rem",
          }}>
            See Services ↓
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: "3rem", marginTop: "5rem", flexWrap: "wrap", justifyContent: "center",fontFamily: "poppins",
          animation: "fadeUp 0.9s ease 0.5s both",
        }}>
          {[["2-5 Days", "Turnaround"], ["100+", "Projects Done"], ["₹500+", "Starting Price"], ["24/7", "WhatsApp Support"]].map(([val, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.8rem", color: "#fff" }}>{val}</div>
              <div style={{ color: "#6060788", fontSize: "0.8rem", color: "#7070888", letterSpacing: "0.1em" }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "6rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div ref={observe("services-title")} style={{ textAlign: "center", marginBottom: "4rem", ...fadeIn("services-title") }}>
          <p style={{ color: "#a855f7", fontFamily: "monospace", letterSpacing: "0.15em", fontSize: "0.8rem", marginBottom: "0.75rem" }}>
            WHAT WE DO
          </p>
          <h2 style={{ color: "#fdf6e3",fontFamily: "poppins text-semibold", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)", margin: 0 }}>
            We Help With
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
          {services.map((s, i) => (
            <div key={s.title} ref={observe(`svc-${i}`)} style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(168,85,247,0.04) 100%)",
              border: "1px solid rgba(168,85,247,0.15)",
              borderRadius: "16px", padding: "2rem",
              transition: "all 0.4s ease",
              cursor: "default",
              ...fadeIn(`svc-${i}`, i * 0.08),
            }}
              onMouseEnter={e => {
                e.currentTarget.style.border = "1px solid rgba(168,85,247,0.5)";
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(168,85,247,0.08) 0%, rgba(109,40,217,0.06) 100%)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.border = "1px solid rgba(168,85,247,0.15)";
                e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(168,85,247,0.04) 100%)";
                e.currentTarget.style.transform = "";
              }}
            >
              <div style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>{s.icon}</div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.15rem", margin: "0 0 0.6rem", color: "#fff" }}>{s.title}</h3>
              <p style={{ color: "#8080988", color: "#808098", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <button onClick={() => setModalOpen(true)} style={{
            padding: "1rem 2.5rem", borderRadius: "12px",
            background: "linear-gradient(135deg, #a855f7, #6d28d9)",
            border: "none", color: "#fff", fontFamily: "poppins text-semibold",
            fontWeight: 800, cursor: "pointer", fontSize: "1rem",
            boxShadow: "0 6px 25px rgba(168,85,247,0.4)",
          }}>
            Request a Service →
          </button>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ padding: "6rem 2rem", background: "rgba(168,85,247,0.03)", borderTop: "1px solid rgba(168,85,247,0.08)", borderBottom: "1px solid rgba(168,85,247,0.08)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div ref={observe("how-title")} style={{ textAlign: "center", marginBottom: "4rem", ...fadeIn("how-title") }}>
            <p style={{ color: "#a855f7", fontFamily: "monospace", letterSpacing: "0.15em", fontSize: "0.8rem", marginBottom: "0.75rem" }}>THE PROCESS</p>
            <h2 style={{color: "#fdf6e3", fontFamily: "poppins text-semibold", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)", margin: 0 }}>
              How It Works
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {steps.map((step, i) => (
              <div key={step.num} ref={observe(`step-${i}`)} style={{
                display: "flex", gap: "2rem", alignItems: "flex-start",
                ...fadeIn(`step-${i}`, i * 0.12),
              }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{
                    width: "56px", height: "56px", borderRadius: "50%",
                    background: "linear-gradient(135deg, #a855f7, #6d28d9)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: "0.85rem",
                    flexShrink: 0, boxShadow: "0 0 25px rgba(168,85,247,0.4)",
                  }}>{step.num}</div>
                  {i < steps.length - 1 && (
                    <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, rgba(168,85,247,0.5), transparent)", margin: "0.5rem 0" }} />
                  )}
                </div>
                <div style={{ paddingTop: "0.75rem", paddingBottom: i < steps.length - 1 ? "1rem" : 0 }}>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.15rem", margin: "0 0 0.4rem" }}>{step.label}</h3>
                  <p style={{ color: "#808098", fontSize: "0.95rem", lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why-us" style={{ padding: "6rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={observe("why-title")} style={{ textAlign: "center", marginBottom: "4rem", ...fadeIn("why-title") }}>
          <p style={{ color: "#fdf6e3", fontFamily: "monospace", letterSpacing: "0.15em", fontSize: "0.8rem", marginBottom: "0.75rem" }}>WHY CHOOSE US</p>
          <h2 style={{ color: "#fdf6e3",fontFamily: "poppins text-semibold", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)", margin: 0 }}>
            Built for Students, by Builders
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
          {[
            { icon: "⚡", title: "Fast Turnaround", desc: "Most projects done in 2–5 days. We respect your deadlines." },
            { icon: "💰", title: "Student Pricing", desc: "Transparent, affordable rates starting at ₹500. No hidden costs." },
            { icon: "🤝", title: "Full Guidance", desc: "We don't just build — we explain, so you understand your own project." },
            { icon: "📱", title: "WhatsApp Support", desc: "Direct line to our team. Get updates and ask questions anytime." },
          ].map((item, i) => (
            <div key={item.title} ref={observe(`why-${i}`)} style={{
              textAlign: "center", padding: "2rem 1.5rem",
              background: "rgba(168,85,247,0.04)", border: "1px solid rgba(168,85,247,0.12)",
              borderRadius: "16px",
              ...fadeIn(`why-${i}`, i * 0.1),
            }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{item.icon}</div>
              <h3 style={{ fontFamily: "poppins", fontWeight: 700, fontSize: "1.05rem", margin: "0 0 0.6rem" }}>{item.title}</h3>
              <p style={{ color: "#808098", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "5rem 2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(168,85,247,0.08) 100%)",
          borderTop: "1px solid rgba(168,85,247,0.15)", borderBottom: "1px solid rgba(168,85,247,0.15)",
        }} />
        <div style={{ position: "relative" }}>
          <h2 style={{ color: "#fdf6e3",fontFamily: "poppins text-semibold" , fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.5rem)", margin: "0 0 1rem" }}>
            Have an Idea or Project?
          </h2>
          <button onClick={() => setModalOpen(true)} style={{
            padding: "1.1rem 3rem", borderRadius: "12px",
            background: "linear-gradient(135deg, #a855f7, #6d28d9)",
            border: "none", color: "#fff", fontFamily: "poppins",
            fontWeight: 800, cursor: "pointer", fontSize: "1.1rem",
            boxShadow: "0 8px 35px rgba(168,85,247,0.5)",
          }}>
            Submit a Service Request
          </button>
          <p style={{ color: "#504060", fontFamily: "monospace", fontSize: "0.8rem", marginTop: "1.5rem" }}>
            +91 79 7346 9192 · Limited slots available
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "2.5rem 3rem", borderTop: "1px solid rgba(168,85,247,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.95rem" }}>TinyWires <span style={{ color: "#a855f7" }}>BuildLab</span></span>
        </div>
      </footer>

      {/* Modal */}
      {modalOpen && <ServiceRequestModal onClose={() => setModalOpen(false)} />}

      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(25px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeDown { from { opacity: 0; transform: translateY(-15px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        select option { background: #1a0f35; color: #fff; }
      `}</style>
    </div>
  );
}
