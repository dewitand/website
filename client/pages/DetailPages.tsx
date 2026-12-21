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
  return <ContentPage eyebrow="ABOUT CAMILA" title="A strategic adviser and thought partner" action="Discuss your priorities" to="/#enquiry">
    <p>Camila de Wit works with senior leaders and teams to clarify priorities, strengthen leadership and accountability, and improve how their organisations work. Her career spans consulting, industrial products, education, real estate and financial services.</p>
    <p>Her approach is direct and collaborative. She asks what leaders need to accomplish, identifies what is getting in the way, and helps them agree on practical steps they can take.</p>
  </ContentPage>;
}

export function ExecutiveCoachingPage() {
  return <ContentPage eyebrow="EXECUTIVE COACHING" title="Executive coaching for leaders taking on more responsibility" action="Enquire about executive coaching" to="/?support=Executive%20coaching#enquiry">
    <p>Camila works with individual leaders facing greater responsibility, difficult decisions, or competing demands. Coaching gives leaders space to think through a real challenge and decide how to act.</p>
    <p>The work can focus on strengthening judgement, delegating more effectively, clarifying priorities, and building accountability.</p>
    <p>The first conversation is a chance to discuss your situation and decide whether coaching would be useful.</p>
  </ContentPage>;
}

export function TeamDevelopmentPage() {
  return <ContentPage eyebrow="TEAM DEVELOPMENT" title="Help your team work more effectively together" action="Enquire about team development" to="/?support=Team%20development#enquiry">
    <p>Camila helps teams clarify how they work, surface what is getting in the way, and agree on changes they can put into practice. Depending on the engagement, the work can combine individual reflection, strengths-based development, and facilitated team conversations.</p>
    <p>Strengthscope® can help people understand what energises them and develop a shared language for how they contribute.</p>
    <p>The first conversation is a chance to identify your team’s priorities and decide what support fits.</p>
  </ContentPage>;
}

export function PrivacyPendingPage() {
  return <main className="content-page"><div className="container content-page-inner">
    <span className="eyebrow">PRIVACY</span>
    <h1>Privacy notice</h1>
    <div className="content-page-copy"><p>The privacy notice is awaiting approved copy.</p></div>
  </div></main>;
}
