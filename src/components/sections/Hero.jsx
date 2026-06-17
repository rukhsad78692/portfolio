import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import Button from "../ui/Button";
import SocialLinks from "../ui/SocialLinks";
import banner from "../../assets/banner.png";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden max-w-7xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-14 items-center"
    >
      <div className="absolute -top-20 -left-10 w-72 h-72 bg-sky-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-600/20 blur-[120px] rounded-full"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <p className="text-sky-400 font-medium mb-4">
          Senior Software Developer
        </p>

        <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Hi, I'm <span className="text-sky-400">Rukhsad</span>
        </h2>

        <h3 className="text-2xl md:text-3xl font-semibold text-slate-300 mb-6">
          <Typewriter
            words={[
              "Full-Stack Developer",
              "React Developer",
              "Backend Engineer",
              "Laravel Developer",
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </h3>

        <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-xl mb-8">
          I build modern, responsive, and user-friendly websites that look clean
          and perform fast.
        </p>

        <div className="flex flex-wrap gap-4">
          <Button href="#projects">View Projects</Button>
          <Button href="#contact" variant="secondary">
            Hire Me
          </Button>
        </div>

        <div className="flex flex-wrap gap-3 mt-8">
          {["React.js", "Laravel", "Node.js", "Next.js"].map((item) => (
            <span
              key={item}
              className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-full text-sm text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>

        <SocialLinks />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl shadow-sky-500/10">
          <img
            src={banner}
            alt="Portfolio Banner"
            className="w-full h-[420px] object-cover rounded-2xl"
          />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
