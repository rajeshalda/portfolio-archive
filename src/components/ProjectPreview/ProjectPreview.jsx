import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import { getFeaturedProjects } from '../../data/projects';
import ProjectModal from '../ProjectModal/ProjectModal';

const ProjectPreview = () => {
  const allProjects = getFeaturedProjects();
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    { id: 'all', label: 'All Projects', icon: '🎯' },
    { id: 'Cloud Computing', label: 'Cloud', icon: '☁️' },
    { id: 'Networking', label: 'Networking', icon: '🌐' },
    { id: 'ERP Implementation', label: 'SAP', icon: '📦' },
    { id: 'Web Development', label: 'Web Dev', icon: '⚛️' }
  ];

  // Filter and search projects
  const filteredProjects = useMemo(() => {
    let filtered = allProjects;

    // Apply category filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(p => p.category === activeFilter);
    }

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(query) ||
        p.tagline.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.skills.some(skill => skill.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [allProjects, activeFilter, searchQuery]);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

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

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 max-w-md mx-auto"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Search projects, skills, technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 glass-effect rounded-full border border-white/10 focus:border-innovative-purple focus:outline-none text-white placeholder-gray-500 transition-colors"
            />
            <svg
              className="absolute right-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-innovative-purple to-technical-cool text-white shadow-lg'
                  : 'glass-effect text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              <span className="mr-2">{filter.icon}</span>
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-sm text-gray-400 mb-8"
        >
          Showing {filteredProjects.length} of {allProjects.length} projects
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => handleProjectClick(project)}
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
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="col-span-full text-center py-20"
            >
              <div className="glass-effect p-12 rounded-2xl max-w-md mx-auto">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-white mb-2">No projects found</h3>
                <p className="text-gray-400 mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-innovative-purple to-technical-cool rounded-full text-white font-semibold"
                >
                  Clear Filters
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Click Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 text-sm">
            ✨ Click on any project to view full details
          </p>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default ProjectPreview;
