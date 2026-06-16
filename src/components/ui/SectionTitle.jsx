function SectionTitle({ subtitle, title, align = "center" }) {
  return (
    <div className={`${align === "center" ? "text-center" : "text-left"} mb-12`}>
      <p className="text-sky-400 font-medium mb-3">{subtitle}</p>
      <h2 className="text-4xl md:text-5xl font-bold">{title}</h2>
    </div>
  );
}

export default SectionTitle;