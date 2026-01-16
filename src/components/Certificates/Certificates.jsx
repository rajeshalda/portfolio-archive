import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const certificates = [
    {
      id: 1,
      name: 'Microsoft Azure Fundamentals',
      code: 'AZ-900',
      issuer: 'Microsoft',
      date: 'Completed',
      image: '/images/az-900-cert.jpg', // Add your certificate image
      verifyUrl: 'https://learn.microsoft.com/en-us/certifications/azure-fundamentals/',
      skills: ['Azure', 'Cloud Computing', 'Virtual Machines', 'Storage'],
      description: 'Foundational knowledge of cloud services and how those services are provided with Microsoft Azure.',
      icon: '☁️',
      color: 'from-technical-cool to-technical-cool/50'
    },
    {
      id: 2,
      name: 'Cisco Certified Network Associate',
      code: 'CCNA',
      issuer: 'Cisco',
      date: 'Completed',
      image: '/images/ccna-cert.jpg', // Add your certificate image
      verifyUrl: 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html',
      skills: ['Networking', 'Routing', 'Switching', 'Security'],
      description: 'Comprehensive understanding of network fundamentals, IP connectivity, security fundamentals, and automation.',
      icon: '🌐',
      color: 'from-innovative-purple to-innovative-purple/50'
    }
  ];

  const upcomingCerts = [
    {
      id: 3,
      name: 'Azure Administrator Associate',
      code: 'AZ-104',
      issuer: 'Microsoft',
      status: 'In Progress',
      icon: '📚',
      color: 'from-strategic-blue to-strategic-blue/50'
    },
    {
      id: 4,
      name: 'SAP Certified Application Associate',
      code: 'SAP MM',
      issuer: 'SAP',
      status: 'Planned',
      icon: '📦',
      color: 'from-creative-warm to-creative-warm/50'
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent to-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Industry-recognized credentials demonstrating expertise and commitment to professional growth
          </p>
        </motion.div>

        {/* Current Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center text-white">🏆 Earned Certifications</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setSelectedCert(cert)}
                className="glass-effect p-6 rounded-2xl cursor-pointer group relative overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                {/* Header */}
                <div className="flex items-start justify-between mb-4 relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{cert.icon}</div>
                    <div>
                      <h4 className="text-xl font-bold text-white">{cert.name}</h4>
                      <p className="text-innovative-purple font-semibold">{cert.code}</p>
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-semibold"
                  >
                    Verified ✓
                  </motion.div>
                </div>

                {/* Issuer & Date */}
                <div className="mb-4 relative z-10">
                  <p className="text-sm text-gray-400">
                    <span className="font-semibold text-gray-300">Issued by:</span> {cert.issuer}
                  </p>
                  <p className="text-sm text-gray-400">
                    <span className="font-semibold text-gray-300">Status:</span> {cert.date}
                  </p>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 leading-relaxed relative z-10">
                  {cert.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* View Button */}
                <div className="flex gap-3 relative z-10">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-2 bg-gradient-to-r from-innovative-purple to-technical-cool rounded-lg text-white text-sm font-semibold"
                  >
                    View Certificate
                  </motion.button>
                  <motion.a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 glass-effect rounded-lg text-white text-sm font-semibold border border-white/10"
                  >
                    Verify
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Upcoming Certifications */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center text-white">🎯 In Progress & Planned</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingCerts.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-effect p-6 rounded-xl text-center relative overflow-hidden group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity`} />

                <div className="text-5xl mb-3">{cert.icon}</div>
                <h4 className="font-bold text-white mb-1">{cert.name}</h4>
                <p className="text-sm text-innovative-purple mb-3">{cert.code}</p>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  cert.status === 'In Progress'
                    ? 'bg-yellow-500/20 text-yellow-400'
                    : 'bg-blue-500/20 text-blue-400'
                }`}>
                  {cert.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-sm text-gray-500">
            Click on certificates to view full details • Click "Verify" to check authenticity
          </p>
        </motion.div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="glass-effect rounded-2xl max-w-3xl w-full p-8 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full glass-effect flex items-center justify-center text-white hover:bg-white/10"
                >
                  ✕
                </motion.button>

                <div className="text-center">
                  <div className="text-6xl mb-4">{selectedCert.icon}</div>
                  <h3 className="text-3xl font-bold gradient-text mb-2">{selectedCert.name}</h3>
                  <p className="text-xl text-innovative-purple mb-6">{selectedCert.code}</p>

                  {/* Placeholder for certificate image */}
                  <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-xl p-12 mb-6 border border-white/10">
                    <p className="text-gray-400 mb-4">Certificate Image</p>
                    <p className="text-sm text-gray-500">
                      Add your certificate image to: <code className="text-innovative-purple">{selectedCert.image}</code>
                    </p>
                  </div>

                  <p className="text-gray-300 mb-6">{selectedCert.description}</p>

                  <motion.a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block px-8 py-3 bg-gradient-to-r from-innovative-purple to-technical-cool rounded-full text-white font-semibold"
                  >
                    Verify on {selectedCert.issuer} →
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
