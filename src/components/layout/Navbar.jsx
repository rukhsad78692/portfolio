import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Button from "../ui/Button";
import ThemeToggle from "../ui/ThemeToggle";

function Navbar({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const links = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map((link) => document.getElementById(link.id));
      const scrollY = window.scrollY + 120;

      sections.forEach((section) => {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActive(section.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-wide text-slate-900 dark:text-white">
          Rukhsad<span className="text-sky-400">.</span>
        </h1>

        <ul className="hidden md:flex gap-8 text-sm text-slate-700 dark:text-slate-300">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`transition hover:text-sky-400 ${
                  active === link.id ? "text-sky-400" : ""
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <Button href="/resume.pdf">Download CV</Button>
        </div>

        <button
          className="md:hidden text-2xl text-slate-900 dark:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-6 py-6 space-y-4 transition-colors duration-300">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`block transition ${
                active === link.id
                  ? "text-sky-400"
                  : "text-slate-700 dark:text-slate-300"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex gap-3">
            <ThemeToggle theme={theme} setTheme={setTheme} />
            <Button href="/resume.pdf" className="w-full">
              Download CV
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;