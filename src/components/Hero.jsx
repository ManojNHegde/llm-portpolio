// src/components/Hero.jsx
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  const images = [
    { src: "image1.png", link: "https://document-chat-app-00.streamlit.app/" },
    { src: "image2.png", link: "https://kannada-chatbot.vercel.app/" }
  ];// Place these in the public folder
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white px-8 py-16">

      {/* Left Side */}
      <div className="w-full md:w-1/2 text-center md:text-left mb-10 md:mb-0 px-4">
        <motion.h1
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Hi, I'm <span className="text-teal-400">Manoj Hegde</span>
        </motion.h1>

        <motion.p
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 text-lg text-gray-300"
        >
          A passionate LLM App Developer building intelligent, AI-driven web experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-6 flex flex-wrap gap-4 justify-center md:justify-start"
        >
  <a
  href="#projects"
  className="px-6 py-3 bg-white text-teal-600 hover:bg-[#0f2027] hover:text-white font-semibold rounded-xl shadow-md transition-colors duration-300"
>
  View Projects
</a>

          <a
  href="#contact"
  className="px-6 py-3 bg-white text-teal-600 hover:bg-[#0f2027] hover:text-white font-semibold rounded-xl shadow-md transition-colors duration-300"
>
  Contact Me
</a>

        </motion.div>
      </div>

      {/* Right Side - Image Slideshow */}
      {/* Right Side - Image Slideshow with animation */}
   <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="w-full md:w-1/2 flex justify-center"
      >
        <a
          href={images[currentIndex].link}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full max-w-[90%] border-4 border-white rounded-xl shadow-lg overflow-hidden"
        >
          <motion.img
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            src={`/${images[currentIndex].src}`}
            alt={`Project ${currentIndex + 1}`}
            className="w-full h-auto object-contain"
          />
        </a>
      </motion.div>

    </section>
  );
}
