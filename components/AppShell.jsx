import Link from 'next/link';
import MobileSidebar from './MobileSidebar';

const links = [
  ['◈', 'Dashboard', '/'], ['▦', 'Portfolio', '/portfolio'], ['◌', 'Health score', '/health'],
  ['↘', 'Attribution', '/attribution'], ['✦', 'AI Doctor', '/doctor'], ['◎', 'Risk & diversity', '/risk'],
  ['◫', 'News intelligence', '/news'], ['⌁', 'What-if lab', '/simulator'], ['⚡', 'Action center', '/actions'], ['◍', 'AI Copilot', '/copilot']
];

export default function AppShell({ children, active = 'Dashboard' }) {
  return <div className="app-shell"><MobileSidebar active={active} /><aside className="sidebar">
    <Link href="/" className="brand"><span className="brand-mark">L</span><span>InvestIQ<span className="brand-dot">.</span></span></Link>
    <div className="portfolio-switch"><span className="status-dot" />Personal portfolio <span>⌄</span></div>
    <p className="nav-label">WORKSPACE</p><nav>{links.map(([icon, label, href]) => <Link className={active === label ? 'active' : ''} href={href} key={label}><span className="nav-icon">{icon}</span>{label}{label === 'AI Doctor' && <b>3</b>}</Link>)}</nav>
    <div className="sidebar-bottom"><div className="advisor"><span className="avatar">RK</span><div><strong>Rishab Kumar</strong><small>Moderately aggressive</small></div><span className="more">•••</span></div><p>Decision support only.<br />Not investment advice.</p></div>
  </aside><main className="main-content">{children}</main></div>;
}

export function PageHeader({ eyebrow, title, description, action }) {
  return <header className="page-header"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="page-description">{description}</p>}</div><div className="page-actions">{action}<button className="icon-button" aria-label="Notifications">◌</button><span className="profile">RK</span></div></header>;
}

export function Metric({ label, value, change, tone = 'neutral' }) {
  return <article className="metric-card"><p>{label}</p><strong>{value}</strong>{change && <span className={`metric-change ${tone}`}>{change}</span>}</article>;
}
