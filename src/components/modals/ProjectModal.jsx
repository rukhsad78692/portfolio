import { FaTimes } from "react-icons/fa";

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center px-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full overflow-hidden relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-sky-400 transition"
        >
          <FaTimes />
        </button>

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-72 object-cover"
        />

        <div className="p-8">
          <h2 className="text-3xl font-bold mb-4">{project.title}</h2>
          <p className="text-slate-300 mb-6 leading-relaxed">{project.desc}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="text-xs bg-slate-800 border border-slate-700 px-3 py-1 rounded-full text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-4">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-5 py-3 rounded-xl transition"
            >
              Live Demo
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="border border-slate-700 hover:border-sky-400 hover:text-sky-400 px-5 py-3 rounded-xl transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;