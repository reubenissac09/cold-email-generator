import { useState } from "react";

const INDUSTRIES = [
  "Restaurant & Food", "E-commerce", "Real Estate", "Fitness & Wellness",
  "Healthcare", "Legal Services", "Fashion & Retail", "Tech Startup",
  "Education", "Beauty & Salon", "Home Services", "Finance",
  "Car Dealership", "Café",
];

const PAIN_POINTS = [
  "Low engagement on posts",
  "Not getting leads from social",
  "Inconsistent posting",
  "No clear brand voice",
  "Competitors outperforming them",
  "Just launched / new business",
];

const TONES = ["Professional", "Friendly & Casual", "Bold & Direct", "Consultative"];

const PLATFORMS = ["Instagram", "Facebook", "TikTok", "LinkedIn", "X (Twitter)", "Pinterest"];

export default function ColdEmailGenerator() {
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    industry: "",
    painPoints: [],
    platforms: [],
    tone: "Professional",
    yourName: "",
    agencyName: "",
    calendlyLink: "",
    caseStudyStat: "",
  });
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("form");

  const toggle = (key, val) => {
    setForm(f => ({
      ...f,
      [key]: f[key].includes(val) ? f[key].filter(x => x !== val) : [...f[key], val],
    }));
  };

  const generateEmail = async () => {
    if (!form.businessName || !form.industry || !form.yourName || !form.agencyName) {
      alert("Please fill in at least: Business Name, Industry, Your Name, and Agency Name.");
      return;
    }
    setLoading(true);
    setActiveTab("email");

    const prompt = `You are a world-class copywriter specializing in cold outreach for social media marketing agencies.

Write a cold email for the following prospect:
- Business Name: ${form.businessName}
- Owner/Contact Name: ${form.ownerName || "there"}
- Industry: ${form.industry}
- Pain Points / Triggers: ${form.painPoints.length ? form.painPoints.join(", ") : "general social media growth"}
- Target Platforms: ${form.platforms.length ? form.platforms.join(", ") : "social media in general"}
- Tone: ${form.tone}
- From: ${form.yourName} at ${form.agencyName}
${form.caseStudyStat ? `- Include this proof/stat naturally: "${form.caseStudyStat}"` : ""}
${form.calendlyLink ? `- Include this booking link: ${form.calendlyLink}` : "- End with a soft CTA to reply or schedule a call"}

Rules:
1. Subject line must be curiosity-driven, under 8 words, no spammy words
2. Opening line must be hyper-personalized to their industry/pain point — NOT "I hope this email finds you well"
3. Body: 3-4 short paragraphs max. Mobile-friendly. No fluff.
4. One clear CTA only
5. Keep total email under 180 words
6. Make it sound human, not robotic

Format your response EXACTLY like this:
SUBJECT: [subject line here]

[email body here]`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await response.json();
      const text = data.content?.map(b => b.text || "").join("\n") || "Error generating email.";
      setEmail(text);
    } catch (e) {
      setEmail("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setEmail("");
    setActiveTab("form");
  };

  const subjectLine = email.match(/SUBJECT:\s*(.+)/)?.[1] || "";
  const emailBody = email.replace(/SUBJECT:\s*.+\n+/, "").trim();

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#f0ece3",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid #2a2a2a",
        padding: "28px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#0d0d0d",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: 36, height: 36,
            background: "linear-gradient(135deg, #e8c97e, #c9973a)",
            borderRadius: "6px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18,
          }}>✉</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: "bold", letterSpacing: "0.02em", color: "#f0ece3" }}>
              Cold Mail Studio
            </div>
            <div style={{ fontSize: 11, color: "#666", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "monospace" }}>
              For Social Media Agencies
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["form", "email"].map(tab => (
            <button key={tab} onClick={() => tab === "email" && email ? setActiveTab(tab) : setActiveTab("form")} style={{
              padding: "7px 18px",
              borderRadius: 6,
              border: "1px solid",
              borderColor: activeTab === tab ? "#e8c97e" : "#2a2a2a",
              background: activeTab === tab ? "#e8c97e15" : "transparent",
              color: activeTab === tab ? "#e8c97e" : "#555",
              cursor: "pointer",
              fontSize: 13,
              fontFamily: "monospace",
              textTransform: "capitalize",
              letterSpacing: "0.06em",
            }}>
              {tab === "form" ? "⚙ Configure" : "✉ Preview"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 780, margin: "0 auto", padding: "40px 24px 80px" }}>

        {activeTab === "form" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>

            {/* Section: Prospect Info */}
            <Section label="01" title="Prospect Details">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Field label="Business Name *" value={form.businessName}
                  onChange={v => setForm(f => ({ ...f, businessName: v }))} placeholder="e.g. Bella's Bakery" />
                <Field label="Owner / Contact Name" value={form.ownerName}
                  onChange={v => setForm(f => ({ ...f, ownerName: v }))} placeholder="e.g. Jessica" />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ fontSize: 12, color: "#888", marginBottom: 10, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "monospace" }}>Industry *</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {INDUSTRIES.map(i => (
                    <Chip key={i} label={i} active={form.industry === i}
                      onClick={() => setForm(f => ({ ...f, industry: f.industry === i ? "" : i }))} />
                  ))}
                </div>
              </div>
            </Section>

            {/* Section: Pain Points */}
            <Section label="02" title="Pain Points to Target">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {PAIN_POINTS.map(p => (
                  <Chip key={p} label={p} active={form.painPoints.includes(p)}
                    onClick={() => toggle("painPoints", p)} multi />
                ))}
              </div>
            </Section>

            {/* Section: Platforms */}
            <Section label="03" title="Platforms to Mention">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {PLATFORMS.map(p => (
                  <Chip key={p} label={p} active={form.platforms.includes(p)}
                    onClick={() => toggle("platforms", p)} multi />
                ))}
              </div>
            </Section>

            {/* Section: Your Agency */}
            <Section label="04" title="Your Agency Info">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Field label="Your Name *" value={form.yourName}
                  onChange={v => setForm(f => ({ ...f, yourName: v }))} placeholder="e.g. Marcus" />
                <Field label="Agency Name *" value={form.agencyName}
                  onChange={v => setForm(f => ({ ...f, agencyName: v }))} placeholder="e.g. Apex Social Co." />
                <Field label="Booking Link (optional)" value={form.calendlyLink}
                  onChange={v => setForm(f => ({ ...f, calendlyLink: v }))} placeholder="calendly.com/yourlink" />
                <Field label="Social Proof Stat (optional)" value={form.caseStudyStat}
                  onChange={v => setForm(f => ({ ...f, caseStudyStat: v }))} placeholder="e.g. 3x ROI for a local restaurant" />
              </div>
            </Section>

            {/* Section: Tone */}
            <Section label="05" title="Email Tone">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {TONES.map(t => (
                  <Chip key={t} label={t} active={form.tone === t}
                    onClick={() => setForm(f => ({ ...f, tone: t }))} />
                ))}
              </div>
            </Section>

            {/* Generate Button */}
            <button onClick={generateEmail} style={{
              padding: "18px 40px",
              background: "linear-gradient(135deg, #e8c97e, #c9973a)",
              border: "none",
              borderRadius: 10,
              color: "#0a0a0a",
              fontFamily: "monospace",
              fontSize: 15,
              fontWeight: "bold",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
              alignSelf: "flex-start",
              boxShadow: "0 4px 24px #e8c97e30",
              transition: "transform 0.15s, box-shadow 0.15s",
            }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 8px 32px #e8c97e45"; }}
              onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 4px 24px #e8c97e30"; }}
            >
              ✦ Generate Cold Email
            </button>
          </div>
        )}

        {activeTab === "email" && (
          <div>
            {loading ? (
              <div style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", padding: "80px 0", gap: 20,
              }}>
                <div style={{
                  width: 48, height: 48, border: "2px solid #2a2a2a",
                  borderTop: "2px solid #e8c97e", borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }} />
                <div style={{ color: "#666", fontFamily: "monospace", fontSize: 13, letterSpacing: "0.1em" }}>
                  CRAFTING YOUR EMAIL...
                </div>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
              </div>
            ) : email ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {/* Subject Line */}
                {subjectLine && (
                  <div style={{
                    background: "#111", border: "1px solid #2a2a2a",
                    borderRadius: 10, padding: "18px 22px",
                  }}>
                    <div style={{ fontSize: 11, color: "#e8c97e", fontFamily: "monospace", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>
                      Subject Line
                    </div>
                    <div style={{ fontSize: 17, fontWeight: "bold", color: "#f5f0e8" }}>{subjectLine}</div>
                  </div>
                )}

                {/* Email Body */}
                <div style={{
                  background: "#0f0f0f", border: "1px solid #222",
                  borderRadius: 10, padding: "28px 30px",
                  lineHeight: 1.8, fontSize: 15, color: "#d4cfc7",
                  whiteSpace: "pre-wrap",
                }}>
                  {emailBody}
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button onClick={copyEmail} style={{
                    padding: "12px 26px",
                    background: copied ? "#1a3a1a" : "linear-gradient(135deg, #e8c97e, #c9973a)",
                    border: copied ? "1px solid #4a8a4a" : "none",
                    borderRadius: 8,
                    color: copied ? "#6aaa6a" : "#0a0a0a",
                    fontFamily: "monospace", fontSize: 13, fontWeight: "bold",
                    letterSpacing: "0.08em", cursor: "pointer",
                    textTransform: "uppercase",
                  }}>
                    {copied ? "✓ COPIED!" : "⎘ COPY EMAIL"}
                  </button>
                  <button onClick={generateEmail} style={{
                    padding: "12px 26px",
                    background: "transparent",
                    border: "1px solid #3a3a3a",
                    borderRadius: 8,
                    color: "#888",
                    fontFamily: "monospace", fontSize: 13,
                    letterSpacing: "0.08em", cursor: "pointer",
                    textTransform: "uppercase",
                  }}>
                    ↻ REGENERATE
                  </button>
                  <button onClick={reset} style={{
                    padding: "12px 26px",
                    background: "transparent",
                    border: "1px solid #2a2a2a",
                    borderRadius: 8,
                    color: "#555",
                    fontFamily: "monospace", fontSize: 13,
                    letterSpacing: "0.08em", cursor: "pointer",
                    textTransform: "uppercase",
                  }}>
                    ← NEW EMAIL
                  </button>
                </div>

                <div style={{
                  background: "#0d1a0d", border: "1px solid #1a3a1a",
                  borderRadius: 8, padding: "14px 18px",
                  fontSize: 13, color: "#5a8a5a", fontFamily: "monospace",
                  lineHeight: 1.6,
                }}>
                  💡 <strong>Pro tip:</strong> Personalize the first line further before sending. Adding one hyper-specific detail (a recent post, award, or news about their business) can 2-3× your reply rate.
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "80px 0", color: "#444", fontFamily: "monospace" }}>
                No email generated yet. Go back to configure.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ label, title, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          fontFamily: "monospace", fontSize: 11, color: "#e8c97e",
          letterSpacing: "0.15em", opacity: 0.7,
        }}>{label}</div>
        <div style={{ flex: 1, height: 1, background: "#1e1e1e" }} />
        <div style={{ fontSize: 14, color: "#c0bab0", letterSpacing: "0.04em" }}>{title}</div>
      </div>
      {children}
    </div>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: "#888", marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "monospace" }}>
        {label}
      </div>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", padding: "11px 14px",
          background: "#111", border: "1px solid #252525",
          borderRadius: 7, color: "#f0ece3",
          fontSize: 14, fontFamily: "Georgia, serif",
          outline: "none", boxSizing: "border-box",
          transition: "border-color 0.2s",
        }}
        onFocus={e => e.target.style.borderColor = "#e8c97e50"}
        onBlur={e => e.target.style.borderColor = "#252525"}
      />
    </div>
  );
}

function Chip({ label, active, onClick, multi }) {
  return (
    <button onClick={onClick} style={{
      padding: "7px 15px",
      borderRadius: 20,
      border: "1px solid",
      borderColor: active ? "#e8c97e" : "#2a2a2a",
      background: active ? "#e8c97e12" : "transparent",
      color: active ? "#e8c97e" : "#666",
      fontSize: 13, cursor: "pointer",
      fontFamily: "Georgia, serif",
      transition: "all 0.15s",
      whiteSpace: "nowrap",
    }}>
      {multi && active ? "✓ " : ""}{label}
    </button>
  );
}