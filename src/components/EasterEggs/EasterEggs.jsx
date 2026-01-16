import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EasterEggs = () => {
  const [konamiActivated, setKonamiActivated] = useState(false);
  const [secretMessage, setSecretMessage] = useState(null);
  const [clickCount, setClickCount] = useState(0);
  const [particles, setParticles] = useState([]);

  // Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A
  useEffect(() => {
    const konamiCode = [
      'ArrowUp', 'ArrowUp',
      'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight',
      'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ];
    let konamiIndex = 0;

    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          setKonamiActivated(true);
          konamiIndex = 0;
          setTimeout(() => setKonamiActivated(false), 10000);
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Logo Click Easter Egg (click 10 times)
  useEffect(() => {
    const logo = document.querySelector('nav .gradient-text');
    if (!logo) return;

    const handleClick = () => {
      setClickCount(prev => {
        const newCount = prev + 1;
        if (newCount >= 10) {
          setSecretMessage('🎉 You found the secret! I love curious people!');
          setTimeout(() => setSecretMessage(null), 5000);
          return 0;
        }
        return newCount;
      });
    };

    logo.addEventListener('click', handleClick);
    return () => logo.removeEventListener('click', handleClick);
  }, []);

  // Double Click Anywhere for Fireworks
  useEffect(() => {
    let lastClick = 0;

    const handleDoubleClick = (e) => {
      const now = Date.now();
      if (now - lastClick < 300) {
        createFirework(e.clientX, e.clientY);
      }
      lastClick = now;
    };

    const createFirework = (x, y) => {
      const newParticles = [];
      const particleCount = 30;

      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2;
        const velocity = 2 + Math.random() * 3;
        const colors = ['#FF6B6B', '#4ECDC4', '#A78BFA', '#3B82F6'];

        newParticles.push({
          id: Date.now() + i,
          x,
          y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 4 + Math.random() * 4
        });
      }

      setParticles(prev => [...prev, ...newParticles]);

      // Remove particles after animation
      setTimeout(() => {
        setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
      }, 1000);
    };

    window.addEventListener('click', handleDoubleClick);
    return () => window.removeEventListener('click', handleDoubleClick);
  }, []);

  // Type "rajesh" anywhere
  useEffect(() => {
    let typed = '';
    const secretWord = 'rajesh';

    const handleKeyPress = (e) => {
      typed += e.key.toLowerCase();
      if (typed.length > secretWord.length) {
        typed = typed.slice(-secretWord.length);
      }

      if (typed === secretWord) {
        setSecretMessage('👨‍💻 Hey! That\'s my name! Nice to meet you!');
        setTimeout(() => setSecretMessage(null), 5000);
        typed = '';
      }
    };

    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, []);

  return (
    <>
      {/* Konami Code Activation */}
      <AnimatePresence>
        {konamiActivated && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center"
          >
            <div className="text-center">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 360, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity
                }}
                className="text-9xl mb-6"
              >
                🎮
              </motion.div>
              <motion.h2
                className="text-6xl font-bold gradient-text mb-4"
                animate={{
                  opacity: [1, 0.5, 1]
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity
                }}
              >
                KONAMI CODE!
              </motion.h2>
              <motion.p
                className="text-2xl text-white"
                animate={{
                  y: [0, -10, 0]
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity
                }}
              >
                You're a true gamer! 🕹️
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secret Message Toast */}
      <AnimatePresence>
        {secretMessage && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[9999] max-w-md"
          >
            <div className="glass-effect px-6 py-4 rounded-2xl shadow-2xl border border-white/20">
              <p className="text-white text-center font-semibold">{secretMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Firework Particles */}
      <AnimatePresence>
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            initial={{
              x: particle.x,
              y: particle.y,
              scale: 1,
              opacity: 1
            }}
            animate={{
              x: particle.x + particle.vx * 50,
              y: particle.y + particle.vy * 50 + 25, // gravity
              scale: 0,
              opacity: 0
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="fixed pointer-events-none z-[9998] rounded-full"
            style={{
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              boxShadow: `0 0 10px ${particle.color}`
            }}
          />
        ))}
      </AnimatePresence>

      {/* Hidden Achievement Tracker */}
      <div className="hidden">
        {/* This tracks user interactions for fun stats */}
        <div data-clicks={clickCount} />
        <div data-konami={konamiActivated ? 'activated' : 'inactive'} />
      </div>

      {/* Hover Effects for Specific Elements */}
      <style>{`
        /* Gradient text pulses on hover */
        .gradient-text:hover {
          animation: pulse-gradient 0.5s ease-in-out;
        }

        @keyframes pulse-gradient {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        /* Random sparkle effect on headings */
        h1:hover::after,
        h2:hover::after {
          content: '✨';
          position: absolute;
          animation: sparkle 1s ease-in-out;
          pointer-events: none;
        }

        @keyframes sparkle {
          0% { transform: translate(0, 0) scale(0); opacity: 0; }
          50% { transform: translate(10px, -10px) scale(1); opacity: 1; }
          100% { transform: translate(20px, -20px) scale(0); opacity: 0; }
        }
      `}</style>
    </>
  );
};

export default EasterEggs;
