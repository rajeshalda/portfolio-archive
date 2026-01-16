import { motion } from 'framer-motion';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const SkillsRadar = () => {
  const data = {
    labels: [
      'Cloud Computing',
      'Networking',
      'SAP MM',
      'Problem Solving',
      'Web Development',
      'Documentation',
      'Team Collaboration',
      'System Design'
    ],
    datasets: [
      {
        label: 'Skill Proficiency',
        data: [85, 90, 80, 90, 75, 85, 88, 75],
        backgroundColor: 'rgba(167, 139, 250, 0.2)',
        borderColor: 'rgba(167, 139, 250, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(167, 139, 250, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(167, 139, 250, 1)',
        pointRadius: 5,
        pointHoverRadius: 7
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      r: {
        angleLines: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        pointLabels: {
          color: '#a0aec0',
          font: {
            size: 12,
            weight: '600'
          }
        },
        ticks: {
          color: '#4a5568',
          backdropColor: 'transparent',
          stepSize: 20
        },
        suggestedMin: 0,
        suggestedMax: 100
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(26, 26, 46, 0.9)',
        titleColor: '#fff',
        bodyColor: '#a0aec0',
        borderColor: 'rgba(167, 139, 250, 0.5)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return context.parsed.r + '% Proficiency';
          }
        }
      }
    },
    interaction: {
      mode: 'nearest',
      intersect: false
    }
  };

  const skillCategories = [
    {
      name: 'Technical Skills',
      skills: ['Azure', 'CCNA', 'SAP MM', 'React'],
      color: 'technical-cool'
    },
    {
      name: 'Soft Skills',
      skills: ['Problem Solving', 'Communication', 'Teamwork'],
      color: 'innovative-purple'
    },
    {
      name: 'Tools & Platforms',
      skills: ['Git', 'VS Code', 'Docker', 'Linux'],
      color: 'creative-warm'
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Skills Radar</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Visual representation of my technical proficiency across different domains
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-effect p-8 rounded-2xl"
          >
            <div className="relative" style={{ height: '400px' }}>
              <Radar data={data} options={options} />
            </div>

            {/* Legend */}
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-3 glass-effect px-6 py-3 rounded-full">
                <div className="w-4 h-4 bg-innovative-purple rounded-full"></div>
                <span className="text-sm text-gray-300">Proficiency Level (0-100%)</span>
              </div>
            </div>
          </motion.div>

          {/* Skill Categories */}
          <div className="space-y-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ x: 5 }}
                className="glass-effect p-6 rounded-xl"
              >
                <h3 className={`text-xl font-bold mb-4 text-${category.color}`}>
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className={`px-4 py-2 bg-${category.color}/20 border border-${category.color}/30 rounded-full text-sm font-medium text-white`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="glass-effect p-6 rounded-xl"
            >
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-3xl font-bold gradient-text mb-1">15+</p>
                  <p className="text-sm text-gray-400">Technologies</p>
                </div>
                <div>
                  <p className="text-3xl font-bold gradient-text mb-1">85%</p>
                  <p className="text-sm text-gray-400">Avg Proficiency</p>
                </div>
              </div>
            </motion.div>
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
            Hover over the chart points to see detailed proficiency levels
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsRadar;
