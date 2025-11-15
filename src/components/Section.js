export default function Section({ id, title, children }) {
  return (
    <section id={id}>
      <div className="portfolio-container">
        <div className="text-wrap">
          <h2 className="main-title">{title}</h2>
          <h2 className="hover-title">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}