import { motion } from "framer-motion";
import SectionContainer from "../layout/SectionContainer";
import SectionTitle from "../ui/SectionTitle";
import workspace from "../../assets/workspace.png";


function About() {
  const stats = [
    { value: "1+", label: "Years Learning" },
    { value: "10+", label: "Projects Completed" },
    { value: "Open", label: "To Freelance" },
  ];

  return (
    <SectionContainer id="about">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="grid md:grid-cols-2 gap-14 items-center"
      >
        <div>
          <img
            src={workspace}
            alt="Workspace"
            className="rounded-3xl border border-slate-800 shadow-xl"
          />
        </div>

        <div>
          <SectionTitle
            subtitle="About Me"
            title="Designing clean digital experiences"
            align="left"
          />
          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            Senior Software Developer with 9+ years of hands-on experience building, optimizing, and delivering scalable web applications across CRM, ERP, and HRMS domains. Expert in PHP (Laravel, CodeIgniter), MySQL, React, Node.js, and Next.js with deep experience in REST APIs, Microservices, API Gateway, Webhooks, WhatsApp Business API, and AWS. Consistently delivers high-performance, maintainable systems — improving response times by 35–40%, integrating complex third-party APIs, and working effectively across the full stack in both independent and collaborative team settings
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center hover:border-sky-400 transition"
              >
                <h4 className="text-3xl font-bold text-sky-400">{item.value}</h4>
                <p className="text-slate-400 mt-2 text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </SectionContainer>
  );
}

export default About;