import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaCode, FaServer, FaDatabase, FaMobile } from 'react-icons/fa'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    { icon: FaCode, label: 'Frontend', value: 'React, Flutter' },
    { icon: FaServer, label: 'Backend', value: 'Node.js, Java' },
    { icon: FaDatabase, label: 'Database', value: 'PostgreSQL, MongoDB' },
    { icon: FaMobile, label: 'Mobile', value: 'Flutter, React Native' },
  ]

  return (
    <section id="about" ref={ref} className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Who I Am</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I'm a passionate full-stack developer with expertise in modern web and mobile 
                technologies. I love building scalable applications and solving complex problems 
                using cutting-edge tools and best practices.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                My journey in software development has led me to master various technologies 
                from frontend frameworks to backend microservices, databases, and cloud infrastructure. 
                I'm always eager to learn new technologies and contribute to exciting projects.
              </p>
              <p className="text-gray-300 leading-relaxed">
                When I'm not coding, I enjoy exploring new frameworks, contributing to open-source 
                projects, and staying updated with the latest industry trends.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-xl p-6 text-center"
              >
                <stat.icon className="text-4xl text-purple-400 mx-auto mb-3" />
                <h4 className="font-bold text-lg mb-1">{stat.label}</h4>
                <p className="text-gray-400 text-sm">{stat.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
