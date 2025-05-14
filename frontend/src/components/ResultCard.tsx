
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ChevronDown } from 'lucide-react';

/**
 * A card component to display the results of a YouTube scrape
 * 
 * @param {Object} props - Component props
 * @param {Object} props.data - The scraped data to display
 * @param {string} props.type - The type of data ('video' or 'channel')
 * @returns {JSX.Element} Formatted result card
 */
interface ResultCardProps {
  data: any;
  type: 'video' | 'channel';
}

const ResultCard = ({ data, type }: ResultCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:5000';

  // Format video data for display with new requirements
  const formatVideoData = () => {
    const {
      title,
      video_id,
      channel_name,
      views,
      likes,
      comment_count,
      published_date,
      description,
      thumbnail,
      duration,
      url,
      ...rest
    } = data;

    // Function to download transcript as PDF
    const handleDownloadTranscript = () => {
      if (!video_id) return;
      
      // Create the download URL using the backend API
      const downloadUrl = `${API_BASE}/api/download/pdf/${video_id}`;
      
      // Open the URL in a new tab or trigger download
      window.open(downloadUrl, '_blank');
    };

    return (
      <div>
        {thumbnail && (
          <motion.div 
            className="mb-5 rounded-md overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <img
              src={thumbnail}
              alt={title || "Video thumbnail"}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </motion.div>
        )}

        <motion.h2 
          className="text-xl font-bold mb-4 text-macrocosmos-text"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {title || "Untitled Video"}
        </motion.h2>
        
        {/* Key Video Info Section */}
        <motion.div 
          className="space-y-3 mb-5 p-4 rounded-md bg-macrocosmos-background/50 border border-macrocosmos-divider"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {video_id && (
            <div className="flex flex-wrap">
              <span className="font-medium w-32 text-macrocosmos-textSecondary">Video ID:</span>
              <span className="text-macrocosmos-text break-all">{video_id}</span>
            </div>
          )}
          
          {url && (
            <div className="flex flex-wrap">
              <span className="font-medium w-32 text-macrocosmos-textSecondary">Video URL:</span>
              <a 
                href={url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-macrocosmos-primary hover:text-macrocosmos-secondary break-all"
              >
                {url}
              </a>
            </div>
          )}
          
          {channel_name && (
            <div className="flex flex-wrap">
              <span className="font-medium w-32 text-macrocosmos-textSecondary">Channel:</span>
              <span className="text-macrocosmos-text">{channel_name}</span>
            </div>
          )}
          
          {duration && (
            <div className="flex flex-wrap">
              <span className="font-medium w-32 text-macrocosmos-textSecondary">Duration:</span>
              <span className="text-macrocosmos-text">{duration}</span>
            </div>
          )}
        </motion.div>
        
        {/* Download Transcript Button */}
        {video_id && (
          <motion.div 
            className="mb-5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.button
              onClick={handleDownloadTranscript}
              className="w-full sm:w-auto bg-macrocosmos-surface hover:bg-macrocosmos-primary text-macrocosmos-text border border-macrocosmos-primary/50 px-4 py-3 rounded-md font-medium transition-all flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02, backgroundColor: "rgb(74, 144, 226)" }}
              whileTap={{ scale: 0.98 }}
              animate={{
                boxShadow: ["0px 0px 0px rgba(74, 144, 226, 0)", "0px 0px 8px rgba(74, 144, 226, 0.3)", "0px 0px 0px rgba(74, 144, 226, 0)"],
              }}
              transition={{
                boxShadow: {
                  repeat: Infinity,
                  duration: 2.5,
                }
              }}
            >
              <Download className="h-5 w-5" />
              Download Transcript
            </motion.button>
          </motion.div>
        )}
        
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {views !== undefined && (
            <div className="bg-macrocosmos-background/50 border border-macrocosmos-divider p-3 rounded-md">
              <p className="text-sm text-macrocosmos-textSecondary">Views</p>
              <p className="font-semibold text-macrocosmos-text">{formatNumber(views)}</p>
            </div>
          )}
          
          {likes !== undefined && (
            <div className="bg-macrocosmos-background/50 border border-macrocosmos-divider p-3 rounded-md">
              <p className="text-sm text-macrocosmos-textSecondary">Likes</p>
              <p className="font-semibold text-macrocosmos-text">{formatNumber(likes)}</p>
            </div>
          )}
          
          {comment_count !== undefined && (
            <div className="bg-macrocosmos-background/50 border border-macrocosmos-divider p-3 rounded-md">
              <p className="text-sm text-macrocosmos-textSecondary">Comments</p>
              <p className="font-semibold text-macrocosmos-text">{formatNumber(comment_count)}</p>
            </div>
          )}
          
          {published_date && (
            <div className="bg-macrocosmos-background/50 border border-macrocosmos-divider p-3 rounded-md">
              <p className="text-sm text-macrocosmos-textSecondary">Published</p>
              <p className="font-semibold text-macrocosmos-text">{published_date}</p>
            </div>
          )}
        </motion.div>
        
        {description && (
          <motion.div 
            className="mt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="font-medium mb-2 text-macrocosmos-text">Description</h3>
            <p className={`text-macrocosmos-textSecondary whitespace-pre-line ${!expanded && 'line-clamp-3'}`}>
              {description}
            </p>
            {description.split('\n').length > 3 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-macrocosmos-primary hover:text-macrocosmos-secondary text-sm mt-1 focus:outline-none flex items-center"
              >
                {expanded ? 'Show less' : 'Read more'}
                <ChevronDown className={`ml-1 h-3 w-3 transform ${expanded ? 'rotate-180' : ''}`} />
              </button>
            )}
          </motion.div>
        )}
        
        {/* Show additional data if available */}
        {Object.keys(rest).length > 0 && (
          <motion.div 
            className="mt-6 border-t border-macrocosmos-divider pt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              onClick={() => setExpanded(!expanded)}
              className="text-macrocosmos-primary hover:text-macrocosmos-secondary text-sm flex items-center gap-1"
              whileHover={{ gap: '0.375rem' }}
            >
              {expanded ? 'Hide' : 'Show'} additional data
              <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
            </motion.button>
            
            <AnimatePresence>
              {expanded && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 grid gap-2 text-sm">
                    {Object.entries(rest).map(([key, value]) => (
                      <div key={key} className="flex border-b border-macrocosmos-divider/50 pb-2">
                        <span className="font-medium w-1/3 text-macrocosmos-textSecondary">{formatKey(key)}:</span>
                        <span className="w-2/3 text-macrocosmos-text break-words">
                          {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    );
  };

  // Format channel data for display
  const formatChannelData = () => {
    const {
      channel_name,
      subscribers,
      total_videos,
      join_date,
      description,
      profile_picture,
      banner_image,
      recent_videos,
      ...rest
    } = data;

    return (
      <div>
        {banner_image && (
          <motion.div 
            className="mb-4 rounded-md overflow-hidden h-32 sm:h-40 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <img
              src={banner_image}
              alt="Channel banner"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        )}
        
        <motion.div 
          className="flex flex-col sm:flex-row sm:items-center mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {profile_picture && (
            <div className="mb-4 sm:mb-0 sm:mr-4">
              <img
                src={profile_picture}
                alt="Channel profile"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-macrocosmos-primary shadow-lg"
                loading="lazy"
              />
            </div>
          )}
          
          <div>
            <h2 className="text-xl font-bold text-macrocosmos-text">{channel_name || "Untitled Channel"}</h2>
            
            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2 text-sm text-macrocosmos-textSecondary">
              {subscribers !== undefined && (
                <p>
                  <span className="font-medium text-macrocosmos-text">{formatNumber(subscribers)}</span> subscribers
                </p>
              )}
              {total_videos !== undefined && (
                <p>
                  <span className="font-medium text-macrocosmos-text">{formatNumber(total_videos)}</span> videos
                </p>
              )}
              {join_date && (
                <p>Joined {join_date}</p>
              )}
            </div>
          </div>
        </motion.div>
        
        {description && (
          <motion.div 
            className="mt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-medium mb-2 text-macrocosmos-text">Description</h3>
            <p className={`text-macrocosmos-textSecondary whitespace-pre-line ${!expanded && 'line-clamp-3'}`}>
              {description}
            </p>
            {description.split('\n').length > 3 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-macrocosmos-primary hover:text-macrocosmos-secondary text-sm mt-1 focus:outline-none flex items-center"
              >
                {expanded ? 'Show less' : 'Read more'}
                <ChevronDown className={`ml-1 h-3 w-3 transform ${expanded ? 'rotate-180' : ''}`} />
              </button>
            )}
          </motion.div>
        )}
        
        {recent_videos && recent_videos.length > 0 && (
          <motion.div 
            className="mt-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-medium mb-3 text-macrocosmos-text">Recent Videos</h3>
            <div className="space-y-3">
              {recent_videos.slice(0, expanded ? undefined : 3).map((video: any, index: number) => (
                <motion.div 
                  key={index} 
                  className="bg-macrocosmos-background/50 border border-macrocosmos-divider p-3 rounded-md hover:bg-macrocosmos-surface transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <p className="font-medium text-macrocosmos-text">{video.title}</p>
                  <div className="flex gap-x-4 text-sm text-macrocosmos-textSecondary mt-1">
                    {video.views !== undefined && (
                      <p>{formatNumber(video.views)} views</p>
                    )}
                    {video.published && (
                      <p>{video.published}</p>
                    )}
                  </div>
                </motion.div>
              ))}
              
              {recent_videos.length > 3 && (
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="text-macrocosmos-primary hover:text-macrocosmos-secondary text-sm mt-1 focus:outline-none flex items-center"
                >
                  {expanded ? 'Show less' : `Show ${recent_videos.length - 3} more videos`}
                  <ChevronDown className={`ml-1 h-3 w-3 transform ${expanded ? 'rotate-180' : ''}`} />
                </button>
              )}
            </div>
          </motion.div>
        )}
        
        {/* Show additional data if available */}
        {Object.keys(rest).length > 0 && (
          <motion.div 
            className="mt-6 border-t border-macrocosmos-divider pt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.button
              onClick={() => setExpanded(!expanded)}
              className="text-macrocosmos-primary hover:text-macrocosmos-secondary text-sm flex items-center gap-1"
              whileHover={{ gap: '0.375rem' }}
            >
              {expanded ? 'Hide' : 'Show'} additional data
              <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
            </motion.button>
            
            <AnimatePresence>
              {expanded && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 grid gap-2 text-sm">
                    {Object.entries(rest).map(([key, value]) => (
                      <div key={key} className="flex border-b border-macrocosmos-divider/50 pb-2">
                        <span className="font-medium w-1/3 text-macrocosmos-textSecondary">{formatKey(key)}:</span>
                        <span className="w-2/3 text-macrocosmos-text break-words">
                          {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    );
  };

  // Format numbers for display (e.g., 1000 -> 1K)
  const formatNumber = (num: number): string => {
    if (!num && num !== 0) return 'N/A';
    if (num === 0) return '0';
    
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  // Format API keys to be more readable
  const formatKey = (key: string): string => {
    return key
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <motion.div 
      className="cosmic-card p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", damping: 12 }}
    >
      {type === 'video' ? formatVideoData() : formatChannelData()}
    </motion.div>
  );
};

export default ResultCard;
