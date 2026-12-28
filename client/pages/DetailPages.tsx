import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

function ContentPage({ eyebrow, title, children, action, to }: { eyebrow: string; title: string; children: ReactNode; action: string; to: string }) {
  return <main className="content-page"><div className="container content-page-inner">
    <span className="eyebrow">{eyebrow}</span>
    <h1>{title}</h1>
    <div className="content-page-copy">{children}</div>
    <Link className="button button-primary" to={to}>{action} <ArrowRight size={17} /></Link>
  </div></main>;
}

export function AboutPage() {
  return <main className="content-page about-page"><div className="container about-page-grid">
    <div className="portrait-placeholder"><img src="https://cdn.builder.io/api/v1/image/assets%2Fe61f9e886aad4e3885456c44b5c3cc17%2F44f82b3e2c6b4bceae49684b75e0e047?format=webp&amp;width=800&amp;height=1200" alt="Camila de Wit Giesemann" /></div>
    <div className="about-page-copy"><span className="eyebrow">ABOUT CAMILA</span><h1>About Camila de Wit</h1>
      <div className="content-page-copy"><p>Camila works with senior leaders and teams to clarify priorities, define responsibilities and strengthen accountability.</p>
      <p>Her career spans consulting, industrial products, education, real estate and financial services.</p>
      <p>Her approach is direct and collaborative. She asks what leaders need to accomplish, identifies what is getting in the way, and helps them agree on practical steps they can take.</p>
      </div>
      <Link className="button button-primary" to="/contact">Discuss your priorities <ArrowRight size={17} /></Link>
    </div>
  </div></main>;
}

export function ExecutiveCoachingPage() {
  return <ContentPage eyebrow="EXECUTIVE COACHING" title="Executive coaching for leaders taking on more responsibility" action="Enquire about executive coaching" to="/contact?support=Executive%20coaching">
    <p>Camila works with individual leaders facing greater responsibility, difficult decisions, or competing demands. Coaching gives leaders space to think through a real challenge and decide how to act.</p>
    <p>The work can focus on strengthening judgement, delegating more effectively, clarifying priorities, and building accountability.</p>
    <p>The first conversation is a chance to discuss your situation and decide whether coaching would be useful.</p>
  </ContentPage>;
}

export function TeamDevelopmentPage() {
  return <ContentPage eyebrow="TEAM DEVELOPMENT" title="Help your team work more effectively together" action="Enquire about team development" to="/contact?support=Team%20development">
    <p>Camila helps teams clarify how they work, surface what is getting in the way, and agree on changes they can put into practice. Depending on the engagement, the work can combine individual reflection, strengths-based development, and facilitated team conversations.</p>
    <p>Strengthscope® can help people understand what energises them and develop a shared language for how they contribute.</p>
    <p>The first conversation is a chance to identify your team’s priorities and decide what support fits.</p>
  </ContentPage>;
}

export function ServicesPage() {
  return <main className="content-page services-page"><div className="container content-page-inner">
    <span className="eyebrow">SERVICES</span>
    <h1>Practical support for leaders and organisations</h1>
    <div className="services-page-sections">
      <section className="services-page-section service-card-strategic" id="strategic-advisory">
        <span className="eyebrow">STRATEGIC ADVISORY</span>
        <h2>A thought partner for decisions that matter.</h2>
        <p>Work through strategic choices, organisational obstacles, and commercial priorities with an experienced advisor who connects the discussion to practical action.</p>
        <Link className="button button-primary" to="/contact?support=Strategic%20advisory">Discuss strategic advisory <ArrowRight size={17} /></Link>
      </section>
      <section className="services-page-section service-card-coaching">
        <span className="eyebrow">EXECUTIVE COACHING</span>
        <h2>Lead effectively as your responsibilities grow.</h2>
        <p>Strengthen judgment, delegation, and accountability while working through the challenges of your role.</p>
        <Link className="text-link" to="/leaders">Explore executive coaching <ArrowRight size={17} /></Link>
      </section>
      <section className="services-page-section service-card-team">
        <span className="eyebrow">TEAM DEVELOPMENT</span>
        <h2>Improve how your team works together.</h2>
        <p>Combine individual reflection, strengths-based development, and facilitated sessions to address real team challenges.</p>
        <div className="services-page-subsection">
          <h3>Strengthscope®</h3>
          <p>Strengthscope® supports team development by helping leaders understand what energises them and how their strengths show up at work. It offers a common language to guide practical change in how individuals lead and teams collaborate.</p>
        </div>
        <Link className="text-link" to="/programs/team-development">Explore team development <ArrowRight size={17} /></Link>
      </section>
      <section className="services-page-section service-card-leadership-lab leadership-lab-section">
        <span className="eyebrow">LEADERSHIP LAB</span>
        <h2>A new programme in development.</h2>
        <p>Camila is developing the first Leadership Lab for managers taking on broader responsibilities. The programme is designed around a real workplace challenge.</p>
        <Link className="button button-primary" to="/contact?support=Leadership%20Lab">Enquire about the Leadership Lab <ArrowRight size={17} /></Link>
      </section>
    </div>
    <section className="approach-section" id="approach">
      <div className="approach-intro-layout"><div className="approach-intro-copy"><h2>Identify what’s holding up progress.</h2><p className="approach-intro">Camila starts by asking what you need to accomplish and what is getting in the way.</p><figure className="approach-quote"><blockquote>“I look for practical changes in how people work, collaborate and support one another. That might mean clarifying who makes a decision or how work passes from one team to another.”</blockquote><figcaption>Camila de Wit</figcaption></figure></div><img className="approach-photo" src="https://cdn.builder.io/api/v1/image/assets%2Fe61f9e886aad4e3885456c44b5c3cc17%2Fb4ee4a6bc3ee4cf7b752a02a598bf2ec?format=webp&amp;width=1200" alt="Camila and workshop participants in conversation around a table" loading="lazy" /></div>
      <div className="approach-steps">
        <article className="approach-step"><div className="approach-step-heading"><span className="approach-triangle triangle-one" aria-hidden="true" /><span className="approach-step-number">01</span></div><h3>Get to the real issue</h3><p>Look beyond the immediate symptoms. Identify the decisions, working relationships, or organisational practices holding progress back.</p></article>
        <article className="approach-step"><div className="approach-step-heading"><span className="approach-triangle triangle-two" aria-hidden="true" /><span className="approach-step-number">02</span></div><h3>Connect people with priorities</h3><p>Help leaders and teams understand what matters, where they contribute, and what they need from one another.</p></article>
        <article className="approach-step"><div className="approach-step-heading"><span className="approach-triangle triangle-three" aria-hidden="true" /><span className="approach-step-number">03</span></div><h3>Put insight to work</h3><p>Translate the discussion into specific commitments. Review progress, address obstacles, and adjust as circumstances change.</p></article>
      </div>
    </section>
  </div></main>;
}

export function PrivacyPendingPage() {
  return <main className="content-page"><div className="container content-page-inner">
    <span className="eyebrow">PRIVACY</span>
    <h1>Privacy notice</h1>
    <div className="content-page-copy"><p>The privacy notice is awaiting approved copy.</p></div>
  </div></main>;
}
