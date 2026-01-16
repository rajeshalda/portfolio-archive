import { motion } from 'framer-motion';

const ComingSoon = ({ id, title, description, features }) => {
  return (
    <section id={id} className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="glass-effect p-12 rounded-2xl">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-20 h-20 mx-auto mb-8 border-4 border-innovative-purple/30 border-t-innovative-purple rounded-full"
          />

          <h2 className="text-5xl font-bold mb-6">
            <span className="gradient-text">{title}</span>
          </h2>

          <p className="text-xl text-gray-300 mb-8">
            {description}
          </p>

          <div className="space-y-4 text-left max-w-2xl mx-auto">
            <p className="text-sm text-gray-400 font-semibold mb-3">Coming in Phase 2 & 3:</p>
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="w-2 h-2 mt-2 rounded-full bg-innovative-purple flex-shrink-0" />
                <p className="text-gray-400">{feature}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-12 inline-block px-6 py-3 glass-effect rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm text-gray-400">Building this now...</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ComingSoon;
