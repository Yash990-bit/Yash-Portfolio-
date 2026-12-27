import React, { useState } from 'react';
import { motion } from 'framer-motion';
import RobloxLoader from './components/RobloxLoader';
import HomePage from './components/HomePage';

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <div className="relative bg-[#050505]">
      <motion.div
        initial={{ scale: 0.94, opacity: 0.35 }}
        animate={loading ? { scale: 0.96, opacity: 0.55 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <HomePage />
      </motion.div>

      {loading && <RobloxLoader onComplete={handleLoadingComplete} />}
    </div>
  );
}

export default App;
