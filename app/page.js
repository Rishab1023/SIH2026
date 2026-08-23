'use client';

import { useMemo, useState } from 'react';
import { holdings, diversificationScore, healthScore, sectorWeights, simulate } from '../analytics.js';

const percent = (value) => `${Math.round(value * 100)}%`;
const issueData = [
  ['critical', '!', 'HIGH CONCENTRATION RISK', 'Your top 3 holdings represent 65% of your portfolio.', 'Large swings in a few companies can have an outsized impact.', 'Review'],
  ['medium', '↗', 'PORTFOLIO DRIFT', 'Your technology exposure is 19% above your target.', 'Your allocation shifted as NVIDIA outperformed.', 'Explore'],
  ['low', '◷', 'UPCOMING EVENT', 'TCS earnings are scheduled in 5 days.', 'Results could affect 11% of your portfolio.', 'Monitor']
];

function replyFor(question, scenario) {
  const input = question.toLowerCase();
  if (input.includes('down') || input.includes('today') || input.includes('move')) return 'Your portfolio is down 1.46% today. NVIDIA contributed about 1.33 percentage points of that move; broad technology weakness was the primary driver. This describes observed data, not a price forecast.';
  if (input.includes('risk') || input.includes('biggest')) return 'Your biggest current risk is technology concentration. Technology represents about 70% of the portfolio and the top three positions represent 65%, so a few holdings have an outsized effect.';
  if (input.includes('nvidia') || input.includes('reduce') || input.includes('what if')) return `At a ${scenario}% NVIDIA allocation, the scenario places technology at ${percent(sectorWeights(simulate(holdings, 'NVDA', scenario)).Technology)}. It is a deterministic allocation scenario, not a guaranteed investment outcome.`;
  return 'I use the portfolio’s displayed weights, return attribution, risk profile, and scenario data. Ask why it moved, what risk matters most, or how a lower NVIDIA allocation changes concentration.';
}

export default function Home() {
  const [scenario, setScenario] = useState(32);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ type: 'ai-message', text: 'I’m ready to help you understand your portfolio. Try asking why it moved today, or what risk matters most.' }]);
  const [question, setQuestion] = useState('');
  const simulated = useMemo(() => simulate(holdings, 'NVDA', scenario), [scenario]);
  const currentSector = sectorWeights(holdings);
  const simulatedSector = sectorWeights(simulated);
  const currentHealth = healthScore(holdings);
  const nextHealth = healthScore(simulated);
  const ask = (text) => {
    if (!text.trim()) return;
    setMessages((current) => [...current, { type: 'user-message', text }, { type: 'ai-message', text: replyFor(text, scenario) }]);
    setQuestion('');
  };

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#dashboard"><span className="brand-mark">L</span><span>Lumen</span></a>
      <div className="workspace"><span className="dot" />Personal portfolio <span className="chev">⌄</span></div>
      <nav><a className="active" href="#dashboard"><span>▦</span> Overview</a><a href="#portfolio"><span>◫</span> Portfolio</a><a href="#doctor"><span>✣</span> AI Doctor <b>3</b></a><a href="#risk"><span>◌</span> Risk profile</a><a href="#simulator"><span>⌁</span> Simulator</a><a href="#news"><span>◈</span> Market brief</a></nav>
      <div className="sidebar-bottom"><div className="advisor"><span className="avatar">RK</span><div><strong>Rishab Kumar</strong><small>Moderately aggressive</small></div><span>•••</span></div><p>Decision support only.<br />Not investment advice.</p></div>
    </aside>
    <main id="dashboard">
      <header><div><p className="eyebrow">FRIDAY, 21 AUGUST</p><h1>Good morning, Rishab.</h1></div><div className="header-actions"><button className="icon-button" aria-label="Notifications">♧</button><button className="profile">RK</button></div></header>
      <section className="hero"><div className="portfolio-heading"><div><p className="eyebrow">PORTFOLIO VALUE</p><h2>₹9,50,400<span>.00</span></h2><p className="positive">↑ ₹1,60,200 <span>all time · +20.3%</span></p></div><div className="today"><p>Today</p><strong className="negative">−₹13,970 <span>(−1.46%)</span></strong><small>vs NIFTY −0.92%</small></div></div><svg className="value-chart" viewBox="0 0 800 180" preserveAspectRatio="none" aria-label="Portfolio value line chart"><defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8176ff" stopOpacity=".25" /><stop offset="1" stopColor="#8176ff" stopOpacity="0" /></linearGradient></defs><path className="area" d="M0 145 C45 132 55 137 86 120 S125 112 150 124 S195 117 220 101 S270 108 305 86 S355 100 388 77 S430 73 460 86 S506 43 540 58 S580 68 610 34 S670 53 698 20 S747 53 800 42 V180 H0Z" /><path className="line" d="M0 145 C45 132 55 137 86 120 S125 112 150 124 S195 117 220 101 S270 108 305 86 S355 100 388 77 S430 73 460 86 S506 43 540 58 S580 68 610 34 S670 53 698 20 S747 53 800 42" /></svg><div className="axis"><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span></div></section>
      <section className="summary-grid">
        <article className="health-card"><div className="card-top"><p className="eyebrow">PORTFOLIO HEALTH</p><button className="quiet-button">View breakdown →</button></div><div className="health-main"><div className="score-ring" style={{ background: `conic-gradient(#7569ee 0 ${currentHealth * 3.6}deg,#efedf9 ${currentHealth * 3.6}deg)` }}><span>{currentHealth}</span><small>/100</small></div><div><h3>Needs attention</h3><p>Good long-term foundation, but concentration is limiting your resilience.</p></div></div><div className="meter-labels"><span>Risk alignment <b>61</b></span><span>Diversification <b>{diversificationScore(holdings)}</b></span></div></article>
        <article className="move-card"><div className="card-top"><p className="eyebrow">WHY YOU MOVED TODAY</p><span className="tag negative-bg">−1.46%</span></div><h3>Technology sold off broadly.</h3><p className="muted">NVIDIA was the largest driver of your decline.</p><div className="contributors"><div><span className="ticker purple">NVDA</span><span className="contrib-name">NVIDIA</span><strong>−1.33%</strong></div><div><span className="ticker gold">RELI</span><span className="contrib-name">Reliance</span><strong>−0.11%</strong></div><div><span className="ticker pink">INFY</span><span className="contrib-name">Infosys</span><strong>−0.14%</strong></div></div><button className="text-action">See attribution <span>→</span></button></article>
        <article className="action-card"><div className="card-top"><p className="eyebrow">YOUR NEXT BEST ACTION</p><span className="spark">✦</span></div><span className="priority">HIGH PRIORITY</span><h3>Review technology exposure</h3><p>Technology is <b>{percent(currentSector.Technology)}</b> of your portfolio, while your stated preference is moderately aggressive.</p><button className="dark-button" onClick={() => setOpen(true)}>Review recommendation <span>→</span></button></article>
      </section>
      <section className="content-grid"><article className="doctor-panel" id="doctor"><div className="section-title"><div><p className="eyebrow">AI PORTFOLIO DOCTOR</p><h2>3 things deserve your attention</h2></div><button className="quiet-button">Full diagnosis →</button></div><div className="issues">{issueData.map(([level, icon, label, title, description, action]) => <div className={`issue ${level}`} key={label}><span>{icon}</span><div><p>{label}</p><strong>{title}</strong><small>{description}</small></div><button>{action}</button></div>)}</div></article>
      <article className="allocation-panel" id="portfolio"><div className="section-title"><div><p className="eyebrow">ALLOCATION</p><h2>Where your money is working</h2></div><button className="quiet-button">Portfolio →</button></div><div className="allocation-content"><div className="donut"><div><strong>₹9.5L</strong><small>invested</small></div></div><div className="legend"><div><i className="p1" /><span>Technology</span><b>{percent(currentSector.Technology)}</b></div><div><i className="p2" /><span>Energy</span><b>{percent(currentSector.Energy)}</b></div><div><i className="p3" /><span>Financials</span><b>{percent(currentSector.Financials)}</b></div><div><i className="p4" /><span>Alternatives</span><b>{percent(currentSector.Alternatives)}</b></div></div></div></article></section>
      <section className="lower-grid"><article className="simulator" id="simulator"><div className="section-title"><div><p className="eyebrow">WHAT-IF SIMULATOR</p><h2>Try a change before you make it</h2></div><span className="scenario-label">SCENARIO</span></div><div className="sim-content"><div><label htmlFor="allocation">NVIDIA allocation <output>{scenario}%</output></label><input id="allocation" type="range" min="5" max="35" step="1" value={scenario} onChange={(event) => setScenario(Number(event.target.value))} /><div className="range-ends"><span>5%</span><span>35%</span></div></div><div className="sim-results"><div><small>Health score</small><strong>{currentHealth} <i>→</i> {nextHealth}</strong></div><div><small>Concentration</small><strong>{currentSector.Technology > .55 ? 'High' : 'Medium'} <i>→</i> {simulatedSector.Technology > .55 ? 'High' : 'Lower'}</strong></div><div><small>Tech exposure</small><strong>{percent(currentSector.Technology)} <i>→</i> {percent(simulatedSector.Technology)}</strong></div></div></div><p className="scenario-note">This is scenario analysis, not a forecast. It redistributes the changed allocation across your existing holdings.</p></article>
      <article className="brief" id="news"><div className="section-title"><div><p className="eyebrow">MARKET SENTIMENT</p><h2>Relevant to you</h2></div><span className="live-dot">LIVE</span></div><div className="sentiment-grid"><div className="sentiment-metric"><small>TECHNOLOGY</small><strong className="negative">Negative</strong></div><div className="sentiment-metric"><small>ENERGY</small><strong>Neutral</strong></div><div className="sentiment-metric"><small>GOLD</small><strong className="positive">Positive</strong></div></div><div className="news-item"><span className="news-sentiment red">↓</span><div><strong>Chip stocks extend their decline</strong><p>Sector · High relevance to your portfolio</p></div></div><div className="news-item"><span className="news-sentiment green">↑</span><div><strong>Gold climbs on rate-cut expectations</strong><p>Macro · Medium relevance</p></div></div><button className="text-action">Read market brief <span>→</span></button></article></section>
      <section className="risk-card" id="risk"><div><p className="eyebrow">RISK PROFILE</p><h3>Moderately aggressive</h3><p>Long-term horizon · Balanced return and volatility preference</p></div><div className="risk-score"><strong>68/100</strong><small>RISK TOLERANCE</small></div><div className="risk-score"><strong>72/100</strong><small>RISK CAPACITY</small></div></section>
      <footer>© 2026 Lumen · Analytical decision support, not investment advice. Data shown is illustrative.</footer>
    </main>
    <section className="copilot"><button className="copilot-toggle" onClick={() => setOpen(!open)}><span>✦</span> Ask Lumen <kbd>⌘ K</kbd></button><div className={`copilot-window ${open ? 'open' : ''}`}><div className="copilot-head"><div><span className="spark">✦</span><strong>Lumen Copilot</strong><small>Grounded in your portfolio data</small></div><button onClick={() => setOpen(false)} aria-label="Close copilot">×</button></div><div className="chat-history">{messages.map((message, index) => <div key={index} className={message.type}>{message.text}</div>)}</div><div className="suggestions"><button onClick={() => ask('Why am I down today?')}>Why am I down today?</button><button onClick={() => ask('What is my biggest risk?')}>What is my biggest risk?</button></div><form onSubmit={(event) => { event.preventDefault(); ask(question); }}><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about your portfolio..." /><button aria-label="Send message">↑</button></form></div></section>
  </div>;
}
