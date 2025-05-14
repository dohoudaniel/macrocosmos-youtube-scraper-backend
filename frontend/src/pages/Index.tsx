
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useIsMobile } from '@/hooks/use-mobile';
import VideoForm from '@/components/VideoForm';
import ChannelForm from '@/components/ChannelForm';
import ApiKeyBanner from '@/components/ApiKeyBanner';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

/**
 * Main application page with tabs for video and channel scraping
 * 
 * @returns {JSX.Element} Main application page
 */
const Index = () => {
  const [activeTab, setActiveTab] = useState<'video' | 'channel'>('video');
  const isMobile = useIsMobile();

  // Variants for animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        duration: 0.4
      } 
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };
  
  // Animated background elements
  const backgroundElements = [
    { size: '12rem', delay: 0, x: '75%', y: '20%', color: 'from-macrocosmos-primary/20 to-macrocosmos-secondary/10' },
    { size: '18rem', delay: 3, x: '10%', y: '70%', color: 'from-macrocosmos-secondary/15 to-macrocosmos-error/5' },
    { size: '8rem', delay: 7, x: '65%', y: '85%', color: 'from-macrocosmos-success/10 to-macrocosmos-primary/5' },
    { size: '10rem', delay: 12, x: '80%', y: '35%', color: 'from-macrocosmos-warning/10 to-transparent' },
  ];

  return (
    <div className="min-h-screen w-full font-sans relative overflow-x-hidden">
      {/* Animated cosmic background */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        {backgroundElements.map((el, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full bg-gradient-to-br ${el.color} blur-3xl opacity-30`}
            style={{ 
              width: el.size, 
              height: el.size, 
              left: el.x, 
              top: el.y,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.4, 0.3],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              delay: el.delay,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>
      
      {/* Header */}
      <header className="relative z-10 bg-macrocosmos-surface border-b border-macrocosmos-divider">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <img src="/logo.png" alt="Macrocosmos Logo" className="h-8 w-8" />
              <h1 className="text-xl font-bold">YT Scraper</h1>
            </div>
            <a 
              href="https://www.macrocosmos.ai/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-macrocosmos-primary hover:text-macrocosmos-secondary hover:underline transition-colors hidden sm:block"
            >
              Explore Macrocosmos Constellation
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <ApiKeyBanner />

          {/* Form Container */}
          <motion.div 
            variants={itemVariants}
            className="cosmic-card overflow-hidden"
          >
            {/* Tabs */}
            <div className="flex border-b border-macrocosmos-divider">
              <button
                onClick={() => setActiveTab('video')}
                className={`flex-1 py-3 px-4 text-sm font-medium focus:outline-none transition-colors ${
                  activeTab === 'video'
                    ? 'text-macrocosmos-primary border-b-2 border-macrocosmos-primary'
                    : 'text-macrocosmos-textSecondary hover:text-macrocosmos-text hover:bg-macrocosmos-divider/30'
                }`}
              >
                Video Scraper
              </button>
              <button
                onClick={() => setActiveTab('channel')}
                className={`flex-1 py-3 px-4 text-sm font-medium focus:outline-none transition-colors ${
                  activeTab === 'channel'
                    ? 'text-macrocosmos-primary border-b-2 border-macrocosmos-primary'
                    : 'text-macrocosmos-textSecondary hover:text-macrocosmos-text hover:bg-macrocosmos-divider/30'
                }`}
              >
                Channel Scraper
              </button>
            </div>

            {/* Form Content */}
            <div className="p-5">
              {activeTab === 'video' ? <VideoForm /> : <ChannelForm />}
            </div>
          </motion.div>

          {/* How To Use Section */}
          <motion.div 
            variants={itemVariants} 
            className="cosmic-card p-5"
          >
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="how-to-use" className="border-none">
                <AccordionTrigger className="py-2 text-lg font-medium">
                  How To Use
                </AccordionTrigger>
                <AccordionContent className="text-macrocosmos-textSecondary">
                  <ol className="space-y-4 pl-6">
                    <li className="list-decimal">
                      <span className="text-macrocosmos-text font-medium">Paste a URL</span>
                      <p className="mt-1 text-sm">Enter a YouTube video URL or ID in the input field.</p>
                    </li>
                    <li className="list-decimal">
                      <span className="text-macrocosmos-text font-medium">Run Scrape</span>
                      <p className="mt-1 text-sm">Click the "Scrape" button to extract data from YouTube.</p>
                    </li>
                    <li className="list-decimal">
                      <span className="text-macrocosmos-text font-medium">View Results</span>
                      <p className="mt-1 text-sm">Data will appear below including title, views, and other metadata.</p>
                    </li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-macrocosmos-divider py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-macrocosmos-textSecondary text-sm">
            © {new Date().getFullYear()} Macrocosmos AI · Data Universe Subnet 13
          </p>
          <a 
            href="https://www.macrocosmos.ai/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-macrocosmos-primary hover:text-macrocosmos-secondary text-xs inline-block mt-2 transition-colors hover:underline"
          >
            Back to Macrocosmos Constellation
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Index;
