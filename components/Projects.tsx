'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title: 'Immersive 3D Gallery',
    description: 'Interactive virtual art gallery with realistic lighting and physics-based interactions. Built with Three.js and WebGL.',
    tech: ['Three.js', 'WebGL', 'GLSL', 'React'],
    image: '🎨',
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Real-time 3D Configurator',
    description: 'Product visualization tool allowing users to customize 3D models in real-time with dynamic materials and textures.',
    tech: ['Babylon.js', 'TypeScript', 'Next.js', 'Node.js'],
    image: '🛠️',
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Metaverse Experience',
    description: 'Multi-user virtual environment with spatial audio, avatars, and interactive elements for collaborative experiences.',
    tech: ['Three.js', 'WebRTC', 'Socket.io', 'React'],
    image: '🌐',
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'from-green-500 to-teal-500'
  },
  {
    title: 'Particle Physics Simulation',
    description: 'Advanced particle system with GPU-accelerated physics simulation and custom shaders for stunning visual effects.',
    tech: ['Three.js', 'GLSL', 'WebGL', 'Physics Engine'],
    image: '⚡',
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'from-orange-500 to-red-500'
  },
  {
    title: 'AR Product Viewer',
    description: 'Augmented reality application for viewing products in real-world environments using device cameras.',
    tech: ['AR.js', 'Three.js', 'WebXR', 'React Native'],
    image: '📱',
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'from-indigo-500 to-purple-500'
  },
  {
    title: 'Procedural Terrain Generator',
    description: 'Dynamic terrain generation system with LOD management, realistic texturing, and environmental effects.',
    tech: ['Three.js', 'Perlin Noise', 'WebGL', 'TypeScript'],
    image: '🏔️',
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'from-yellow-500 to-orange-500'
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-dark-lighter">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore my latest work in 3D web development, interactive experiences, and immersive technologies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-dark rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center text-7xl`}>
                {project.image}
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4 min-h-[60px]">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-xs bg-dark-lighter px-3 py-1 rounded-full text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors"
                  >
                    <FaGithub /> Code
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-secondary transition-colors"
                  >
                    <FaExternalLinkAlt /> Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
