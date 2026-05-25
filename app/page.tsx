'use client'

import { useState, useEffect, useRef } from "react";

const palette = {
  bg: "#FAF8F5",
  bgAlt: "#F4F1EC",
  white: "#FFFFFF",
  charcoal: "#1C1917",
  charcoalLight: "#3D3935",
  stone: "#A8A099",
  stoneLight: "#D6D0C8",
  sage: "#6A8F7A",
  sageDark: "#4A6B58",
  sageLight: "#E8F0EB",
  sageXLight: "#F2F7F4",
  terracotta: "#C17B5C",
  terracottaLight: "#F5E8E0",
  warmGrey: "#E8E4DE",
};

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView] as const;
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

const docTypes = [
  { icon: "🩺", label: "Lékařská zpráva", date: "12. 5. 2025", shared: true },
  { icon: "💊", label: "Medikace", date: "8. 5. 2025", shared: true },
  { icon: "🏥", label: "Pojistná smlouva", date: "2. 5. 2025", shared: false },
  { icon: "📋", label: "Hodnocení péče", date: "28. 4. 2025", shared: true },
];

function DocumentVaultMockup() {
  const [activeDoc, setActiveDoc] = useState(0);
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <div style={{
      background: palette.white,
      borderRadius: 20,
      border: `1px solid ${palette.warmGrey}`,
      boxShadow: "0 4px 32px rgba(28,25,23,0.07)",
      overflow: "hidden",
      fontFamily: "'DM Sans', sans-serif",
      maxWidth: 480,
      width: "100%",
    }}>
      <div style={{ padding: "18px 20px", borderBottom: `1px solid ${palette.warmGrey}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 13, color: palette.stone, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 2 }}>Dokumenty péče</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: palette.charcoal }}>Marie Horáčková</div>
        </div>
        <div style={{ background: palette.sageLight, borderRadius: 20, padding: "4px 12px", fontSize: 12, color: palette.sageDark, fontWeight: 500 }}>
          4 dokumenty
        </div>
      </div>
      <div style={{ padding: "12px 16px" }}>
        {docTypes.map((doc, i) => (
          <div
            key={i}
            onClick={() => setActiveDoc(i)}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "10px 12px", borderRadius: 12, marginBottom: 4,
              cursor: "pointer",
              background: activeDoc === i ? palette.sageXLight : "transparent",
              border: activeDoc === i ? `1.5px solid ${palette.sageLight}` : "1.5px solid transparent",
              transition: "all 0.18s",
            }}
          >
            <span style={{ fontSize: 20 }}>{doc.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: palette.charcoal }}>{doc.label}</div>
              <div style={{ fontSize: 12, color: palette.stone }}>{doc.date}</div>
            </div>
            {doc.shared && (
              <div style={{ display: "flex", alignItems: "center", gap: 4, background: palette.sageLight, borderRadius: 8, padding: "2px 8px" }}>
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" fill={palette.sage} opacity="0.3"/><circle cx="6" cy="6" r="3" fill={palette.sage}/></svg>
                <span style={{ fontSize: 11, color: palette.sageDark }}>Sdíleno</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{ padding: "12px 16px", borderTop: `1px solid ${palette.warmGrey}` }}>
        <button
          onClick={() => setShareOpen(!shareOpen)}
          style={{
            width: "100%", padding: "12px", borderRadius: 12,
            background: shareOpen ? palette.sageDark : palette.sage,
            color: "#fff", fontWeight: 600, fontSize: 14,
            border: "none", cursor: "pointer",
            transition: "background 0.2s",
          }}
        >
          {shareOpen ? "✓ Přístup udělen" : "Sdílet s poskytovatelem péče →"}
        </button>
        {shareOpen && (
          <div style={{ marginTop: 12, padding: 12, background: palette.sageXLight, borderRadius: 12 }}>
            <div style={{ fontSize: 12, color: palette.sageDark, fontWeight: 500, marginBottom: 8 }}>Přístup udělen:</div>
            <div style={{ fontSize: 13, color: palette.charcoal, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ background: palette.sage, color: "#fff", borderRadius: "50%", width: 22, height: 22, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700 }}>SR</span>
              Senior Residence Praha
              <span style={{ marginLeft: "auto", fontSize: 11, color: palette.stone }}>do 14. 6. 2025</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProviderInboxMockup() {
  return (
    <div style={{
      background: palette.white,
      borderRadius: 20,
      border: `1px solid ${palette.warmGrey}`,
      boxShadow: "0 4px 32px rgba(28,25,23,0.07)",
      overflow: "hidden",
      fontFamily: "'DM Sans', sans-serif",
      maxWidth: 400,
      width: "100%",
    }}>
      <div style={{ padding: "16px 20px", borderBottom: `1px solid ${palette.warmGrey}`, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ background: palette.sage, borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700 }}>SR</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: palette.charcoal }}>Senior Residence Praha</div>
          <div style={{ fontSize: 12, color: palette.stone, display: "flex", alignItems: "center", gap: 4 }}>
            <svg width="10" height="10" viewBox="0 0 12 12"><circle cx="6" cy="6" r="5.5" fill={palette.sage} opacity="0.2"/><path d="M3.5 6L5.5 8L8.5 4.5" stroke={palette.sage} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Ověřený poskytovatel
          </div>
        </div>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ fontSize: 13, color: palette.stone, marginBottom: 10, fontWeight: 500 }}>Nové žádosti o péči</div>
        {[
          { name: "Marie Horáčková", docs: 3, urgent: true },
          { name: "František Dvořák", docs: 1, urgent: false },
        ].map((c, i) => (
          <div key={i} style={{
            background: i === 0 ? palette.sageXLight : palette.bgAlt,
            borderRadius: 12, padding: "12px 14px", marginBottom: 8,
            border: i === 0 ? `1.5px solid ${palette.sageLight}` : `1.5px solid ${palette.warmGrey}`,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: palette.charcoal }}>{c.name}</div>
              {c.urgent && <div style={{ fontSize: 11, color: palette.sageDark, background: palette.sageLight, borderRadius: 6, padding: "2px 8px", fontWeight: 500 }}>Nové</div>}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {(["🩺", "💊", "📋"] as string[]).slice(0, c.docs).map((ico: string, j: number) => (
                <div key={j} style={{ background: palette.white, borderRadius: 8, padding: "4px 10px", fontSize: 13, border: `1px solid ${palette.warmGrey}` }}>{ico}</div>
              ))}
            </div>
            {i === 0 && (
              <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                <button style={{ flex: 1, background: palette.sage, color: "#fff", border: "none", borderRadius: 8, padding: "8px 0", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Zobrazit</button>
                <button style={{ background: "transparent", border: `1.5px solid ${palette.stoneLight}`, borderRadius: 8, padding: "8px 14px", fontSize: 13, color: palette.stone, cursor: "pointer" }}>Odložit</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AuditLogMockup() {
  const events = [
    { time: "Dnes, 14:22", action: "Dokument zobrazen", actor: "Senior Residence Praha", icon: "👁" },
    { time: "Dnes, 11:05", action: "Přístup udělen", actor: "Jana Horáčková (dcera)", icon: "🔓" },
    { time: "12. 5., 09:31", action: "Dokument nahrán", actor: "Jana Horáčková", icon: "⬆" },
    { time: "12. 5., 09:30", action: "Profil vytvořen", actor: "Jana Horáčková", icon: "✦" },
  ];
  return (
    <div style={{
      background: palette.white,
      borderRadius: 20,
      border: `1px solid ${palette.warmGrey}`,
      boxShadow: "0 4px 32px rgba(28,25,23,0.07)",
      overflow: "hidden",
      fontFamily: "'DM Sans', sans-serif",
      maxWidth: 400,
      width: "100%",
    }}>
      <div style={{ padding: "16px 20px", borderBottom: `1px solid ${palette.warmGrey}` }}>
        <div style={{ fontSize: 13, color: palette.stone, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 2 }}>Záznamy přístupu</div>
        <div style={{ fontSize: 16, fontWeight: 600, color: palette.charcoal }}>Kdo viděl co a kdy</div>
      </div>
      <div style={{ padding: "12px 16px" }}>
        {events.map((e, i) => (
          <div key={i} style={{ display: "flex", gap: 12, paddingBottom: 14, position: "relative" }}>
            {i < events.length - 1 && (
              <div style={{ position: "absolute", left: 18, top: 32, bottom: 0, width: 1, background: palette.warmGrey }} />
            )}
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: palette.bgAlt, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0, zIndex: 1 }}>{e.icon}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: palette.charcoal }}>{e.action}</div>
              <div style={{ fontSize: 12, color: palette.stone }}>{e.actor}</div>
              <div style={{ fontSize: 11, color: palette.stoneLight, marginTop: 2 }}>{e.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChaosBubble({ text, style }: { text: string, style?: React.CSSProperties }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: 12,
      padding: "10px 14px",
      boxShadow: "0 2px 16px rgba(0,0,0,0.09)",
      fontSize: 13,
      color: palette.charcoalLight,
      border: `1px solid ${palette.warmGrey}`,
      fontFamily: "'DM Sans', sans-serif",
      ...style,
    }}>
      {text}
    </div>
  );
}

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const steps = [
    { num: "01", title: "Nahrajte dokumenty", desc: "Jednou. Bezpečně. Bez opakování.", icon: "⬆", color: palette.sageXLight, border: palette.sageLight },
    { num: "02", title: "Vyberte poskytovatele", desc: "Sdílejte jen s ověřenými partnery.", icon: "🏥", color: palette.terracottaLight, border: "#F0D4C4" },
    { num: "03", title: "Nastavte přístup", desc: "Časově omezený. Kdykoli odvolatelný.", icon: "🔒", color: "#EEF2F0", border: palette.sageLight },
    { num: "04", title: "Sledujte vše", desc: "Víte přesně, kdo co viděl a kdy.", icon: "👁", color: palette.bgAlt, border: palette.warmGrey },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: palette.bg, color: palette.charcoal, minHeight: "100vh" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${palette.bg}; }
        ::selection { background: ${palette.sageLight}; color: ${palette.charcoal}; }
        @media (max-width: 768px) {
          .hero-grid { flex-direction: column !important; }
          .two-col { flex-direction: column !important; }
          .hide-mobile { display: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 40px", height: 60,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrollY > 20 ? "rgba(250,248,245,0.95)" : "transparent",
        backdropFilter: scrollY > 20 ? "blur(12px)" : "none",
        borderBottom: scrollY > 20 ? `1px solid ${palette.warmGrey}` : "none",
        transition: "all 0.3s",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: palette.sage, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2C5.24 2 3 4.24 3 7c0 2.12 1.33 3.94 3.22 4.68L8 14l1.78-2.32C11.67 10.94 13 9.12 13 7c0-2.76-2.24-5-5-5z" fill="white" opacity="0.9"/></svg>
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.01em", color: palette.charcoal }}>SENIOR HOUSE</span>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: palette.stone, padding: "6px 14px" }}>Produkt</span>
          <span style={{ fontSize: 12, color: palette.stone, padding: "6px 14px" }}>Pro investory</span>
          <button style={{ background: palette.charcoal, color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Kontakt</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ paddingTop: 120, paddingBottom: 80, paddingLeft: "max(40px, 5vw)", paddingRight: "max(40px, 5vw)", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 60 }} className="hero-grid">
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: palette.sageXLight, borderRadius: 20, padding: "6px 14px", marginBottom: 28, border: `1px solid ${palette.sageLight}` }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: palette.sage }} />
              <span style={{ fontSize: 12, color: palette.sageDark, fontWeight: 500, letterSpacing: "0.04em" }}>Dokument Management</span>
            </div>
            <h1 style={{ fontFamily: "'Lora', Georgia, serif", fontSize: "clamp(38px, 5vw, 62px)", fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", color: palette.charcoal, marginBottom: 24 }}>
              Dokumenty<br />sdílené<br /><span style={{ color: palette.sage }}>bezpečně a jednoduše.</span>
            </h1>
            <p style={{ fontSize: "clamp(16px, 2vw, 19px)", color: palette.stone, lineHeight: 1.65, maxWidth: 480, marginBottom: 36 }}>
              Lékařské zprávy, pojistky, hodnocení péče. Jednou nahráno. Sdíleno jen s těmi, komu důvěřujete.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button style={{ background: palette.charcoal, color: "#fff", border: "none", borderRadius: 12, padding: "14px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 20px rgba(28,25,23,0.2)" }}>Začít →</button>
              <button style={{ background: "transparent", color: palette.charcoal, border: `1.5px solid ${palette.warmGrey}`, borderRadius: 12, padding: "14px 28px", fontSize: 15, fontWeight: 500, cursor: "pointer" }}>Prohlédnout demo</button>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 0, display: "flex", justifyContent: "center" }} className="hide-mobile">
            <div style={{ position: "relative", width: 420 }}>
              <div style={{ position: "absolute", top: -20, left: -20, width: 320, height: 320, borderRadius: "50%", background: palette.sageLight, opacity: 0.35, filter: "blur(60px)", pointerEvents: "none" }} />
              <DocumentVaultMockup />
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ background: palette.charcoal, padding: "28px max(40px, 5vw)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
          {[
            { n: "1 profil", l: "Jednou vyplníte, sdílíte všude" },
            { n: "0 e-mailů", l: "Žádné přílohy přes WhatsApp" },
            { n: "100%", l: "Přehled o tom, kdo má přístup" },
            { n: "GDPR", l: "Plný soulad s předpisy EU" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center", flex: 1, minWidth: 140 }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: "#fff", fontFamily: "'Lora', serif", letterSpacing: "-0.02em" }}>{s.n}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEM */}
      <section style={{ padding: "100px max(40px, 5vw)", background: palette.bgAlt }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ maxWidth: 560, marginBottom: 60 }}>
              <div style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: palette.terracotta, fontWeight: 600, marginBottom: 12 }}>Realita dnes</div>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: 20 }}>
                Dokumenty putují<br />přes WhatsApp.
              </h2>
              <p style={{ fontSize: 17, color: palette.stone, lineHeight: 1.65 }}>
                Každý měsíc rodiny posílají citlivé zdravotní dokumenty přes e-mail a chat. Opakují stejné informace znovu a znovu. Neví, kdo má co.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              <ChaosBubble text="📱 Posílám zprávu: lékařská zpráva od 3. března" style={{ transform: "rotate(-1.5deg)", flex: "1 1 220px" }} />
              <ChaosBubble text="📧 FWD: FWD: Re: Re: dokumenty mama.pdf" style={{ transform: "rotate(1deg)", flex: "1 1 260px", background: "#FFF9F7" }} />
              <ChaosBubble text="🖨️ Fyzická kopie odevzdána na recepci — ztracena?" style={{ transform: "rotate(-0.5deg)", flex: "1 1 240px" }} />
              <ChaosBubble text="📎 WhatsApp: sken pojistky (nečitelný)" style={{ transform: "rotate(1.5deg)", flex: "1 1 220px" }} />
              <ChaosBubble text="❓ Má poskytovatel péče naše dokumenty? Nevíme." style={{ transform: "rotate(-1deg)", flex: "1 1 300px", borderColor: palette.terracotta, color: palette.terracotta }} />
              <ChaosBubble text="🔁 Třetí domov žádá stejné dokumenty znovu" style={{ transform: "rotate(0.8deg)", flex: "1 1 260px" }} />
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div style={{ marginTop: 40, padding: "20px 24px", background: "#FFF5F2", borderRadius: 16, border: `1.5px solid #F5D8CE`, display: "flex", gap: 16, alignItems: "flex-start" }}>
              <span style={{ fontSize: 28 }}>😔</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: palette.charcoal, marginBottom: 4 }}>"Nevím, kdo má jaké dokumenty. Posílala jsem je všude dokola."</div>
                <div style={{ fontSize: 13, color: palette.stone }}>Jana, 52 let — hledala péči pro svou matku v Brně</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SOLUTION STEPS */}
      <section style={{ padding: "100px max(40px, 5vw)", background: palette.bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ maxWidth: 560, marginBottom: 60 }}>
              <div style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: palette.sage, fontWeight: 600, marginBottom: 12 }}>Řešení</div>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: 20 }}>
                Jednou nahráno.<br />Sdíleno bezpečně.
              </h2>
              <p style={{ fontSize: 17, color: palette.stone, lineHeight: 1.65 }}>
                Nahrát dokumenty jednou. Vybrat, kdo má přístup. Zjistit, kdy je někdo viděl. Odvolat přístup jedním kliknutím.
              </p>
            </div>
          </FadeIn>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ flex: "1 1 200px", background: step.color, borderRadius: 20, padding: "28px 24px", border: `1.5px solid ${step.border}` }}>
                  <div style={{ fontSize: 11, color: palette.stone, fontWeight: 600, letterSpacing: "0.08em", marginBottom: 12 }}>{step.num}</div>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{step.icon}</div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: palette.charcoal, marginBottom: 6 }}>{step.title}</div>
                  <div style={{ fontSize: 13, color: palette.stone, lineHeight: 1.55 }}>{step.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAMILY EXPERIENCE */}
      <section style={{ padding: "100px max(40px, 5vw)", background: palette.bgAlt }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ maxWidth: 560, marginBottom: 60 }}>
              <div style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: palette.sage, fontWeight: 600, marginBottom: 12 }}>Zkušenost rodiny</div>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: 20 }}>Přehled, ne chaos.</h2>
              <p style={{ fontSize: 17, color: palette.stone, lineHeight: 1.65 }}>
                Vědomí, že dokumenty jsou v pořádku, uložené a sdílené správně — to je pro rodinu nesmírná úleva ve stresové době.
              </p>
            </div>
          </FadeIn>
          <div style={{ display: "flex", gap: 40, alignItems: "flex-start", flexWrap: "wrap" }} className="two-col">
            <FadeIn delay={0.1}>
              <div style={{ flex: 1, minWidth: 280 }}><DocumentVaultMockup /></div>
            </FadeIn>
            <div style={{ flex: 1, minWidth: 280 }}>
              {[
                { icon: "📤", title: "Jednoduché nahrávání", desc: "Přetáhněte soubor nebo vyfotografujte dokument telefonem." },
                { icon: "👥", title: "Kontrola přístupu", desc: "Vyberte, kdo vidí které dokumenty. Lékař vidí jiné věci než pečovatel." },
                { icon: "⏱", title: "Automatické vypršení", desc: "Přístup automaticky vyprší. Nemusíte na nic myslet." },
                { icon: "🔔", title: "Přehledné notifikace", desc: "Dostanete zprávu, když někdo dokument zobrazí nebo si vyžádá nový." },
              ].map((item, i) => (
                <FadeIn key={i} delay={0.1 + i * 0.08}>
                  <div style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "16px 0", borderBottom: i < 3 ? `1px solid ${palette.warmGrey}` : "none" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: palette.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0, border: `1px solid ${palette.warmGrey}` }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 600, color: palette.charcoal, marginBottom: 4 }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: palette.stone, lineHeight: 1.55 }}>{item.desc}</div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROVIDER EXPERIENCE */}
      <section style={{ padding: "100px max(40px, 5vw)", background: palette.bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ maxWidth: 560, marginBottom: 60 }}>
              <div style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: palette.sage, fontWeight: 600, marginBottom: 12 }}>Zkušenost poskytovatele</div>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: 20 }}>Pro přetížené<br />poskytovatele.</h2>
              <p style={{ fontSize: 17, color: palette.stone, lineHeight: 1.65 }}>
                Poskytovatelé nemají čas na složité systémy. Dostanou přesně to, co potřebují — přehledně, bezpečně.
              </p>
            </div>
          </FadeIn>
          <div style={{ display: "flex", gap: 40, alignItems: "flex-start", flexWrap: "wrap" }} className="two-col">
            <div style={{ flex: 1, minWidth: 280 }}>
              {[
                { icon: "📥", title: "Doručení bez e-mailu", desc: "Dokumenty přijdou přímo do zabezpečeného portálu." },
                { icon: "✅", title: "Checklist příjmu klienta", desc: "Automatický přehled: které dokumenty jsou k dispozici, které chybí." },
                { icon: "🏷", title: "Ověřený profil", desc: "Rodiny vidí ověřovací odznak. Budujete si důvěru ještě před prvním kontaktem." },
                { icon: "📊", title: "Přehled nových žádostí", desc: "Jednoduché rozhraní pro správu příchozích žádostí o péči." },
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.08}>
                  <div style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "16px 0", borderBottom: i < 3 ? `1px solid ${palette.warmGrey}` : "none" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: palette.sageXLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0, border: `1px solid ${palette.sageLight}` }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 600, color: palette.charcoal, marginBottom: 4 }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: palette.stone, lineHeight: 1.55 }}>{item.desc}</div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
            <FadeIn delay={0.2}>
              <div style={{ flex: 1, minWidth: 280 }}><ProviderInboxMockup /></div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TRUST & PRIVACY */}
      <section style={{ padding: "100px max(40px, 5vw)", background: palette.charcoal, color: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ maxWidth: 560, marginBottom: 60 }}>
              <div style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.4)", fontWeight: 600, marginBottom: 12 }}>Bezpečnost</div>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: 20, color: "#fff" }}>
                Bezpečnost nemusí<br /><span style={{ color: palette.sage }}>vypadat stresujícně.</span>
              </h2>
              <p style={{ fontSize: 17, color: "rgba(255,255,255,0.55)", lineHeight: 1.65 }}>
                Jako moderní bankovní aplikace. Víte, že je to bezpečné, aniž byste se museli starat o detaily.
              </p>
            </div>
          </FadeIn>
          <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }} className="two-col">
            <div style={{ flex: 1, minWidth: 280, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { icon: "🔐", label: "End-to-end šifrování", sub: "Dokumenty jsou šifrovány v přenosu i uložení." },
                { icon: "✅", label: "Ověření poskytovatele", sub: "Přístup mají jen prověřené organizace." },
                { icon: "📋", label: "Záznam přístupu", sub: "Každé zobrazení dokumentu je zaznamenáno." },
                { icon: "🇪🇺", label: "Soulad s GDPR", sub: "Navrženo pro evropské datové standardy." },
                { icon: "⏱", label: "Dočasný přístup", sub: "Přístup automaticky vyprší nebo ho kdykoli odvoláte." },
                { icon: "🚫", label: "Bez třetích stran", sub: "Vaše data neprodáváme a nesdílíme." },
              ].map((badge, i) => (
                <FadeIn key={i} delay={i * 0.06}>
                  <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "18px 16px", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ fontSize: 20, marginBottom: 8 }}>{badge.icon}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", marginBottom: 4 }}>{badge.label}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.5 }}>{badge.sub}</div>
                  </div>
                </FadeIn>
              ))}
            </div>
            <FadeIn delay={0.3}>
              <div style={{ flex: 1, minWidth: 280 }}><AuditLogMockup /></div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section style={{ padding: "100px max(40px, 5vw)", background: palette.bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ maxWidth: 600, marginBottom: 60 }}>
              <div style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: palette.sage, fontWeight: 600, marginBottom: 12 }}>Vize</div>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: 20 }}>
                Infrastruktura<br />pro péči o stáří.
              </h2>
              <p style={{ fontSize: 17, color: palette.stone, lineHeight: 1.65 }}>
                Sdílení dokumentů je první vrstvou. SENIOR HOUSE propojí rodiny, poskytovatele, lékaře, pojišťovny a finanční instituce do jednoho koordinovaného ekosystému.
              </p>
            </div>
          </FadeIn>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {[
              { phase: "Dnes", title: "Bezpečné dokumenty", desc: "Jedna bezpečná schránka. Sdíleno jen s těmi, komu věříte.", active: true },
              { phase: "2025–2026", title: "Koordinace péče", desc: "Propojení rodiny, lékařů a pečovatelů v jednom prostředí.", active: false },
              { phase: "2026+", title: "Finanční koordinace", desc: "Příspěvky, pojišťovny a financování na jednom místě.", active: false },
              { phase: "Vize", title: "Operační systém péče", desc: "Trusted infrastructure vrstva pro stárnoucí Evropu.", active: false },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ flex: "1 1 200px", borderRadius: 20, padding: "28px 24px", background: item.active ? palette.charcoal : palette.white, border: `1.5px solid ${item.active ? palette.charcoal : palette.warmGrey}`, position: "relative" as const }}>
                  <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", color: item.active ? "rgba(255,255,255,0.4)" : palette.stone, marginBottom: 12 }}>{item.phase}</div>
                  <div style={{ fontSize: 17, fontWeight: 600, color: item.active ? "#fff" : palette.charcoal, marginBottom: 8 }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: item.active ? "rgba(255,255,255,0.55)" : palette.stone, lineHeight: 1.6 }}>{item.desc}</div>
                  {item.active && <div style={{ position: "absolute", top: 20, right: 20, width: 8, height: 8, borderRadius: "50%", background: palette.sage }} />}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "100px max(40px, 5vw)", background: `linear-gradient(135deg, ${palette.sageXLight} 0%, ${palette.bgAlt} 100%)`, borderTop: `1px solid ${palette.warmGrey}` }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" as const }}>
          <FadeIn>
            <div style={{ fontFamily: "'Lora', serif", fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 20, color: palette.charcoal }}>
              Péče si zaslouží<br /><span style={{ color: palette.sage }}>lepší infrastrukturu.</span>
            </div>
            <p style={{ fontSize: 18, color: palette.stone, lineHeight: 1.65, marginBottom: 40 }}>
              SENIOR HOUSE buduje vrstvu důvěry mezi rodinami, poskytovateli péče a zdravotním systémem v Evropě.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button style={{ background: palette.charcoal, color: "#fff", border: "none", borderRadius: 12, padding: "16px 32px", fontSize: 15, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 20px rgba(28,25,23,0.2)" }}>Mluvit s týmem</button>
              <button style={{ background: "transparent", color: palette.charcoal, border: `1.5px solid ${palette.stoneLight}`, borderRadius: 12, padding: "16px 32px", fontSize: 15, fontWeight: 500, cursor: "pointer" }}>Stáhnout pitch deck</button>
            </div>
            <div style={{ marginTop: 48, display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
              {["Investor Deck", "Provider Partnership", "Family Access"].map((tag, i) => (
                <div key={i} style={{ fontSize: 13, color: palette.stone, display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: palette.sage }} />
                  {tag}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: palette.charcoal, padding: "32px max(40px, 5vw)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: 6, background: palette.sage, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M8 2C5.24 2 3 4.24 3 7c0 2.12 1.33 3.94 3.22 4.68L8 14l1.78-2.32C11.67 10.94 13 9.12 13 7c0-2.76-2.24-5-5-5z" fill="white" opacity="0.9"/></svg>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>SENIOR HOUSE</span>
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>© 2025 Senior House · Budujeme infrastrukturu pro péči o stáří v Evropě</div>
          <div style={{ display: "flex", gap: 16 }}>
            {["GDPR", "Privacy", "Contact"].map((l, i) => (
              <span key={i} style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", cursor: "pointer" }}>{l}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
