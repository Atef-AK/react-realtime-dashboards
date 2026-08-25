import React from 'react';

export interface Tick { t: number; price: number; volume: number; symbol: string; }

export function useTicks(url = 'ws://localhost:8080') {
  const [ticks, setTicks] = React.useState<Tick[]>([]);
  const [connected, setConnected] = React.useState(false);

  React.useEffect(() => {
    const ws = new WebSocket(url);
    ws.onopen = () => setConnected(true);
    ws.onclose = () => setConnected(false);
    ws.onmessage = (e) => {
      const tick: Tick = JSON.parse(e.data);
      setTicks((prev) => [...prev.slice(-59), tick]);
    };
    return () => ws.close();
  }, [url]);

  return { ticks, connected };
}
