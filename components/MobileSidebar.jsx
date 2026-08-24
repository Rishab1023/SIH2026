'use client';

import { useState } from 'react';
import Link from 'next/link';

const links = [
  ['◈', 'Dashboard', '/'], ['▦', 'Portfolio', '/portfolio'], ['◌', 'Health score', '/health'],
  ['↘', 'Attribution', '/attribution'], ['✦', 'AI Doctor', '/doctor'], ['◎', 'Risk & diversity', '/risk'],
  ['◫', 'News intelligence', '/news'], ['⌁', 'What-if lab', '/simulator'], ['⚡', 'Action center', '/actions'], ['◍', 'AI Copilot', '/copilot']
];

export default function MobileSidebar({ active }) {
  const [open, setOpen] = useState(false);
  return <div className="mobile-navigation">
    <button className="mobile-menu-button" onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open}><span /><span /><span /></button>
    <div className={`mobile-overlay ${open ? 'visible' : ''}`} onClick={() => setOpen(false)} />
    <aside className={`mobile-sidebar ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="mobile-sidebar-head"><Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">L</span><span>InvestIQ<span className="brand-dot">.</span></span></Link><button onClick={() => setOpen(false)} aria-label="Close navigation">×</button></div>
      <div className="portfolio-switch"><span className="status-dot" />Personal portfolio <span>⌄</span></div>
      <p className="nav-label">NAVIGATION</p><nav>{links.map(([icon, label, href]) => <Link className={active === label ? 'active' : ''} href={href} key={label} onClick={() => setOpen(false)}><span className="nav-icon">{icon}</span>{label}{label === 'AI Doctor' && <b>3</b>}</Link>)}</nav>
      <div className="mobile-sidebar-footer"><span className="avatar">RK</span><div><strong>Rishab Kumar</strong><small>Moderately aggressive</small></div></div>
    </aside>
  </div>;
}
