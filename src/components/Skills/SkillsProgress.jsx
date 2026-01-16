import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SkillBar = ({ name, level, color, icon, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="mb-8"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <span className="text-lg font-semibold text-white">{name}</span>
        </div>
        <span className="text-sm font-bold" style={{ color }}>
          {level}%
        </span>
      </div>

      <div className="h-3 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.5, delay: delay + 0.3, ease: 'easeOut' }}
          className="h-full rounded-full relative"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}dd)`
          }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{
              x: ['-100%', '200%']
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
              ease: 'linear'
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

const SkillsProgress = () => {
  const cloudSkills = [
    { name: 'Microsoft Azure', level: 85, color: '#4ECDC4', icon: '☁️' },
    { name: 'Virtual Machines', level: 90, color: '#4ECDC4', icon: '🖥️' },
    { name: 'Active Directory', level: 80, color: '#4ECDC4', icon: '🔐' },
    { name: 'Disaster Recovery', level: 75, color: '#4ECDC4', icon: '💾' }
  ];

  const networkingSkills = [
    { name: 'CCNA (Routing & Switching)', level: 90, color: '#A78BFA', icon: '🌐' },
    { name: 'OSPF / EIGRP', level: 85, color: '#A78BFA', icon: '🔄' },
    { name: 'VLANs & STP', level: 88, color: '#A78BFA', icon: '🔀' },
    { name: 'ACLs & Security', level: 82, color: '#A78BFA', icon: '🛡️' }
  ];

  const sapSkills = [
    { name: 'SAP MM Module', level: 80, color: '#3B82F6', icon: '📦' },
    { name: 'Procure-to-Pay (P2P)', level: 85, color: '#3B82F6', icon: '💰' },
    { name: 'MIRO (Invoice Verification)', level: 78, color: '#3B82F6', icon: '📄' },
    { name: 'Inventory Management', level: 82, color: '#3B82F6', icon: '📊' }
  ];

  const additionalSkills = [
    { name: 'React / Web Development', level: 75, color: '#FF6B6B', icon: '⚛️' },
    { name: 'Problem Solving', level: 90, color: '#FF6B6B', icon: '🧩' },
    { name: 'Technical Documentation', level: 85, color: '#FF6B6B', icon: '📝' },
    { name: 'Team Collaboration', level: 88, color: '#FF6B6B', icon: '🤝' }
  ];

  return (
    <section id="lab" className="section-container">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Proficiency across cloud computing, networking, and enterprise resource planning
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Cloud Computing */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-effect p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold mb-8 text-technical-cool">☁️ Cloud Computing</h3>
            {cloudSkills.map((skill, index) => (
              <SkillBar key={skill.name} {...skill} delay={index * 0.1} />
            ))}
          </motion.div>

          {/* Networking */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-effect p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold mb-8 text-innovative-purple">🌐 Networking</h3>
            {networkingSkills.map((skill, index) => (
              <SkillBar key={skill.name} {...skill} delay={index * 0.1} />
            ))}
          </motion.div>

          {/* SAP MM */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-effect p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold mb-8 text-strategic-blue">📦 SAP MM</h3>
            {sapSkills.map((skill, index) => (
              <SkillBar key={skill.name} {...skill} delay={index * 0.1} />
            ))}
          </motion.div>

          {/* Additional Skills */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-effect p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold mb-8 text-creative-warm">⚡ Additional Skills</h3>
            {additionalSkills.map((skill, index) => (
              <SkillBar key={skill.name} {...skill} delay={index * 0.1} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsProgress;
