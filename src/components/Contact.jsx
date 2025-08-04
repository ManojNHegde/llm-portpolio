import { Mail, Linkedin, Github } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="py-16 px-6 bg-gray-950 text-white"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className="text-4xl font-bold mb-10 text-center text-teal-400"
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        Contact Me
      </motion.h2>

      <motion.div
        className="max-w-xl mx-auto text-center space-y-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <p className="text-lg">Feel free to reach out to me.</p>

        <motion.div
          className="flex justify-center gap-6 text-teal-400 text-lg"
          whileHover={{ scale: 1.05 }}
        >
          <a
            href="mailto:manojnhegde@gmail.com"
            className="hover:underline flex items-center gap-2"
          >
            <Mail size={20} /> manojnhegde@gmail.com
          </a>
        </motion.div>

        <motion.div
          className="flex justify-center gap-6 mt-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <motion.a
            href="https://www.linkedin.com/in/manojnhegde/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-teal-400"
            whileHover={{ scale: 1.2 }}
          >
            <Linkedin size={28} />
          </motion.a>

          <motion.a
            href="https://github.com/ManojNHegde"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-teal-400"
            whileHover={{ scale: 1.2 }}
          >
            <Github size={28} />
          </motion.a>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
