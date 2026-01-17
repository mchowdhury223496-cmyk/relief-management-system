
export default function Card({ title, children, style }) {
  return (
    <div style={{
      borderRadius: 8,
      padding: 16,
      background: '#fff',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      margin: 8,
      ...style
    }}>
      {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
      <div>{children}</div>
    </div>
  );
}
