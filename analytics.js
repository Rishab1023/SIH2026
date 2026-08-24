export const holdings = [
  { ticker: 'NVDA', name: 'NVIDIA', sector: 'Technology', value: 301000, return: -4.2, risk: 88, color: '#8176ff' },
  { ticker: 'MSFT', name: 'Microsoft', sector: 'Technology', value: 176500, return: -1.1, risk: 62, color: '#a69dff' },
  { ticker: 'RELIANCE', name: 'Reliance', sector: 'Energy', value: 143000, return: -0.7, risk: 48, color: '#ffb65c' },
  { ticker: 'TCS', name: 'TCS', sector: 'Technology', value: 108500, return: 0.4, risk: 39, color: '#57d8c7' },
  { ticker: 'HDFCBANK', name: 'HDFC Bank', sector: 'Financials', value: 90200, return: -0.4, risk: 32, color: '#5f9eff' },
  { ticker: 'INFY', name: 'Infosys', sector: 'Technology', value: 76500, return: -1.8, risk: 51, color: '#e578b2' },
  { ticker: 'GOLDBEES', name: 'Gold ETF', sector: 'Alternatives', value: 54700, return: 0.9, risk: 21, color: '#d9c65e' }
];

export const total = (items) => items.reduce((sum, item) => sum + item.value, 0);
export const weight = (item, items) => item.value / total(items);
export const contribution = (item, items) => weight(item, items) * item.return;
export const hhi = (items) => items.reduce((sum, item) => sum + weight(item, items) ** 2, 0);
export const sectorWeights = (items) => items.reduce((groups, item) => {
  groups[item.sector] = (groups[item.sector] || 0) + weight(item, items);
  return groups;
}, {});
export const technologyWeight = (items) => sectorWeights(items).Technology || 0;
export const diversificationScore = (items) => Math.round(Math.min(100, 92 - hhi(items) * 112 + Math.min(items.length, 10) * 2));
export const healthScore = (items) => {
  const concentration = Math.max(0, 100 - hhi(items) * 145);
  const sectorBalance = Math.max(0, 100 - technologyWeight(items) * 52);
  const diversity = diversificationScore(items);
  const volatility = 69;
  const riskAlignment = 61;
  return Math.round(concentration * .20 + sectorBalance * .10 + diversity * .25 + volatility * .15 + riskAlignment * .15 + 76 * .10 + 64 * .05);
};
export const simulate = (items, ticker, pct) => {
  const current = total(items);
  const targetValue = current * pct / 100;
  const source = items.find((item) => item.ticker === ticker);
  const delta = source.value - targetValue;
  const others = items.filter((item) => item.ticker !== ticker);
  const otherValue = total(others);
  return items.map((item) => item.ticker === ticker
    ? { ...item, value: targetValue }
    : { ...item, value: item.value + delta * item.value / otherValue });
};

// Sets a selected holding or group to a combined target percentage. Selected
// holdings retain their relative mix; unselected holdings absorb the remainder.
export const simulateSelection = (items, tickers, pct) => {
  const selected = items.filter((item) => tickers.includes(item.ticker));
  const unselected = items.filter((item) => !tickers.includes(item.ticker));
  if (!selected.length || !unselected.length) return items.map((item) => ({ ...item }));
  const portfolioValue = total(items);
  const selectedValue = total(selected);
  const targetSelectedValue = portfolioValue * pct / 100;
  const targetUnselectedValue = portfolioValue - targetSelectedValue;
  return items.map((item) => tickers.includes(item.ticker)
    ? { ...item, value: targetSelectedValue * item.value / selectedValue }
    : { ...item, value: targetUnselectedValue * item.value / total(unselected) });
};
