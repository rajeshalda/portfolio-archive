import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('client');

  if (!project) return null;

  const tabs = [
    { id: 'client', label: 'Client POV', icon: '💼' },
    { id: 'personal', label: 'My POV', icon: '👨‍💻' },
    { id: 'user', label: 'User POV', icon: '👥' },
    { id: 'technical', label: 'Technical', icon: '⚙️' }
  ];

  const perspectiveContent = {
    client: project.perspectives.client,
    personal: project.perspectives.personal,
    user: project.perspectives.user,
    technical: project.perspectives.technical
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="glass-effect rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              {/* Content */}
              <div className="p-8 overflow-y-auto max-h-[85vh]">
                {/* Header */}
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      project.status === 'in-progress'
                        ? 'bg-innovative-purple/20 text-innovative-purple'
                        : 'bg-technical-cool/20 text-technical-cool'
                    }`}>
                      {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
                    </span>
                    <span className="text-sm text-gray-400">{project.year}</span>
                    <span className="text-sm text-gray-400">•</span>
                    <span className="text-sm text-gray-400">{project.category}</span>
                  </div>

                  <h2 className="text-4xl font-bold mb-4 gradient-text">
                    {project.title}
                  </h2>
                  <p className="text-xl text-gray-300">{project.tagline}</p>
                </div>

                {/* Timeline */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 text-white">Project Timeline</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {project.timeline.map((stage, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-effect p-4 rounded-lg"
                      >
                        <div className={`w-3 h-3 rounded-full mb-2 ${
                          stage.stage === 'future' ? 'bg-gray-500' : 'bg-gradient-to-r from-creative-warm to-technical-cool'
                        }`} />
                        <p className="text-xs font-semibold text-innovative-purple uppercase">{stage.stage}</p>
                        <p className="text-xs text-gray-400">{stage.date}</p>
                        <div className="mt-2 space-y-1">
                          {stage.artifacts.slice(0, 2).map((artifact, i) => (
                            <p key={i} className="text-xs text-gray-500">• {artifact}</p>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Perspective Tabs */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {tabs.map((tab) => (
                      <motion.button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all ${
                          activeTab === tab.id
                            ? 'bg-gradient-to-r from-innovative-purple to-technical-cool text-white shadow-lg'
                            : 'glass-effect text-gray-400 hover:text-white'
                        }`}
                      >
                        <span className="mr-2">{tab.icon}</span>
                        {tab.label}
                      </motion.button>
                    ))}
                  </div>

                  {/* Perspective Content */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="glass-effect p-6 rounded-xl"
                    >
                      {Object.entries(perspectiveContent[activeTab]).map(([key, value]) => (
                        <div key={key} className="mb-4 last:mb-0">
                          <h4 className="text-sm font-semibold text-innovative-purple uppercase mb-2">
                            {key}
                          </h4>
                          {Array.isArray(value) ? (
                            <div className="flex flex-wrap gap-2">
                              {value.map((item, i) => (
                                <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-300">
                                  {item}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <p className="text-gray-300 leading-relaxed">{value}</p>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-white">Technologies Used</h3>
                  <div className="flex flex-wrap gap-3">
                    {project.skills.map((skill, index) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="px-4 py-2 bg-gradient-to-r from-innovative-purple/20 to-technical-cool/20 border border-innovative-purple/30 rounded-full text-sm font-medium text-white"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
