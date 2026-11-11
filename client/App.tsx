import "./global.css";
import { useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import Index from "./pages/Index";

const nav = [
  { label: "Companies", href: "/companies" },
  { label: "Leaders", href: "/leaders" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

const siteSettings = {
  contactEmail: "",
  linkedin: "",
  location: "",
};

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setOpen(false);
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return <><header className={`site-header${scrolled ? " is-scrolled" : ""}`}><div className="header-inner"><Link className="wordmark" to="/" aria-label="de Wit& home"><span className={`wordmark-full${scrolled ? "" : " is-visible"}`}>de Wit<span>&amp;</span></span><span className={`wordmark-compact${scrolled ? " is-visible" : ""}`} aria-hidden="true"><img src="https://cdn.builder.io/api/v1/image/assets%2Fe61f9e886aad4e3885456c44b5c3cc17%2F269d6836695b46eba03ff54f783d82aa?format=webp&amp;width=800&amp;height=1200" alt="" /><img src="https://cdn.builder.io/api/v1/image/assets%2Fe61f9e886aad4e3885456c44b5c3cc17%2Fd95393e46b8b4db1849d1e53d268b141?format=webp&amp;width=800&amp;height=1200" alt="" /></span></Link><nav className="desktop-nav" aria-label="Main navigation">{nav.map(item => <Link key={item.href} to={item.href}>{item.label}</Link>)}</nav><Link className="header-cta" to="/book">Book a call <ArrowRight size={16} /></Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button></div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{nav.map(item => <Link key={item.href} to={item.href}>{item.label}<ArrowRight size={18} /></Link>)}<Link to="/book">Book a call<ArrowRight size={18} /></Link></nav>}</header><div className="mobile-book"><Link to="/book">Book a call <ArrowRight size={17} /></Link></div></>;
}

function SiteFooter() {
  return <footer className="footer"><div className="container footer-grid"><div><Link className="footer-logo" to="/">de Wit<span>&amp;</span></Link><p>Better leadership starts<br />with understanding.</p></div><div><span className="footer-label">EXPLORE</span><Link to="/companies">For companies</Link><Link to="/leaders">For leaders</Link><Link to="/about">About</Link><Link to="/insights">Insights</Link></div><div><span className="footer-label">GET IN TOUCH</span><Link to="/book">Book a discovery call</Link><span>{siteSettings.contactEmail}</span><span>{siteSettings.linkedin}</span><span>{siteSettings.location}</span></div><div aria-hidden="true" /></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} de Wit&amp;. All rights reserved.</span><Link to="/privacy">Privacy</Link></div></footer>;
}

function Placeholder() {
  const location = useLocation();
  const name = location.pathname.split("/").filter(Boolean).pop()?.replace(/-/g, " ") || "This page";
  return <main className="placeholder container"><span className="eyebrow">de Wit&amp; / COMING NEXT</span><h1>{name}</h1><p>This page is being prepared. In the meantime, explore the homepage and continue the conversation.</p><Link className="button button-primary" to="/">Back to home <ArrowRight size={17} /></Link></main>;
}

function App() {
  return <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><SiteHeader /><Routes><Route path="/" element={<Index />} /><Route path="*" element={<Placeholder />} /></Routes><SiteFooter /></BrowserRouter>;
}

export default App;
