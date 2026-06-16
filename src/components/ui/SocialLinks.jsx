import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function SocialLinks() {
  return (
    <div className="flex gap-4 mt-8">
      <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-sky-400 text-2xl transition">
        <FaGithub />
      </a>
      <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-sky-400 text-2xl transition">
        <FaLinkedin />
      </a>
      <a href="https://instagram.com/yourusername" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-sky-400 text-2xl transition">
        <FaInstagram />
      </a>
    </div>
  );
}

export default SocialLinks;