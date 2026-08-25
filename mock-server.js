import { WebSocketServer } from 'ws';

// Mock market/data feed so the dashboard runs with no external dependency.
const wss = new WebSocketServer({ port: 8080 });
let price = 100;

setInterval(() => {
  price += (Math.random() - 0.5) * 4;
  price = Math.max(10, price);
  const tick = {
    t: Date.now(),
    price: +price.toFixed(2),
    volume: Math.round(Math.random() * 1000),
    symbol: 'DEMO',
  };
  for (const c of wss.clients) if (c.readyState === 1) c.send(JSON.stringify(tick));
}, 1000);

console.log('mock ws on ws://localhost:8080');
