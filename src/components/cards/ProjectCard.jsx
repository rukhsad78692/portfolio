function ProjectCard({ project }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:-translate-y-2 hover:border-sky-400 transition duration-300 shadow-lg">
      <img src={project.image} alt={project.title} className="w-full h-56 object-cover" />

      <div className="p-6">
        <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
        <p className="text-slate-400 mb-4 leading-relaxed">{project.desc}</p>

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
          <a href={project.live} target="_blank" rel="noreferrer" className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-4 py-2 rounded-xl transition">
            Live Demo
          </a>
          <a href={project.github} target="_blank" rel="noreferrer" className="border border-slate-700 hover:border-sky-400 hover:text-sky-400 px-4 py-2 rounded-xl transition">
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;