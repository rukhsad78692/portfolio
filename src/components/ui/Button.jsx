function Button({ children, href = "#", variant = "primary", className = "" }) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition duration-300";

  const styles = {
    primary:
      "bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/20",
    secondary:
      "border border-slate-300 dark:border-slate-700 hover:border-sky-400 hover:text-sky-400 text-slate-900 dark:text-white",
  };

  return (
    <a href={href} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </a>
  );
}

export default Button;