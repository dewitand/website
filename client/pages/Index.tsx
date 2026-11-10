import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const logos = ["GMAC", "MBA Roundtable", "Cambridge Judge", "ESADE", "Simmons College", "Berklee"];
const pillars = [
  { number: "01", title: "The human link", text: "Different expectations don't have to create distance. Build the understanding that helps people work better together." },
  { number: "02", title: "15 years at the door", text: "From admissions to the first job, Camila has watched new talent enter business. That perspective brings context to the conversation." },
  { number: "03", title: "From insight to behaviour", text: "Understanding is only the beginning. Turn better conversations into practical habits that move work forward." },
];
const programs = [
  { number: "01 / FOR COMPANIES", title: "Leading the next generation", text: "A manager program for leading, keeping and growing the talent arriving now.", link: "/programs/leading-the-next-generation", large: true },
  { number: "02 / FOR LEADERS", title: "Executive coaching 1:1", text: "Space to think clearly and lead with intention.", link: "/leaders" },
  { number: "03 / FOR LEADERS", title: "Early-career acceleration", text: "Find your direction and build momentum.", link: "/programs/early-career-acceleration" },
  { number: "04 / FOR COMPANIES", title: "Keynotes & workshops", text: "A fresh conversation for your whole team.", link: "/programs/keynotes-and-workshops" },
];

function TriangleArt() {
  return <div className="triangle-art" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><span className="art-outline" /><span className="art-label">PEOPLE<br />ARE THE<br />POINT.</span></div>;
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{text && <p>{text}</p>}</div>;
}

function TwoDoors() {
  return <section className="doors-section"><div className="container"><div className="doors-intro"><span className="eyebrow">TWO WAYS TO WORK TOGETHER</span><p>Good leadership is a conversation.<br /><em>Let's start yours.</em></p></div><div className="doors"><Link className="door door-company" to="/companies"><span className="door-index">01 / FOR YOUR ORGANISATION</span><div><h3>For companies<span>↗</span></h3><p>Equip your managers to lead, keep and grow the talent arriving now.</p><span className="door-more">Explore company programs <ArrowRight size={17} /></span></div><span className="door-triangle" /></Link><Link className="door door-leader" to="/leaders"><span className="door-index">02 / FOR YOUR OWN GROWTH</span><div><h3>For leaders<span>↗</span></h3><p>One-to-one coaching for the team you actually have.</p><span className="door-more">Explore coaching <ArrowRight size={17} /></span></div><span className="door-triangle" /></Link></div></div></section>;
}

function ProofStrip() {
  return <section className="proof"><div className="container"><div className="proof-top"><div className="proof-heading"><span className="eyebrow">PERSPECTIVE, BUILT OVER TIME</span><h2>Experience that<br /><em>connects the dots.</em></h2></div><div className="proof-stats"><div><strong>15<span>+</span></strong><p>years of experience</p></div><div><strong>45<span>+</span></strong><p>nationalities</p></div><div><strong>1</strong><p>generation, watched arrive</p></div></div></div><div className="logo-row"><span>EXPERIENCE ACROSS</span><div>{logos.map(logo => <span key={logo}>{logo}</span>)}</div></div></div></section>;
}

function PersonIntro() {
  return <section className="person-section"><div className="container person-grid"><div className="portrait-placeholder"><img src="https://static.wixstatic.com/media/8c36ec_94b8d914e4764d56b534ee87e5890ef6.jpg/v1/fill/w_120,h_165,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/8c36ec_94b8d914e4764d56b534ee87e5890ef6.jpg" alt="Camila de Wit Giesemann" loading="lazy" /><div className="portrait-caption"><span>THE HUMAN LINK</span><span>01 / 01</span></div></div><div className="person-copy"><span className="eyebrow">A LITTLE ABOUT CAMILA</span><h2>Meet the person<br />behind the <em>&amp;.</em></h2><p className="person-lead">A bridge between the people running companies and the people filling them.</p><p>Camila de Wit Giesemann has spent 15+ years at the intersection of education, careers and leadership.</p><p>From business-school admissions to career services and industry advisory, she has seen what happens next.</p><p>Now, she helps people turn that perspective into better ways of working together.</p><Link className="text-link" to="/about">Read her story <ArrowRight size={17} /></Link><span className="video-note">[60-second video to come]</span></div></div></section>;
}

function BentoPrograms() {
  return <section className="program-section"><div className="container"><SectionHeading eyebrow="WAYS TO WORK TOGETHER" title="The right support, for right now." text="Practical coaching and programs for the moments that matter." /><div className="program-grid">{programs.map((program, index) => <Link to={program.link} className={`program-card program-${index + 1} ${program.large ? "program-large" : ""}`} key={program.title}><div className="program-card-top"><span className="eyebrow">{program.number}</span><ArrowUpRight size={21} /></div><div><h3>{program.title}</h3><p>{program.text}</p><span className="program-link">Explore program <ArrowRight size={16} /></span></div>{index === 0 && <span className="program-art" />}</Link>)}</div></div></section>;
}

export default function Index() {
  return <main><section className="hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> EXECUTIVE COACHING FOR WHAT'S NEXT</span><h1>Lead the generation<br className="desktop-break" /> that is <em>already here.</em></h1><p>Executive coaching for companies and leaders, from someone who has spent 15 years where new talent enters business.</p><div className="hero-actions"><Link className="button button-primary" to="/book">Book a discovery call <ArrowRight size={17} /></Link><Link className="hero-link" to="/about">Get to know de Wit&amp; <ArrowRight size={16} /></Link></div></div><TriangleArt /></div><div className="container hero-bottom"><span>BETTER LEADERSHIP. MORE HUMAN CONNECTION.</span><Link to="/#ways">SCROLL TO EXPLORE <ArrowDown size={14} /></Link></div></section><div id="ways"><TwoDoors /></div><ProofStrip /><section className="pillars-section"><div className="container"><SectionHeading eyebrow="THE DE WIT& APPROACH" title="Why a human link?" text="Because better work isn't about labels. It's about people." /><div className="pillar-grid">{pillars.map((pillar, index) => <article className="pillar" key={pillar.number}><div className={`pillar-symbol symbol-${index}`}><span /></div><span className="pillar-number">{pillar.number} / 03</span><h3>{pillar.title}</h3><p>{pillar.text}</p></article>)}</div></div></section><PersonIntro /><BentoPrograms /><section className="testimonial"><div className="container testimonial-grid"><div><span className="eyebrow">KIND WORDS</span><h2>Good work begins<br />with <em>being heard.</em></h2><div className="quote-mark">&amp;</div></div><div className="quotes"><blockquote><p>“[Testimonial to confirm with Camila]”</p><footer>[Name to confirm] <span>— [Title to confirm]</span></footer></blockquote><blockquote><p>“[Testimonial to confirm with Camila]”</p><footer>[Name to confirm] <span>— [Title to confirm]</span></footer></blockquote></div></div></section><section className="final-cta"><div className="container final-inner"><div><span className="eyebrow">LET'S START A CONVERSATION</span><h2>Thirty minutes. No deck.<br /><em>Just your situation.</em></h2><p>A good place to begin is wherever you are.</p></div><div className="final-actions"><Link className="button button-primary" to="/book">Book a discovery call <ArrowRight size={17} /></Link><Link className="text-link" to="/assessment">Not sure yet? Take the 2-minute assessment <ArrowRight size={16} /></Link></div><span className="cta-triangle" /></div></section></main>;
}
