import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';

const AnimatedNumber = ({ value, duration = 2 }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: duration * 1000 });
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest);
      }
    });
    return unsubscribe;
  }, [springValue]);

  return <span ref={ref}>0</span>;
};

const StatsCounter = () => {
  const stats = [
    {
      value: 2,
      suffix: '+',
      label: 'Years Experience',
      icon: '💼',
      color: 'from-creative-warm to-creative-warm/50'
    },
    {
      value: 4,
      suffix: '+',
      label: 'Projects Completed',
      icon: '🚀',
      color: 'from-innovative-purple to-innovative-purple/50'
    },
    {
      value: 2,
      suffix: '',
      label: 'Certifications',
      icon: '🏆',
      color: 'from-technical-cool to-technical-cool/50'
    },
    {
      value: 15,
      suffix: '+',
      label: 'Technologies',
      icon: '⚡',
      color: 'from-strategic-blue to-strategic-blue/50'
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
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">By The Numbers</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Delivering results across cloud, networking, and enterprise systems
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass-effect p-8 rounded-2xl text-center relative overflow-hidden group"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

              {/* Icon */}
              <motion.div
                className="text-5xl mb-4"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                {stat.icon}
              </motion.div>

              {/* Number */}
              <div className="text-5xl md:text-6xl font-bold mb-2 gradient-text">
                <AnimatedNumber value={stat.value} />
                {stat.suffix}
              </div>

              {/* Label */}
              <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
