'use client'

import { motion } from 'framer-motion'
import { FaCode, FaCube, FaLightbulb, FaRocket } from 'react-icons/fa'

const skills = [
  { name: 'Three.js', level: 95 },
  { name: 'React/Next.js', level: 90 },
  { name: 'WebGL/GLSL', level: 85 },
  { name: 'Babylon.js', level: 80 },
  { name: 'TypeScript', level: 90 },
  { name: 'Node.js', level: 85 },
  { name: 'Blender', level: 75 },
  { name: 'Unity/Unreal', level: 70 },
]

const specialties = [
  {
    icon: <FaCube className="text-4xl" />,
    title: '3D Visualization',
    description: 'Creating stunning 3D experiences with advanced rendering techniques and optimized performance'
  },
  {
    icon: <FaCode className="text-4xl" />,
    title: 'Web Development',
    description: 'Building modern, responsive web applications with cutting-edge frameworks and best practices'
  },
  {
    icon: <FaLightbulb className="text-4xl" />,
    title: 'Creative Solutions',
    description: 'Designing innovative solutions that blend creativity with technical excellence'
  },
  {
    icon: <FaRocket className="text-4xl" />,
    title: 'Performance',
    description: 'Optimizing applications for maximum performance with LOD, lazy loading, and efficient rendering'
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-dark">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            I'm a passionate 3D developer with expertise in creating immersive web experiences. 
            With a strong foundation in modern web technologies and 3D graphics, I transform creative visions into interactive reality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gradient">My Journey</h3>
            <div className="space-y-4 text-gray-300">
              <p>
                As a next-generation 3D developer, I specialize in bridging the gap between cutting-edge technology and creative expression. 
                My work focuses on creating seamless, performant 3D experiences that run smoothly across all devices.
              </p>
              <p>
                With years of experience in Three.js, WebGL, and modern JavaScript frameworks, I've developed a unique skill set 
                that allows me to tackle complex visualization challenges and deliver stunning results.
              </p>
              <p>
                I'm constantly exploring new technologies and techniques in the rapidly evolving field of web-based 3D graphics, 
                from real-time ray tracing to WebXR and beyond.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gradient">Technical Skills</h3>
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-primary">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-dark-lighter rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {specialties.map((specialty, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-dark-lighter p-6 rounded-xl text-center hover:shadow-xl hover:shadow-primary/20 transition-all duration-300"
            >
              <div className="text-primary mb-4 flex justify-center">
                {specialty.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{specialty.title}</h4>
              <p className="text-gray-400 text-sm">{specialty.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
