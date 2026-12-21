import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";

const logos = ["Syzygy Consulting Inc.", "Imperial Business School", "Diproinduca Barbados", "TCU Neeley School of Business"];

const pillars = [
  { title: "Get to the real issue", text: "Look beyond the immediate symptoms. Identify the decisions, working relationships, or organisational practices holding progress back." },
  { title: "Connect people with priorities", text: "Help leaders and teams understand what matters, where they contribute, and what they need from one another." },
  { title: "Put insight to work", text: "Translate the discussion into specific commitments. Review progress, address obstacles, and adjust as circumstances change." },
];

const services = [
  { category: "Strategic advisory", title: "A thought partner for decisions that matter.", text: "Work through strategic choices, organisational obstacles, and commercial priorities with an experienced advisor who connects the discussion to practical action.", action: "Discuss an advisory engagement", link: "/?support=Strategic%20advisory#enquiry", large: true },
  { category: "Executive coaching", title: "Lead effectively as your responsibilities grow.", text: "Strengthen judgment, delegation, and accountability while working through the challenges of your role.", action: "Explore coaching", link: "/leaders", id: "executive-coaching" },
  { category: "Team development", title: "Improve how your team works together.", text: "Combine individual reflection, strengths-based development, and facilitated sessions to address real team challenges.", action: "Explore team development", link: "/programs/team-development" },
  { category: "Leadership Lab", title: "Develop managers ready for greater responsibility.", text: "A practical programme focused on ownership, sound decisions, and leading others—with application to a real workplace challenge.", action: "Register your organisation’s interest", link: "/?support=Leadership%20Lab#enquiry" },
];

function TriangleArt() {
  return <svg className="triangle-art" viewBox="-0.05 -0.05 3.1 3.1" aria-hidden="true">
    <polygon className="triangle-piece triangle-1" points="2,0 1,1 2,1" fill="#FBC560" />
    <polygon className="triangle-piece triangle-2" points="2,0 2,1 3,1" fill="#92C2C7" />
    <polygon className="triangle-piece triangle-3" points="2,1 3,1 3,2" fill="#1B3762" />
    <polygon className="triangle-piece triangle-4" points="1,1 2,1 1,2" fill="#7ABCCE" />
    <polygon className="triangle-piece triangle-5" points="0,2 1,1 1,2" fill="#E06E5F" />
    <polygon className="triangle-piece triangle-6" points="0,2 1,2 1,3" fill="#92C2C7" />
    <polygon className="triangle-piece triangle-7" points="1,2 2,2 1,3" fill="#E06E5F" />
  </svg>;
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{text && <p>{text}</p>}</div>;
}

function TwoDoors() {
  return <section className="doors-section"><div className="container">
    <div className="doors-intro"><span className="eyebrow">TWO WAYS TO WORK TOGETHER</span><h2>Support for the leader. Progress for the organisation.</h2></div>
    <div className="doors">
      <Link className="door door-company" to="/#services"><span className="door-index">FOR ORGANISATIONS</span><div><h3>Build the capacity to deliver.<span>↗</span></h3><p>Clarify responsibilities, strengthen managers, and help teams work effectively around shared priorities.</p><span className="door-more">Explore organisational support <ArrowRight size={17} /></span></div></Link>
      <Link className="door door-leader" to="/#executive-coaching"><span className="door-index">FOR INDIVIDUAL LEADERS</span><div><h3>Make room for better leadership.<span>↗</span></h3><p>A trusted thought partner to work through consequential decisions, strengthen delegation, and navigate greater responsibility.</p><span className="door-more">Explore executive coaching <ArrowRight size={17} /></span></div></Link>
    </div>
  </div></section>;
}

function ProofStrip() {
  return <section className="proof"><div className="container">
    <div className="proof-top">
      <div className="proof-heading"><span className="eyebrow">PERSPECTIVE, BUILT OVER TIME</span><h2>Experience across organisations, cultures, and careers.</h2><p>Camila brings more than two decades of experience in consulting, organisational leadership, and professional development across North America, Europe, and the Caribbean.</p></div>
      <div className="proof-stats">
        <div><h3>Strategic advisory</h3><p>Connecting organisational priorities with practical action.</p></div>
        <div><h3>Leadership development</h3><p>Designing and facilitating learning grounded in real work.</p></div>
        <div><h3>International perspective</h3><p>Working across different cultures and organisational settings.</p></div>
      </div>
    </div>
    <div id="selected-experience" className="logo-row"><span>Selected professional experience</span><div className="logo-items">{logos.map(logo => <div className="logo-item" key={logo}><span>{logo}</span></div>)}</div></div>
  </div></section>;
}

function PersonIntro() {
  return <section id="camila" className="person-section"><div className="container person-grid">
    <div className="portrait-placeholder"><img src="https://cdn.builder.io/api/v1/image/assets%2Fe61f9e886aad4e3885456c44b5c3cc17%2F44f82b3e2c6b4bceae49684b75e0e047?format=webp&amp;width=800&amp;height=1200" alt="Camila de Wit Giesemann" loading="lazy" /></div>
    <div className="person-copy"><span className="eyebrow">YOUR ADVISOR &amp; THOUGHT PARTNER</span><h2>An outside perspective. A committed working relationship.</h2>
      <p className="person-lead">Camila combines strategic and commercial experience with a practical understanding of how people develop and organisations work.</p>
      <p>Her career spans multiple sectors including consulting, industrial products, education, real estate and financial services.</p>
      <p>Camila works with senior leaders and teams to clarify priorities, strengthen leadership and accountability, and improve bottom-line effectiveness.</p>
      <p>Her approach is direct and collaborative: ask challenging questions, examine assumptions, and agree on action that moves the work forward.</p>
      <Link className="text-link" to="/about">More about Camila <ArrowRight size={17} /></Link>
    </div>
  </div></section>;
}

function Services() {
  return <section id="services" className="program-section"><div className="container">
    <SectionHeading eyebrow="SERVICES" title="Choose the support your situation calls for." text="Work directly with Camila through a focused engagement or an ongoing advisory relationship." />
    <div className="program-grid">{services.map((service, index) => <Link id={service.id} to={service.link} className={`program-card program-${index + 1} ${service.large ? "program-large" : ""}`} key={service.category}>
      <div className="program-card-top"><span className="eyebrow">{service.category}</span><ArrowUpRight size={21} /></div>
      <div><h3>{service.title}</h3><p>{service.text}</p><span className="program-link">{service.action} <ArrowRight size={16} /></span></div>
    </Link>)}</div>
  </div></section>;
}

const supportOptions = ["Strategic advisory", "Executive coaching", "Team development", "Leadership Lab", "I’m exploring options"];

function EnquiryForm() {
  const { search } = useLocation();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [selectedSupport, setSelectedSupport] = useState("");

  useEffect(() => {
    const requested = new URLSearchParams(search).get("support") ?? "";
    setSelectedSupport(supportOptions.includes(requested) ? requested : "");
  }, [search]);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    const form = event.currentTarget;
    const payload = new URLSearchParams();
    new FormData(form).forEach((value, key) => payload.append(key, String(value)));

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString(),
      });
      if (!response.ok) throw new Error("Enquiry submission failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return <section id="enquiry" className="final-cta enquiry-section"><div className="container"><div className="enquiry-panel">
    <div className="enquiry-heading"><h2>What would you like to work on?</h2><p>Tell Camila a little about what you’re working on and where you’d like support. She’ll follow up by email.</p></div>
    {status === "success" ? <p className="enquiry-success" role="status">Thank you. Camila has received your enquiry and will follow up by email.</p> : <form name="lead-enquiry" method="post" action="/" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submitEnquiry} aria-busy={status === "submitting"}>
      <input type="hidden" name="form-name" value="lead-enquiry" />
      <div className="enquiry-fields">
        <label><span className="field-label">Name</span><input name="name" type="text" autoComplete="name" required /></label>
        <label><span className="field-label">Email</span><input name="email" type="email" autoComplete="email" required /></label>
        <label><span className="field-label">Organisation <span className="optional-label">(optional)</span></span><input name="organisation" type="text" autoComplete="organization" /></label>
        <label><span className="field-label">What kind of support are you looking for? <span className="optional-label">(optional)</span></span><select name="support" value={selectedSupport} onChange={event => setSelectedSupport(event.target.value)}><option value="">Select an option</option>{supportOptions.map(option => <option key={option}>{option}</option>)}</select></label>
        <label className="enquiry-field-wide"><span className="field-label">What would you like to achieve, and what’s getting in the way?</span><textarea name="message" rows={4} required /></label>
      </div>
      <div className="form-honeypot" aria-hidden="true"><label>Leave this field empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div>
      {status === "error" && <p className="enquiry-error" role="alert">We couldn’t send your enquiry. Please try again.</p>}
      <button className="button button-primary" type="submit" disabled={status === "submitting"}>Send enquiry <ArrowRight size={17} /></button>
    </form>}
    <p className="enquiry-privacy">Your information will be handled in line with our <Link to="/privacy">privacy notice</Link>.</p>
  </div></div></section>;
}

export default function Index() {
  return <main>
    <section className="hero"><div className="container hero-grid"><div className="hero-copy">
      <span className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> STRATEGIC ADVISORY &amp; LEADERSHIP DEVELOPMENT</span>
      <h1>Better strategy. Stronger leaders. Lasting impact.</h1>
      <p>Camila de Wit partners with organisations and their leaders to navigate complexity, make better decisions, and turn ambition into results. Through strategic advisory, leadership development, and team effectiveness, she helps build the clarity, alignment, and capabilities needed to move organisations forward.</p>
      <div className="hero-actions"><Link className="button button-primary" to="/#enquiry">Discuss your priorities <ArrowRight size={17} /></Link><Link className="hero-link" to="/#services">Explore our services <ArrowRight size={16} /></Link></div>
    </div><TriangleArt /></div></section>
    <TwoDoors />
    <ProofStrip />
    <section className="pillars-section"><div className="container">
      <SectionHeading eyebrow="THE APPROACH" title="Identify the roadblocks. Find the solutions." text="Every engagement starts with the right questions: what does the leader or organisation need to accomplish? What is getting in the way?" />
      <div className="pillar-grid">{pillars.map((pillar, index) => <article className="pillar" key={pillar.title}><div className={`pillar-symbol symbol-${index}`} /><span className="eyebrow">0{index + 1}</span><h3>{pillar.title}</h3><p>{pillar.text}</p></article>)}</div>
    </div></section>
    <PersonIntro />
    <Services />
    <section id="leadership-lab" className="feature-section"><div className="container feature-grid">
      <div><span className="eyebrow">THE LEADERSHIP LAB</span><h2>Help capable managers become effective organisational leaders.</h2></div>
      <div className="feature-copy"><p>Technical expertise and strong individual performance do not automatically prepare someone to lead others.</p><p>The Leadership Lab helps managers broaden their perspective, exercise judgment, and influence beyond their immediate responsibilities. Leading people with different expectations and experience is part of that work.</p><p>Participants bring a real organisational challenge and develop a practical action plan they can take back to the workplace.</p><p>We are speaking with employers interested in shaping and participating in the first programme.</p><Link className="button button-primary" to="/?support=Leadership%20Lab#enquiry">Discuss the Leadership Lab <ArrowRight size={17} /></Link></div>
    </div></section>
    <section className="strengths-section"><div className="container feature-grid">
      <div><span className="eyebrow">STRENGTHSCOPE</span><h2>A clearer understanding of how people contribute.</h2></div>
      <div className="feature-copy"><p>Strengthscope® supports team development by helping leaders understand what energises them and how their strengths show up at work.</p><p>Strengthscope offers a common language to guide practical change in how individuals lead and teams collaborate.</p><Link className="text-link" to="/?support=Team%20development#enquiry">Ask about strengths-based development <ArrowRight size={17} /></Link></div>
    </div></section>
    <section id="experience" className="testimonial"><div className="container testimonial-grid">
      <div><span className="eyebrow">RELEVANT EXPERIENCE</span><h2>Substantial work behind the advice.</h2></div>
      <div className="experience-list"><div><h3>Professional development</h3><p>Longstanding programme design and delivery with GMAC, supporting the development of business-school professionals internationally.</p></div><div><h3>Organisational effectiveness</h3><p>Engagements combining organisational design, leadership development, and cross-functional collaboration.</p></div><div><h3>Commercial contribution</h3><p>Experience connecting positioning, team capability, and business development with institutional growth objectives.</p></div><Link className="text-link" to="/#enquiry">Discuss experience relevant to your organisation <ArrowRight size={17} /></Link></div>
    </div></section>
    <EnquiryForm />
  </main>;
}
