'use client';

import { useMemo, useState } from 'react';
import AppShell, { PageHeader, Metric } from '../../components/AppShell';
import { ScenarioChart } from '../../components/Charts';
import { holdings, diversificationScore, healthScore, sectorWeights, simulateSelection, total, weight } from '../../analytics.js';

export default function Simulator() {
  const [selected, setSelected] = useState(['NVDA']);
  const currentSelectedWeight = selected.reduce((sum, ticker) => sum + (holdings.find((item) => item.ticker === ticker) ? weight(holdings.find((item) => item.ticker === ticker), holdings) : 0), 0);
  const [allocation, setAllocation] = useState(32);
  const projected = useMemo(() => simulateSelection(holdings, selected, allocation), [selected, allocation]);
  const current = sectorWeights(holdings);
  const next = sectorWeights(projected);
  const before = { health: healthScore(holdings), diversity: diversificationScore(holdings), tech: Math.round(current.Technology * 100) };
  const after = { health: healthScore(projected), diversity: diversificationScore(projected), tech: Math.round(next.Technology * 100) };
  const selectedValue = total(projected.filter((item) => selected.includes(item.ticker)));

  const toggleHolding = (ticker) => {
    setSelected((items) => {
      const nextItems = items.includes(ticker) ? items.filter((item) => item !== ticker) : [...items, ticker];
      if (!nextItems.length || nextItems.length > 3) return items;
      const weightValue = Math.round(nextItems.reduce((sum, item) => sum + weight(holdings.find((holding) => holding.ticker === item), holdings), 0) * 100);
      setAllocation(weightValue);
      return nextItems;
    });
  };

  const selectedLabel = selected.length === 1 ? holdings.find((item) => item.ticker === selected[0]).name : `${selected.length} selected holdings`;
  return <AppShell active="What-if lab"><PageHeader eyebrow="WHAT-IF LAB · SCENARIO ANALYSIS" title="Model changes before you make them." description="Select one or multiple holdings, then test their combined target allocation against your existing portfolio." />
    <section className="simulator-layout multi-simulator-layout"><article className="scenario-controls"><p className="eyebrow">1. SELECT HOLDINGS</p><h2>Build your scenario</h2><p>Select individual holdings or a group. A group retains its current internal proportions while the slider controls its combined allocation.</p><div className="holding-selector">{holdings.map((item) => { const checked = selected.includes(item.ticker); return <button type="button" onClick={() => toggleHolding(item.ticker)} className={`holding-choice ${checked ? 'checked' : ''}`} key={item.ticker}><span className="choice-check">{checked ? '✓' : ''}</span><span className="asset-mark" style={{ background: item.color }}>{item.ticker.slice(0, 1)}</span><span><strong>{item.name}</strong><small>{item.ticker} · {Math.round(weight(item, holdings) * 100)}% now</small></span><b>{Math.round(weight(item, holdings) * 100)}%</b></button>; })}</div><p className="selection-hint">Select 1–6 holdings. At least one holding must remain outside the group for comparison.</p></article>
    <article className="scenario-visual"><div className="panel-head"><div><p className="eyebrow">2. SET TARGET ALLOCATION</p><h2>{selectedLabel}</h2></div><span className="scenario-label">LIVE</span></div><div className="selected-group-summary"><span>{selected.length === 1 ? selected[0] : `${selected.length}x`}</span><div><strong>Current combined weight · {Math.round(currentSelectedWeight * 100)}%</strong><small>{selected.length === 1 ? 'One holding' : 'Relative weights within the group stay unchanged'}</small></div><b>{allocation}%</b></div><label className="range-label" htmlFor="allocation">Target combined allocation <output>{allocation}%</output></label><input id="allocation" type="range" min="5" max="70" step="1" value={allocation} onChange={(event) => setAllocation(Number(event.target.value))} /><div className="range-ends"><span>5%</span><span>70%</span></div><ScenarioChart before={before} after={after} /><p className="scenario-note">The remaining allocation is redistributed proportionally across unselected holdings. This analytical scenario is not a forecast.</p></article></section>
    <section className="metric-grid scenario-metrics"><Metric label="Health score" value={`${before.health} → ${after.health}`} change={after.health >= before.health ? 'Improves resilience' : 'Changes allocation mix'} tone={after.health >= before.health ? 'positive' : 'warning'} /><Metric label="Technology exposure" value={`${before.tech}% → ${after.tech}%`} change="Sector concentration" tone={after.tech < before.tech ? 'positive' : 'negative'} /><Metric label="Diversification" value={`${before.diversity} → ${after.diversity}`} change="Position balance" tone={after.diversity >= before.diversity ? 'positive' : 'warning'} /><Metric label="Selected group value" value={`₹${Math.round(selectedValue).toLocaleString('en-IN')}`} change={`${allocation}% scenario allocation`} tone="neutral" /></section>
    <section className="scenario-holdings-result"><div className="panel-head"><div><p className="eyebrow">POSITION-LEVEL PREVIEW</p><h2>How each selected holding changes</h2></div><span className="panel-note">Current → scenario</span></div>{holdings.filter((item) => selected.includes(item.ticker)).map((item) => { const scenarioItem = projected.find((projectedItem) => projectedItem.ticker === item.ticker); return <div className="scenario-position" key={item.ticker}><span className="asset-mark" style={{ background: item.color }}>{item.ticker.slice(0, 1)}</span><strong>{item.name}<small>{item.ticker}</small></strong><span>{Math.round(weight(item, holdings) * 100)}%</span><i>→</i><b>{Math.round(weight(scenarioItem, projected) * 100)}%</b><em><span style={{ width: `${weight(scenarioItem, projected) * 100}%` }} /></em></div>; })}</section>
    <section className="insight-callout"><span>✦</span><div><p className="eyebrow">AI INTERPRETATION</p><h2>{allocation < currentSelectedWeight * 100 ? `Reducing ${selectedLabel.toLowerCase()} lowers the group’s concentration in your portfolio.` : `Increasing ${selectedLabel.toLowerCase()} makes the portfolio more dependent on this group.`}</h2><small>Confidence 84% · Evidence: selected position weights, sector exposure, HHI concentration score.</small></div></section>
  </AppShell>;
}
