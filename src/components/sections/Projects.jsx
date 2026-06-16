import { useState } from "react";
import { motion } from "framer-motion";
import SectionContainer from "../layout/SectionContainer";
import SectionTitle from "../ui/SectionTitle";
import ProjectCard from "../cards/ProjectCard";
import ProjectModal from "../modals/ProjectModal";
import projects from "../../data/projects";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <SectionContainer id="projects">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <SectionTitle subtitle="Projects" title="Featured Work" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </motion.div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </SectionContainer>
  );
}

export default Projects;