
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Error alert component to display API or validation errors
 * 
 * @param {Object} props - Component props
 * @param {string} props.message - The error message to display
 * @param {Function} props.onDismiss - Function to call when dismissing the error
 * @returns {JSX.Element} Error alert component
 */
interface ErrorAlertProps {
  message: string;
  onDismiss: () => void;
}

const ErrorAlert = ({ message, onDismiss }: ErrorAlertProps) => {
  return (
    <motion.div 
      className="bg-macrocosmos-error/15 border-l-4 border-macrocosmos-error rounded-md p-4"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      transition={{ duration: 0.3 }}
      role="alert"
    >
      <div className="flex items-start">
        <div className="flex-1">
          <p className="text-macrocosmos-error font-medium text-sm">Error</p>
          <p className="text-macrocosmos-text text-sm mt-1">{message}</p>
        </div>
        <motion.button
          onClick={onDismiss}
          className="text-macrocosmos-warning hover:text-macrocosmos-warning/80 p-1 rounded-full"
          whileHover={{ scale: 1.1, backgroundColor: "rgba(245, 166, 35, 0.1)" }}
          whileTap={{ scale: 0.95 }}
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ErrorAlert;
