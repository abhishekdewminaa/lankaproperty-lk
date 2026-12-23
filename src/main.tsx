import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Register WebMCP tool for in-browser AI agents when supported
try {
  const nav = navigator as Navigator & {
    modelContext?: {
      registerTool?: (tool: {
        name: string;
        description: string;
        inputSchema: Record<string, unknown>;
        execute: (args: Record<string, string>) => unknown;
      }) => void;
    };
  };
  nav.modelContext?.registerTool?.({
    name: 'search_properties',
    description: 'Search Sri Lanka real estate listings on LankaProperty.lk by purpose, type, district, or keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        purpose: { type: 'string', enum: ['buy', 'rent', 'land'] },
        type: { type: 'string', enum: ['land', 'house', 'apartment', 'hotel', 'business'] },
        district: { type: 'string' },
        q: { type: 'string' },
      },
    },
    execute: (args) => {
      const params = new URLSearchParams();
      if (args.purpose) params.set('purpose', args.purpose);
      if (args.type) params.set('type', args.type);
      if (args.district) params.set('district', args.district);
      if (args.q) params.set('q', args.q);
      const target = `/properties${params.toString() ? `?${params.toString()}` : ''}`;
      window.history.pushState({}, '', target);
      window.dispatchEvent(new PopStateEvent('popstate'));
      return { navigatedTo: target };
    },
  });
} catch {
  // Ignore if WebMCP is not supported in this browser
}

createRoot(document.getElementById('root')!).render(<App />);
