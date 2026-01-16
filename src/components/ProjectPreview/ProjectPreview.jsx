import { motion } from 'framer-motion';
import { getFeaturedProjects } from '../../data/projects';

const ProjectPreview = () => {
  const projects = getFeaturedProjects();

  return (
    <section id="archive" className="section-container">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">My Projects</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Explore my professional work across Cloud Computing, Networking, and ERP Systems. Each project represents real-world solutions I've built and implemented.
          </p>
          <p className="text-sm text-innovative-purple mt-4">
            Interactive 3D project views coming soon
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect p-6 cursor-pointer group relative overflow-hidden"
              style={{
                transform: `translateZ(${project.depth * 20}px)`
              }}
            >
              {/* Status Badge */}
              <div className="absolute top-4 right-4">
                <span className={`text-xs px-3 py-1 rounded-full ${
                  project.status === 'in-progress'
                    ? 'bg-innovative-purple/20 text-innovative-purple'
                    : 'bg-technical-cool/20 text-technical-cool'
                }`}>
                  {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
                </span>
              </div>

              {/* Color indicator based on mood */}
              <div className={`w-2 h-2 rounded-full mb-4 ${
                project.mood === 'innovative' ? 'bg-innovative-purple' :
                project.mood === 'creative' ? 'bg-creative-warm' :
                'bg-technical-cool'
              }`} />

              <h3 className="text-2xl font-bold mb-2 text-white group-hover:gradient-text transition-all">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm mb-4">{project.tagline}</p>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2 py-1 bg-white/5 rounded-full text-gray-400"
                  >
                    {skill}
                  </span>
                ))}
                {project.skills.length > 3 && (
                  <span className="text-xs px-2 py-1 bg-white/5 rounded-full text-gray-400">
                    +{project.skills.length - 3}
                  </span>
                )}
              </div>

              {/* Timeline stages */}
              <div className="flex items-center gap-2">
                {project.timeline.map((stage, i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full ${
                      stage.stage === 'future' ? 'bg-gray-700' : 'bg-gradient-to-r from-creative-warm to-technical-cool'
                    }`}
                  />
                ))}
              </div>

              {/* Hover effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-innovative-purple/10 to-technical-cool/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              />
            </motion.div>
          ))}
        </div>

        {/* Coming Soon Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 text-sm">
            Click interactions & 3D project cube view coming soon
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectPreview;
