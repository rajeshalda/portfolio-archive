import { motion } from 'framer-motion';

const PrintButton = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.9 }}
      onClick={handlePrint}
      className="print-button fixed bottom-24 right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-strategic-blue to-innovative-purple text-white shadow-2xl flex items-center justify-center group"
      aria-label="Print portfolio"
      title="Print Portfolio"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
        />
      </svg>

      {/* Tooltip */}
      <div className="absolute right-16 bg-black text-white text-xs px-3 py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Print Portfolio
      </div>
    </motion.button>
  );
};

export default PrintButton;
