import "./global.css";
import { useEffect, useState } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import Index, { ContactPage } from "./pages/Index";
import { AboutPage, ExecutiveCoachingPage, PrivacyPendingPage, ServicesPage, TeamDevelopmentPage } from "./pages/DetailPages";
import NotFound from "./pages/NotFound";

const nav = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [enquiryVisible, setEnquiryVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const update = () => setScrolled(current => current ? window.scrollY > 72 : window.scrollY >= 88);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setOpen(false);
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location.pathname, location.search, location.hash, location.key]);

  useEffect(() => {
    const enquiry = document.getElementById("enquiry");
    if (!enquiry) {
      setEnquiryVisible(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setEnquiryVisible(entry.isIntersecting));
    observer.observe(enquiry);
    return () => observer.disconnect();
  }, [location.pathname, location.key]);

  return <><div className="site-header-shell"><header className={`site-header${scrolled ? " is-scrolled" : ""}`}><div className="header-inner"><Link className="wordmark" to="/" aria-label="de Wit& home"><span className={`wordmark-full${scrolled ? "" : " is-visible"}`}>de Wit<span>&amp;</span></span><span className={`wordmark-compact${scrolled ? " is-visible" : ""}`} aria-hidden="true"><img src="https://cdn.builder.io/api/v1/image/assets%2Fe61f9e886aad4e3885456c44b5c3cc17%2F269d6836695b46eba03ff54f783d82aa?format=webp&amp;width=800&amp;height=1200" alt="" /><img src="https://cdn.builder.io/api/v1/image/assets%2Fe61f9e886aad4e3885456c44b5c3cc17%2Fd95393e46b8b4db1849d1e53d268b141?format=webp&amp;width=800&amp;height=1200" alt="" /></span></Link><nav className="desktop-nav" aria-label="Main navigation">{nav.map(item => <Link key={item.href} to={item.href}>{item.label}</Link>)}</nav><Link className="header-cta" to="/contact">Discuss your priorities <ArrowRight size={16} /></Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button></div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{nav.map(item => <Link key={item.href} to={item.href}>{item.label}<ArrowRight size={18} /></Link>)}<Link to="/contact">Discuss your priorities<ArrowRight size={18} /></Link></nav>}</header></div><div className={`mobile-book${enquiryVisible ? " is-hidden" : ""}`}><Link to="/contact">Discuss your priorities <ArrowRight size={17} /></Link></div></>;
}

function SiteFooter() {
  return <footer className="footer"><div className="container footer-grid"><div><Link className="footer-logo" to="/">de Wit<span>&amp;</span></Link><p>Strategic advisory, executive coaching, and leadership development.</p></div><div><span className="footer-label">EXPLORE</span>{nav.map(item => <Link key={item.href} to={item.href}>{item.label}</Link>)}<Link to="/contact">Contact</Link></div><div><span className="footer-label">GET IN TOUCH</span><a href="mailto:camila@dewitand.com">camila@dewitand.com</a><span>Based in Barbados. Working internationally.</span></div><div aria-hidden="true" /></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} de Wit&amp;. All rights reserved.</span><Link to="/privacy">Privacy</Link></div></footer>;
}

function HomeRoute() {
  const location = useLocation();
  const isLegacyEnquiry = location.hash === "#enquiry" || new URLSearchParams(location.search).has("support");
  return isLegacyEnquiry ? <Navigate to={`/contact${location.search}`} replace /> : <Index />;
}

function LegacyBookRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/contact${search}`} replace />;
}

function App() {
  return <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><SiteHeader /><Routes><Route path="/" element={<HomeRoute />} /><Route path="/services" element={<ServicesPage />} /><Route path="/about" element={<AboutPage />} /><Route path="/leaders" element={<ExecutiveCoachingPage />} /><Route path="/programs/team-development" element={<TeamDevelopmentPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="/privacy" element={<PrivacyPendingPage />} /><Route path="/book" element={<LegacyBookRedirect />} /><Route path="*" element={<NotFound />} /></Routes><SiteFooter /></BrowserRouter>;
}

export default App;
