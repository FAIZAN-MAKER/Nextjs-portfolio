"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { Code2, Database, Layers, Terminal, Mail, MapPin, Github, ExternalLink, Heart, X } from "lucide-react";
import Image from "next/image";
import ContactSection from "./Contact";

// --- Data Enrichment ---
// Note: We are enriching the existing techLogos data structure to include descriptions
const TECH_LOGOS_DATA = [
  { name: "HTML", src: "/images/html.jpg", description: "The standard markup language for documents designed to be displayed in a web browser. Forms the backbone of any web page." },
  { name: "CSS", src: "/images/css.jpg", description: "A stylesheet language used to describe the presentation of a document written in a markup language like HTML. Handles styling, layout, and visual effects." },
  { name: "JavaScript", src: "/images/js.jpg", description: "A high-level, interpreted programming language that enables interactive web pages. Essential for frontend and often used for backend development." },
  { name: "TypeScript", src: "/images/ts.jpg", description: "An open-source language that builds on JavaScript by adding static type definitions. Improves code quality and developer productivity." },
  { name: "React", src: "/images/react.jpg", description: "A free and open-source frontend JavaScript library for building user interfaces based on components. Highly efficient for single-page applications." },
  { name: "Next.js", src: "/images/nextjs.jpg", description: "A React framework that enables server-side rendering, static site generation, and powerful routing. Great for performance and SEO." },
  { name: "Node.js", src: "/images/nodejs.jpg", description: "A back-end JavaScript runtime environment built on Chrome's V8 engine. Used for building fast, scalable network applications." },
  { name: "Express", src: "/images/express.jpg", description: "A minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications." },
  { name: "MongoDB", src: "/images/mongodb.jpg", description: "A source-available cross-platform document-oriented database program. Classed as a NoSQL database program." },
  { name: "Python", src: "/images/python.jpg", description: "An interpreted, high-level, general-purpose programming language. Used for backend development, data science, and scripting." },
  { name: "Git", src: "/images/github.jpg", description: "A distributed version control system for tracking changes in source code during software development. GitHub is the leading platform for hosting Git repositories." },
  { name: "Tailwind-css", src: "/images/tailwind.jpg", description: "A utility-first CSS framework for rapidly building custom user interfaces. Focuses on composing CSS from small, single-purpose classes." },
];

// Re-defining the type for clarity
type TechInfo = typeof TECH_LOGOS_DATA[number];

// --- Modal Component ---
interface SkillModalProps {
  tech: TechInfo;
  isOpen: boolean;
  onClose: () => void;
}

const SkillModal: React.FC<SkillModalProps> = ({ tech, isOpen, onClose }) => {
  if (!isOpen) return null;

  // Animation variants for the backdrop and the modal itself
  const backdropVariants = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  const modalVariants = {
  hidden: {
    y: 20,
    opacity: 0,
    scale: 0.95,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 20,
      delay: 0.1,
    },
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 20,
    },
  },
};


  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose} // Close when clicking the backdrop
        >
          <motion.div
            className="bg-gray-800 border border-indigo-600/50 rounded-xl shadow-2xl p-8 max-w-lg w-full relative"
            variants={modalVariants}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-indigo-400 transition-colors p-2 rounded-full hover:bg-gray-700"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col items-center text-center">
              {/* Image in Modal */}
              <div className="w-24 h-24 bg-gray-700/50 rounded-full border border-indigo-500/50 flex items-center justify-center p-4 mb-4">
                <Image
                  src={tech.src}
                  alt={tech.name}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>

              <h3 className="text-3xl font-bold text-indigo-400 mb-2">{tech.name}</h3>
              <p className="text-gray-300 text-lg mb-6">{tech.description}</p>

              <motion.button
                onClick={onClose}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Got It!
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Main Component ---

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState<TechInfo | null>(null);

  // Hero section data (unchanged)
  const name = "Muhammad Faizan";
  const heroTechStack = [
    { icon: Code2, label: "React & Next.js", delay: 0.3 },
    { icon: Database, label: "MongoDB", delay: 0.4 },
    { icon: Layers, label: "Node.js & Express", delay: 0.5 },
    { icon: Terminal, label: "TypeScript", delay: 0.6 },
  ];

  // Skills data (unchanged)
  const skills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 92 },
    { name: "TypeScript", level: 88 },
    { name: "React", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "Node.js", level: 87 },
    { name: "Express", level: 83 },
    { name: "MongoDB", level: 82 },
    { name: "Python", level: 80 },
    { name: "Git", level: 88 },
    { name: "Tailwind", level: 96 }
  ];

  // Projects data (unchanged)
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Coming Soon - A full-stack e-commerce solution with modern features and seamless user experience.",
      tech: ["Next.js", "MongoDB", "Stripe", "Tailwind"],
      github: "#",
      live: "#",
      image: "/images/mmmm.jpg"
    },
    {
      title: "Task Management App",
      description: "Coming Soon - A productivity application for efficient task management and team collaboration.",
      tech: ["React", "Node.js", "Socket.io", "MongoDB"],
      github: "#",
      live: "#",
      image: "/images/mmmm.jpg"
    }
  ];

  // --- Handler Function ---
  const handleTechClick = (tech: TechInfo) => {
    setSelectedTech(tech);
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    // Optional: clear selectedTech after modal closes
    // setTimeout(() => setSelectedTech(null), 300);
  };

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* ... (Existing Dynamic Background and Floating Orbs) ... */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #4f46e5 1px, transparent 1px),
                           linear-gradient(to bottom, #4f46e5 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <motion.div
        className="absolute top-20 left-10 w-64 h-64 bg-indigo-500 rounded-full filter blur-3xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500 rounded-full filter blur-3xl opacity-20"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* HERO SECTION */}
      <section id="hero" className="min-h-screen flex flex-col justify-center items-center relative z-10">
        {/* ... (Hero Content Unchanged) ... */}
        <div className="text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <span className="text-indigo-400 font-mono text-sm md:text-base">
              Hi there, I'm
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold flex flex-wrap justify-center mb-2"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
            }}
          >
            {name.split("").map((letter, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 50, rotateX: -90 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    transition: { type: "spring", damping: 12, stiffness: 200 }
                  },
                }}
                className={letter === " " ? "w-4" : ""}
                whileHover={{
                  scale: 1.2,
                  color: "#818cf8",
                  transition: { duration: 0.2 }
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-6 mb-12"
          >
            <motion.p
              className="text-xl md:text-2xl lg:text-3xl font-semibold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            >
              Full-Stack MERN Developer
            </motion.p>
            <motion.p
              className="text-gray-400 mt-2 text-sm md:text-base font-mono"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              Building scalable web applications with modern technologies
            </motion.p>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-6 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            {heroTechStack.map((tech, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center gap-2 group cursor-pointer"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: tech.delay, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.1, y: -5 }}
              >
                <div className="p-4 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 group-hover:border-indigo-500 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-indigo-500/20">
                  <tech.icon className="w-6 h-6 text-gray-400 group-hover:text-indigo-400 transition-colors" />
                </div>
                <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors">
                  {tech.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <motion.button
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold transition-colors relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">View My Work</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>

            <motion.button
              className="px-8 py-3 border-2 border-gray-700 hover:border-indigo-500 rounded-lg font-semibold transition-colors group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="group-hover:text-indigo-400 transition-colors">Get In Touch</span>
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2"
          >
            <motion.div className="w-1.5 h-3 bg-indigo-500 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      {/* ... (About Section Unchanged) ... */}
      <section id="about" className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.span
              className="text-indigo-400 font-mono text-sm mb-2 block"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              About Me
            </motion.span>
            <motion.h2
              className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              My Journey
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <motion.p
                className="text-lg text-gray-300 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Hey! I'm <span className="text-indigo-400 font-semibold">Muhammad Faizan</span>, a passionate Full-Stack Developer specializing in the MERN stack. I transform complex problems into elegant, user-friendly solutions.
              </motion.p>

              <motion.p
                className="text-lg text-gray-300 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                With over 2 years of experience, I've had the privilege of working on diverse projects ranging from startup MVPs to enterprise-level applications. I believe in writing clean, efficient code that stands the test of time.
              </motion.p>

              <motion.p
                className="text-lg text-gray-300 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700 p-8">
                <div className="text-center mb-6">
                  <div className="w-32 h-32 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Image
                      src="/images/profile.jpg"
                      alt="Muhammad Faizan"
                      width={128}
                      height={128}
                      className="rounded-full object-cover w-32 h-32"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white">Muhammad Faizan</h3>
                  <p className="text-indigo-400">Full-Stack Developer</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-300">
                    <MapPin className="w-5 h-5 text-indigo-400" />
                    <span>Based in Pakistan</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Mail className="w-5 h-5 text-indigo-400" />
                    <span>Available for projects</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Heart className="w-5 h-5 text-indigo-400" />
                    <span>Passionate about clean code</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.span
              className="text-indigo-400 font-mono text-sm mb-2 block"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              My Skills
            </motion.span>
            <motion.h2
              className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Technologies I Use
            </motion.h2>
          </motion.div>

          {/* Fixed Tech Logos Grid - UPDATED with onClick */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-20"
          >
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {TECH_LOGOS_DATA.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="flex flex-col items-center group cursor-pointer" // Added cursor-pointer
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  onClick={() => handleTechClick(tech)} // Call handler on click
                >
                  <div className="w-20 h-20 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 flex items-center justify-center p-4 group-hover:border-indigo-500 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-indigo-500/20 mb-3">
                    <Image
                      src={tech.src}
                      alt={tech.name}
                      width={40}
                      height={40}
                      className="object-contain filter group-hover:brightness-110 transition-all duration-300"
                    />
                  </div>
                  <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors text-center">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills Progress */}
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="space-y-2"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 font-medium">{skill.name}</span>
                  <span className="text-indigo-400 text-sm font-mono">{skill.level}%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      {/* ... (Projects Section Unchanged) ... */}
      <section id="projects" className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.span
              className="text-indigo-400 font-mono text-sm mb-2 block"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              My Work
            </motion.span>
            <motion.h2
              className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Recent Projects
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700 overflow-hidden group hover:border-indigo-500 transition-all duration-300"
              >
                {/* Project Image */}
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-700/50 rounded-full text-xs text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <motion.a
                      href={project.github}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors group"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </motion.a>
                    <motion.a
                      href={project.live}
                      className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors group"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
              <ContactSection/>
      {/* RENDER MODAL */}
      {selectedTech && (
        <SkillModal tech={selectedTech} isOpen={modalOpen} onClose={handleModalClose} />
      )}
    </div>
  );
}
