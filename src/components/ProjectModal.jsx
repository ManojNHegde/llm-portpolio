// src/components/ProjectModal.jsx
import { Dialog } from "@headlessui/react";
import { X } from "lucide-react";

export default function ProjectModal({ isOpen, onClose, project }) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed z-50 inset-0 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-50" />
        <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 max-w-2xl w-full z-10">
          <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-red-500">
            <X size={24} />
          </button>

          <Dialog.Title className="text-2xl font-bold mb-4 text-center">{project.title}</Dialog.Title>
          <p className="text-gray-700 dark:text-gray-300 mb-4">{project.description}</p>

          <ul className="list-disc ml-5 mb-4 text-sm text-gray-600 dark:text-gray-400">
            {project.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>

          <div className="flex justify-between items-center mt-4 text-blue-500">
            <a href={project.github} target="_blank" className="hover:underline">GitHub</a>
            <a href={project.live} target="_blank" className="hover:underline">Live Demo</a>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
