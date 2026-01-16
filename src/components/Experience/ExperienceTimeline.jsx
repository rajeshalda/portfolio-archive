import { motion } from 'framer-motion';

const ExperienceTimeline = () => {
  const experiences = [
    {
      id: 1,
      title: 'Associate Software Engineer',
      company: 'Nathcorp Pvt. Ltd.',
      location: 'Ranchi, Jharkhand',
      period: 'Jun 2024 – Present',
      type: 'Current',
      responsibilities: [
        'Designing and implementing Azure cloud infrastructure solutions',
        'Managing virtual machines, Active Directory, and network services',
        'Implementing disaster recovery and security protocols',
        'Collaborating with cross-functional teams on enterprise projects'
      ],
      skills: ['Microsoft Azure', 'Cloud Architecture', 'DevOps', 'Security'],
      color: 'technical-cool'
    },
    {
      id: 2,
      title: 'Training of SAP MM Module',
      company: 'Techning IT Solutions Pvt. LTD',
      location: 'Bhubaneswar, Odisha',
      period: 'June 2023 – Jun 2024',
      type: 'Training',
      responsibilities: [
        'Comprehensive training in SAP MM (Materials Management) module',
        'Mastered Procure-to-Pay (P2P) process implementation',
        'Learned MIRO invoice verification and inventory management',
        'Hands-on experience with contract and scheduling agreements'
      ],
      skills: ['SAP MM', 'ERP', 'Procurement', 'Inventory Management'],
      color: 'strategic-blue'
    },
    {
      id: 3,
      title: 'Software Trainee',
      company: 'Nathcorp Pvt. Ltd.',
      location: 'Ranchi, Jharkhand',
      period: 'Dec 2022 – May 2023',
      type: 'Internship',
      responsibilities: [
        'Gained foundational experience in enterprise software development',
        'Worked on networking fundamentals and routing protocols',
        'Assisted in Azure cloud infrastructure setup projects',
        'Participated in code reviews and technical documentation'
      ],
      skills: ['Networking', 'Azure Basics', 'Software Development'],
      color: 'innovative-purple'
    }
  ];

  const education = [
    {
      id: 4,
      title: 'Master Of Computer Application (MCA)',
      company: 'St. Xavier College, Ranchi University',
      location: 'Ranchi, Jharkhand',
      period: '2017 – 2020',
      type: 'Education',
      responsibilities: [
        'Graduated with 65.33% aggregate',
        'Specialized in networking, cloud computing, and software engineering',
        'Completed projects in web development and database management',
        'Strong foundation in data structures, algorithms, and system design'
      ],
      skills: ['Computer Science', 'Programming', 'Databases'],
      color: 'creative-warm'
    },
    {
      id: 5,
      title: 'Bachelor Of Computer Application (BCA)',
      company: 'NSHM College of Management & Technology',
      location: 'Durgapur, West Bengal',
      period: '2013 – 2016',
      type: 'Education',
      responsibilities: [
        'Graduated with 66.7% aggregate',
        'Built strong programming fundamentals',
        'Participated in coding competitions and tech events',
        'Developed multiple academic projects'
      ],
      skills: ['Programming', 'Web Development', 'Basics'],
      color: 'creative-warm'
    }
  ];

  const TimelineItem = ({ item, index, isLeft }) => (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`flex ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center mb-12`}
    >
      {/* Content */}
      <div className={`w-full md:w-5/12 ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'}`}>
        <motion.div
          whileHover={{ scale: 1.02, y: -5 }}
          className="glass-effect p-6 rounded-xl"
        >
          {/* Badge */}
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 bg-${item.color}/20 text-${item.color}`}>
            {item.type}
          </div>

          {/* Title & Company */}
          <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
          <p className="text-innovative-purple font-semibold mb-1">{item.company}</p>
          <p className="text-sm text-gray-400 mb-3">
            📍 {item.location} | 📅 {item.period}
          </p>

          {/* Responsibilities */}
          <ul className={`text-sm text-gray-400 space-y-2 mb-4 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
            {item.responsibilities.map((resp, i) => (
              <li key={i} className="leading-relaxed">
                {isLeft && <span className="mr-2">•</span>}
                {resp}
                {!isLeft && <span className="ml-2">•</span>}
              </li>
            ))}
          </ul>

          {/* Skills */}
          <div className={`flex flex-wrap gap-2 ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
            {item.skills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-1 bg-white/5 rounded-full text-xs text-gray-400"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Timeline Dot */}
      <div className="hidden md:flex w-2/12 justify-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
          className="relative"
        >
          <div className={`w-6 h-6 rounded-full bg-${item.color} border-4 border-[#1a1a2e] z-10 relative`} />
          {index !== experiences.length + education.length - 1 && (
            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-0.5 h-24 bg-gradient-to-b from-white/20 to-transparent" />
          )}
        </motion.div>
      </div>

      {/* Spacer */}
      <div className="hidden md:block w-5/12" />
    </motion.div>
  );

  return (
    <section id="dna" className="section-container bg-gradient-to-b from-transparent to-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">My Journey</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From education to professional experience - a timeline of growth and learning
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Work Experience */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold mb-8 text-center gradient-text">💼 Work Experience</h3>
            {experiences.map((exp, index) => (
              <TimelineItem
                key={exp.id}
                item={exp}
                index={index}
                isLeft={index % 2 === 0}
              />
            ))}
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <h3 className="text-2xl font-bold mb-8 text-center gradient-text">🎓 Education</h3>
            {education.map((edu, index) => (
              <TimelineItem
                key={edu.id}
                item={edu}
                index={experiences.length + index}
                isLeft={index % 2 === 0}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
