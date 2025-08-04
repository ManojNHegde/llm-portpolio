import { useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "AI Document Chatbot",
    description:
      "A smart document-based chatbot that allows users to upload documents and query them using natural language. Powered by LLaMA 3, LangChain, and FAISS for RAG-based semantic search.",
    tech: ["LangChain", "FAISS", "LLaMA 3", "FastAPI", "React"],
    link: "https://document-chat-app-00.streamlit.app/",
    github: "https://github.com/ManojNHegde/document-chat",
    details:
      "This project solves the problem of extracting meaningful information from large documents. Users can upload PDFs or text files and ask natural language questions about the content. It uses Retrieval-Augmented Generation (RAG) via FAISS to semantically search chunks and respond using LLaMA 3 through LangChain and FastAPI backend.",
  },
  {
    title: "Kannada Voice Chatbot",
    description:
      "A multilingual voice chatbot that understands Kannada speech, translates to English, queries LLaMA, and returns the answer in Kannada speech using TTS. A seamless voice-AI integration.",
    tech: ["LLaMA", "Speech Recognition", "Translation", "gTTS", "FastAPI", "React"],
    link: "https://kannada-chatbot.vercel.app/",
    github: "https://github.com/ManojNHegde/Kannada-chatbot",
    details:
      "This chatbot tackles the accessibility gap in AI communication by supporting Kannada voice input and output. It recognizes Kannada speech, translates it to English, queries LLaMA 3 for intelligent responses, and then uses gTTS for speech synthesis back in Kannada. This enables voice-first interaction for local language users.",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="py-16 px-6 bg-gray-950 text-white" id="projects">
      <motion.h2
        className="text-4xl font-bold mb-10 text-center text-teal-400"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false }} // 👈 Trigger every time
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            viewport={{ once: false }} // 👈 Trigger every time
          >
            <h3 className="text-2xl font-semibold mb-2 text-white">
              {project.title}
            </h3>
            <p className="text-gray-300 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="bg-teal-600 text-white text-sm px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 mb-2">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-teal-400 hover:underline"
              >
                <ExternalLink size={18} /> Live Site
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-white hover:text-gray-300"
              >
                <Github size={18} /> GitHub
              </a>
            </div>
            <button
              onClick={() => setSelectedProject(project)}
              className="mt-2 bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700 transition"
            >
              View Details
            </button>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-gray-900 rounded-xl p-6 max-w-lg w-full shadow-2xl relative"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="absolute top-2 right-3 text-gray-300 hover:text-white text-2xl"
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>
              <h3 className="text-2xl font-bold mb-4 text-teal-400">
                {selectedProject.title}
              </h3>
              <p className="text-gray-300 mb-4">{selectedProject.details}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedProject.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-teal-600 text-white text-sm px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-teal-400 hover:underline"
                >
                  <ExternalLink size={18} /> Live Site
                </a>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-white hover:text-gray-300"
                >
                  <Github size={18} /> GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
