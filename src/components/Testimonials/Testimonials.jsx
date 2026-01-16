import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Senior Manager',
      role: 'Technical Lead at Nathcorp',
      company: 'Nathcorp Pvt. Ltd.',
      text: 'Rajesh demonstrates exceptional skills in Azure cloud infrastructure. His ability to implement complex solutions and maintain system reliability is outstanding.',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      id: 2,
      name: 'Training Coordinator',
      role: 'SAP Instructor',
      company: 'Techning IT Solutions',
      text: 'Quick learner with strong grasp of SAP MM concepts. Rajesh completed the procure-to-pay training with distinction and showed excellent practical understanding.',
      rating: 5,
      avatar: '👩‍🏫'
    },
    {
      id: 3,
      name: 'Team Lead',
      role: 'Network Operations',
      company: 'Nathcorp Pvt. Ltd.',
      text: 'His CCNA knowledge and hands-on networking skills are impressive. Rajesh handled complex routing protocols and VLAN configurations with expertise.',
      rating: 5,
      avatar: '👨‍💻'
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
            <span className="gradient-text">What People Say</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Feedback from colleagues and mentors I've worked with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect p-8 rounded-2xl relative"
            >
              {/* Quote Icon */}
              <div className="text-6xl text-innovative-purple/20 absolute top-4 right-4">
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.2 + i * 0.1 }}
                    className="text-yellow-400 text-xl"
                  >
                    ⭐
                  </motion.span>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 mb-6 leading-relaxed italic relative z-10">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                  <p className="text-xs text-innovative-purple">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add Your Testimonial CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 text-sm">
            Worked with me? I'd love to hear your feedback!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
