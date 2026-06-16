import { motion } from "framer-motion";
import SectionContainer from "../layout/SectionContainer";
import SectionTitle from "../ui/SectionTitle";
import SkillBadge from "../ui/SkillBadge";
import skills from "../../data/skills";

function Skills() {
  return (
    <SectionContainer id="skills">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <SectionTitle subtitle="Skills" title="Technologies I Use" />
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <SkillBadge key={skill} skill={skill} />
          ))}
        </div>
      </motion.div>
    </SectionContainer>
  );
}

export default Skills;