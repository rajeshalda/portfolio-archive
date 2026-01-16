import { useState } from 'react';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create mailto link
    const mailtoLink = `mailto:rajeshalda844@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
    setStatus('Opening your email client...');

    // Reset form
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setStatus('');
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="glass-effect p-8 rounded-2xl max-w-2xl mx-auto"
    >
      <h3 className="text-3xl font-bold mb-6 text-center">
        <span className="gradient-text">Get In Touch</span>
      </h3>
      <p className="text-gray-400 text-center mb-8">
        Interested in working together? Let's connect!
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 glass-effect rounded-lg border border-white/10 focus:border-innovative-purple focus:outline-none text-white placeholder-gray-500 transition-colors"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 glass-effect rounded-lg border border-white/10 focus:border-innovative-purple focus:outline-none text-white placeholder-gray-500 transition-colors"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 glass-effect rounded-lg border border-white/10 focus:border-innovative-purple focus:outline-none text-white placeholder-gray-500 transition-colors"
            placeholder="Project Inquiry"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-4 py-3 glass-effect rounded-lg border border-white/10 focus:border-innovative-purple focus:outline-none text-white placeholder-gray-500 transition-colors resize-none"
            placeholder="Tell me about your project or inquiry..."
          />
        </div>

        {status && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-innovative-purple text-sm"
          >
            {status}
          </motion.p>
        )}

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full px-8 py-4 bg-gradient-to-r from-creative-warm to-innovative-purple rounded-lg text-white font-semibold text-lg shadow-xl hover:shadow-2xl transition-shadow"
        >
          Send Message
        </motion.button>
      </form>

      {/* Alternative Contact Methods */}
      <div className="mt-8 pt-8 border-t border-white/10 text-center">
        <p className="text-sm text-gray-400 mb-4">Or reach out directly:</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="mailto:rajeshalda844@gmail.com"
            className="text-sm text-innovative-purple hover:text-white transition-colors"
          >
            rajeshalda844@gmail.com
          </a>
          <span className="text-gray-600">|</span>
          <a
            href="tel:+918292701044"
            className="text-sm text-innovative-purple hover:text-white transition-colors"
          >
            +91-8292701044
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactForm;
