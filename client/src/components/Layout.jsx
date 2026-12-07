// Gradient banner behind the top of the page + centered content column
export default function Layout({ children }) {
  return (
    <div className="page">
      <div className="hero" aria-hidden="true" />
      <main className="container">{children}</main>
    </div>
  );
}
