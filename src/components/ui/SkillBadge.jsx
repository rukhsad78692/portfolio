function SkillBadge({ skill }) {
  return (
    <span className="bg-slate-900 border border-slate-800 hover:border-sky-400 hover:shadow-lg hover:shadow-sky-500/10 px-5 py-3 rounded-full text-slate-300 transition">
      {skill}
    </span>
  );
}

export default SkillBadge;