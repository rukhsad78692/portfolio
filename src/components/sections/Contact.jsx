import { motion } from "framer-motion";
import SectionContainer from "../layout/SectionContainer";
import SectionTitle from "../ui/SectionTitle";

function Contact() {
  return (
    <SectionContainer id="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="grid md:grid-cols-2 gap-12 items-start"
      >
        <div>
          <SectionTitle subtitle="Contact" title="Let’s build something together" align="left" />
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            Have a project in mind or want to work together? Send me a message and I’ll get back to you.
          </p>

          <div className="space-y-4 text-slate-400">
            <p><strong>Email:</strong> rukhsadkhan786@gmail.com</p>
            <p><strong>GitHub:</strong> github.com/rukhsad78692</p>
            <p><strong>LinkedIn:</strong> linkedin.com/in/rukhsad-khan-0b7076bb</p>
          </div>
        </div>

        <form className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-5 shadow-xl">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white outline-none focus:border-sky-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white outline-none focus:border-sky-400"
          />
          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white outline-none focus:border-sky-400"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold py-3 rounded-xl transition"
          >
            Send Message
          </button>
        </form>
      </motion.div>
    </SectionContainer>
  );
}

export default Contact;