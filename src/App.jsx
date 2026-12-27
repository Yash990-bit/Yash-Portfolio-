import React, { useState } from 'react';
import { motion } from 'framer-motion';
import RobloxLoader from './components/RobloxLoader';
import HomePage from './components/HomePage';
import CustomCursor from './components/CustomCursor';

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <div className="relative bg-[#050505]">
      <CustomCursor />

      <motion.div
        initial={{ scale: 0.92, opacity: 0.3, filter: 'blur(10px)' }}
        animate={
          loading
            ? { scale: 0.95, opacity: 0.5, filter: 'blur(6px)' }
            : { scale: 1, opacity: 1, filter: 'none' }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <HomePage />
      </motion.div>

      {loading && <RobloxLoader onComplete={handleLoadingComplete} />}
    </div>
  );
}

export default App;
