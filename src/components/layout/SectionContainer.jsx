function SectionContainer({ id, children, className = "" }) {
  return (
    <section id={id} className={`max-w-7xl mx-auto px-6 py-24 ${className}`}>
      {children}
    </section>
  );
}

export default SectionContainer;