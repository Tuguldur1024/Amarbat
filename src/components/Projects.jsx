import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const projects = [
    {
      title: 'Full Stack E-Commerce Platform',
      description: 'Modern e-commerce solution with React frontend, Node.js microservices backend, PostgreSQL database with optimized indexing, and Redis caching layer.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'WebSocket'],
      image: '🛒',
      github: '#',
      demo: '#',
    },
    {
      title: 'Flutter Mobile Finance App',
      description: 'Cross-platform mobile application for personal finance management with real-time synchronization, built using Flutter with clean architecture.',
      tech: ['Flutter', 'Dart', 'SQLite', 'REST API'],
      image: '💰',
      github: '#',
      demo: '#',
    },
    {
      title: 'Real-time Analytics Dashboard',
      description: 'Analytics dashboard with WebSocket real-time updates, MongoDB for flexible data storage, and DuckDB for fast analytical queries.',
      tech: ['React', 'Node.js', 'MongoDB', 'DuckDB', 'WebSocket'],
      image: '📊',
      github: '#',
      demo: '#',
    },
    {
      title: 'Microservices API Gateway',
      description: 'Scalable API gateway built with Java Spring Boot, implementing microservices architecture with service discovery and load balancing.',
      tech: ['Java', 'Spring Boot', 'Microservices', 'Docker', 'Kubernetes'],
      image: '🚀',
      github: '#',
      demo: '#',
    },
    {
      title: 'Database Optimization Tool',
      description: 'Tool for PostgreSQL database optimization with partitioning strategies, index analysis, and query performance monitoring.',
      tech: ['PostgreSQL', 'Python', 'Query Optimization', 'Indexing'],
      image: '🗄️',
      github: '#',
      demo: '#',
    },
    {
      title: 'Caching Layer Service',
      description: 'High-performance caching service using Redis and in-memory databases for session management and data caching.',
      tech: ['Redis', 'Node.js', 'In-Memory DB', 'Cache Strategy'],
      image: '⚡',
      github: '#',
      demo: '#',
    },
  ]

  return (
    <section id="projects" ref={ref} className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass rounded-2xl overflow-hidden group"
            >
              <div className="p-6">
                <div className="text-6xl mb-4 text-center">{project.image}</div>
                <h3 className="text-xl font-bold mb-3 text-purple-400">{project.title}</h3>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-purple-600/30 text-purple-300 text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 glass px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
                  >
                    <FaGithub />
                    <span className="text-sm">Code</span>
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 glass px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
                  >
                    <FaExternalLinkAlt />
                    <span className="text-sm">Demo</span>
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

export default Projects
