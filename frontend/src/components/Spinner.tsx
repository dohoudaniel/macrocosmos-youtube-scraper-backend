
import { motion } from 'framer-motion';

/**
 * A loading spinner component to show during API requests
 * 
 * @returns {JSX.Element} Animated spinner element
 */
const Spinner = () => {
  const spinnerPathVariants = {
    initial: {
      pathLength: 0,
      opacity: 0,
    },
    animate: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
        repeat: Infinity,
      },
    },
  };

  return (
    <div className="flex justify-center items-center py-6" aria-busy="true" aria-label="Loading">
      <div className="flex flex-col items-center">
        <motion.div className="relative w-12 h-12">
          {/* Orbit circles */}
          <motion.div
            className="absolute inset-0 rounded-full border border-macrocosmos-primary/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          
          <motion.div
            className="absolute inset-1 rounded-full border border-macrocosmos-secondary/30"
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Animated spinner */}
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0"
          >
            <motion.circle
              cx="24"
              cy="24"
              r="20"
              stroke="#4A90E2"
              strokeWidth="2"
              strokeLinecap="round"
              variants={spinnerPathVariants}
              initial="initial"
              animate="animate"
              fill="transparent"
            />
          </svg>
          
          {/* Center dot */}
          <motion.div 
            className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-macrocosmos-primary"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
        
        <motion.p
          className="mt-4 text-sm text-macrocosmos-text font-medium"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Collecting data from the cosmos...
        </motion.p>
      </div>
    </div>
  );
};

export default Spinner;
