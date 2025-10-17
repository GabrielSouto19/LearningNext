export default function AdminLayout({ children }) {
  return (
    <section style={{ border: '3px solid red', padding: 10 }}>
      <h3>Área administrativa</h3>
      {children}
    </section>
  );
}
