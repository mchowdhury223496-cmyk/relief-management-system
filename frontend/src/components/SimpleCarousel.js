import { useEffect, useState } from 'react';

// Very small carousel that rotates items
export default function SimpleCarousel({ items, interval = 3000 }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!items || !items.length) return;
    const id = setInterval(() => setIndex(i => (i + 1) % items.length), interval);
    return () => clearInterval(id);
  }, [items, interval]);

  if (!items || !items.length) return null;
  const item = items[index];
  return (
    <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 8 }}>
      <div style={{ padding: 20 }}>
        <h3 style={{ margin: 0 }}>{item.name}</h3>
        <p style={{ margin: '8px 0' }}>{item.description}</p>
        <small>{item.date}</small>
      </div>
    </div>
  );
}
