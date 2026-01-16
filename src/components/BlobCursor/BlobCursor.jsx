import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const BlobCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <>
      {/* Main Cursor Blob */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          backgroundColor: '#fff'
        }}
      />

      {/* Trail Blob 1 */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-[9998] opacity-60"
        style={{
          x: useSpring(cursorX, { damping: 30, stiffness: 400 }),
          y: useSpring(cursorY, { damping: 30, stiffness: 400 }),
          background: 'linear-gradient(135deg, #FF6B6B, #A78BFA)'
        }}
      />

      {/* Trail Blob 2 */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9997] opacity-40"
        style={{
          x: useSpring(cursorX, { damping: 35, stiffness: 300 }),
          y: useSpring(cursorY, { damping: 35, stiffness: 300 }),
          background: 'linear-gradient(135deg, #4ECDC4, #3B82F6)'
        }}
      />

      {/* Trail Blob 3 */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9996] opacity-20"
        style={{
          x: useSpring(cursorX, { damping: 40, stiffness: 200 }),
          y: useSpring(cursorY, { damping: 40, stiffness: 200 }),
          backgroundColor: '#A78BFA'
        }}
      />

      {/* CSS to hide default cursor */}
      <style>{`
        * {
          cursor: none !important;
        }
        a:hover, button:hover {
          cursor: none !important;
        }
      `}</style>
    </>
  );
};

export default BlobCursor;
