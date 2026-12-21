import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const logos = ["Syzygy Consulting Inc.", "Imperial Business School", "Diproinduca Barbados", "TCU Neeley School of Business"];
const supportOptions = ["Strategic advisory", "Executive coaching", "Team development", "Leadership Lab", "I’m exploring options"];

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

function ServiceOverview() {
  const services = [
    { title: "Strategic Advisory", text: "Work through strategic choices, organisational obstacles, and commercial priorities with a practical thought partner.", action: "Discuss strategic advisory", to: "/contact?support=Strategic%20advisory" },
    { title: "Executive Coaching", text: "Strengthen judgment, delegation, and accountability as your responsibilities grow.", action: "Explore coaching", to: "/leaders" },
    { title: "Team Development", text: "Help teams clarify how they work, address real challenges, and put improvements into practice.", action: "Explore team development", to: "/programs/team-development" },
  ];
  const advisory = services[0];
  const coaching = services[1];
  const team = services[2];

  return <section id="services" className="program-section services-overview"><div className="container">
    <div className="section-heading"><div><span className="eyebrow">SERVICES</span><h2>Support for strategy, leaders, and teams.</h2></div><p>Choose the support that fits the work in front of you.</p></div>
    <div className="service-overview-panels">
      <div className="service-overview-panel service-overview-panel-teal">
        {[advisory, team].map(service => <article className="service-overview-card" key={service.title}>
          <span className="eyebrow">{service.title}</span><p>{service.text}</p><Link className="text-link" to={service.to}>{service.action} <ArrowRight size={17} /></Link>
        </article>)}
      </div>
      <div className="service-overview-panel service-overview-panel-coral">
        <article className="service-overview-card">
          <span className="eyebrow">{coaching.title}</span><p>{coaching.text}</p><Link className="text-link" to={coaching.to}>{coaching.action} <ArrowRight size={17} /></Link>
        </article>
      </div>
    </div>
    <Link className="text-link services-overview-link" to="/services">Explore all services <ArrowRight size={17} /></Link>
  </div></section>;
}

function SelectedExperience() {
  return <section className="proof selected-experience"><div className="container">
    <div className="selected-engagement-copy"><h2>Selected engagements</h2><p>Camila has worked with leaders and teams across North America, Europe and the Caribbean.</p></div>
    <div id="selected-experience" className="logo-row"><span>Selected professional experience</span><div className="logo-items">{logos.map(logo => <div className="logo-item" key={logo}><span>{logo}</span></div>)}</div></div>
    <p className="selected-engagement-example">At Imperial Business School, Camila supported the redesign of marketing, sales and recruitment functions. The work also included executive coaching and leadership workshops.</p>
  </div></section>;
}

function PersonIntro() {
  return <section id="camila" className="person-section"><div className="container person-grid">
    <div className="portrait-placeholder"><img src="https://cdn.builder.io/api/v1/image/assets%2Fe61f9e886aad4e3885456c44b5c3cc17%2F6212e757aed3411e9593cbe5cad3b252?format=webp&amp;width=1200" alt="Camila leading a workshop by the windows" loading="lazy" /></div>
    <div className="person-copy"><span className="eyebrow">YOUR ADVISOR &amp; THOUGHT PARTNER</span><h2>An outside perspective. A committed working relationship.</h2>
      <p className="person-lead">Camila combines strategic and commercial experience with a practical understanding of how people develop and organisations work.</p>
      <p>She works with senior leaders and teams to clarify priorities, strengthen accountability, and move important work forward.</p>
      <Link className="text-link" to="/about">More about Camila <ArrowRight size={17} /></Link>
    </div>
  </div></section>;
}

export function EnquiryForm() {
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
    <div className="enquiry-heading"><h2>What would you like help with?</h2><p>Tell me what you’re working on and where you’d like support. I’ll reply by email.</p></div>
    {status === "success" ? <p className="enquiry-success" role="status">Thanks for getting in touch. I’ll reply by email.</p> : <form name="lead-enquiry" method="post" action="/" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submitEnquiry} aria-busy={status === "submitting"}>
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

export function ContactPage() {
  return <main><EnquiryForm /></main>;
}

export default function Index() {
  return <main>
    <section className="hero"><div className="container hero-grid"><div className="hero-copy">
      <span className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> STRATEGIC ADVISORY &amp; LEADERSHIP DEVELOPMENT</span>
      <h1>Make better decisions about how your organisation works.</h1>
      <p>Camila de Wit provides strategic advisory, executive coaching and team development. She works with leaders to set priorities, strengthen accountability and improve how teams work together.</p>
      <div className="hero-actions"><Link className="button button-primary" to="/contact">Discuss your priorities <ArrowRight size={17} /></Link><Link className="hero-link" to="/services">Explore our services <ArrowRight size={16} /></Link></div>
    </div><TriangleArt /></div></section>
    <ServiceOverview />
    <SelectedExperience />
    <PersonIntro />
    <section className="home-closing"><div className="container home-closing-inner"><div><span className="eyebrow">START A CONVERSATION</span><h2>Ready to move important work forward?</h2></div><Link className="button button-primary" to="/contact">Discuss your priorities <ArrowRight size={17} /></Link></div></section>
  </main>;
}
