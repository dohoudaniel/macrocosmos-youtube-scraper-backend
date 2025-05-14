
import { useState } from 'react';
import { scrapeChannel } from '../api';
import { Search } from 'lucide-react';
import Spinner from './Spinner';
import ErrorAlert from './ErrorAlert';
import ResultCard from './ResultCard';
import { motion } from 'framer-motion';

/**
 * Form component for scraping YouTube channels
 * 
 * Allows users to input a YouTube channel URL or ID and view the scraped data
 * @returns {JSX.Element} Channel scraping form component
 */
const ChannelForm = () => {
  const [channelInput, setChannelInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any | null>(null);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset previous results and errors
    setResult(null);
    setError(null);
    
    // Validate input
    if (!channelInput.trim()) {
      setError('Please enter a YouTube channel URL or ID');
      return;
    }
    
    // Start loading state
    setLoading(true);
    
    try {
      // Call API to scrape channel data
      const response = await scrapeChannel(channelInput.trim());
      setResult(response.data);
    } catch (err: any) {
      // Handle errors from API or network
      console.error('Error scraping channel:', err);
      const errorMessage = err.response?.data?.error || 
        err.message || 
        'An error occurred while scraping the channel';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mb-4"
        >
          <ErrorAlert message={error} onDismiss={() => setError(null)} />
        </motion.div>
      )}
      
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="space-y-3">
          <label htmlFor="channelInput" className="block text-sm font-medium">
            YouTube Channel URL or ID
          </label>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
            <input
              id="channelInput"
              type="text"
              value={channelInput}
              onChange={(e) => setChannelInput(e.target.value)}
              placeholder="https://www.youtube.com/c/channelName"
              className="cosmic-input"
              disabled={loading}
              aria-label="Enter YouTube channel URL or ID"
              aria-busy={loading}
            />
            
            <motion.button
              type="submit"
              className="cosmic-button-primary flex items-center justify-center gap-2 sm:min-w-28"
              disabled={loading}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              initial={{ boxShadow: "0px 0px 0px rgba(0,0,0,0)" }}
              animate={{
                boxShadow: loading ? "none" : [
                  "0px 0px 0px rgba(74,144,226,0)",
                  "0px 0px 8px rgba(74,144,226,0.5)",
                  "0px 0px 0px rgba(74,144,226,0)"
                ],
              }}
              transition={{
                boxShadow: {
                  repeat: Infinity,
                  duration: 2,
                }
              }}
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 rounded-full border-2 border-t-transparent border-macrocosmos-text animate-spin" />
                  Scraping...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  Run Scrape
                </>
              )}
            </motion.button>
          </div>
          
          <p className="text-xs text-macrocosmos-textSecondary">
            Enter a YouTube channel URL or channel ID
          </p>
        </div>
      </form>
      
      {loading && (
        <div className="py-8">
          <Spinner />
        </div>
      )}
      
      {!loading && result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", damping: 12 }}
        >
          <ResultCard data={result} type="channel" />
        </motion.div>
      )}
    </div>
  );
};

export default ChannelForm;
