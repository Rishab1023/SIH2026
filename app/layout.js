import './globals.css';
import './mobile.css';
import './simulator.css';

export const metadata = {
  title: 'InvestIQ | AI Portfolio Copilot',
  description: 'Explainable portfolio intelligence and scenario analysis.'
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
