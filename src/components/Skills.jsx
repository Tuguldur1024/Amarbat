import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaDatabase,
  FaLinux,
  FaGitAlt,
  FaMobile,
  FaServer,
} from 'react-icons/fa'
import { SiFlutter, SiPostgresql, SiMongodb, SiRedis, SiTailwindcss } from 'react-icons/si'
import { IoLogoWebComponent } from 'react-icons/io5'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: 'Frontend',
      icon: FaReact,
      skills: [
        { name: 'React.js', icon: FaReact, color: 'text-blue-400' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-400' },
        { name: 'Components', icon: IoLogoWebComponent, color: 'text-purple-400' },
      ],
    },
    {
      title: 'Mobile',
      icon: FaMobile,
      skills: [
        { name: 'Flutter', icon: SiFlutter, color: 'text-blue-500' },
      ],
    },
    {
      title: 'Backend',
      icon: FaServer,
      skills: [
        { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500' },
        { name: 'Java Microservices', icon: FaJava, color: 'text-orange-500' },
        { name: 'WebSocket', icon: FaServer, color: 'text-yellow-400' },
      ],
    },
    {
      title: 'Databases',
      icon: FaDatabase,
      skills: [
        { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-blue-600' },
        { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600' },
        { name: 'DuckDB', icon: FaDatabase, color: 'text-yellow-500' },
        { name: 'Partitioning & Indexing', icon: FaDatabase, color: 'text-purple-500' },
      ],
    },
    {
      title: 'Caching & DevOps',
      icon: FaServer,
      skills: [
        { name: 'Redis', icon: SiRedis, color: 'text-red-500' },
        { name: 'In-Memory DB', icon: FaDatabase, color: 'text-pink-500' },
        { name: 'Linux', icon: FaLinux, color: 'text-yellow-500' },
        { name: 'Git', icon: FaGitAlt, color: 'text-orange-600' },
      ],
    },
  ]

  return (
    <section id="skills" ref={ref} className="py-20 px-4 bg-black/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Skills & Technologies</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center mb-6">
                <category.icon className="text-3xl text-purple-400 mr-3" />
                <h3 className="text-2xl font-bold">{category.title}</h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ x: 5 }}
                    className="flex items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <skill.icon className={`text-2xl ${skill.color} mr-3`} />
                    <span className="text-gray-300">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Bar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 glass rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-center text-purple-400">
            Additional Expertise
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['State Management', 'Component Architecture', 'API Design', 'Database Optimization', 
              'Caching Strategies', 'Microservices Architecture', 'Real-time Communication'].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-sm font-medium"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
