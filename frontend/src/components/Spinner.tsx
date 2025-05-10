
import { motion } from 'framer-motion';

/**
 * A loading spinner component to show during API requests
 * 
 * @returns {JSX.Element} Animated spinner element
 */
const Spinner = () => {
  return (
    <div className="flex justify-center items-center p-4" aria-busy="true" aria-label="Loading">
      <motion.div 
        className="h-8 w-8 rounded-full border-4 border-[#C2B8BE]"
        animate={{ 
          rotate: 360,
          borderTopColor: ['#E34C4E', '#404059', '#E34C4E'],
        }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          ease: "linear",
        }}
      />
    </div>
  );
};

export default Spinner;
