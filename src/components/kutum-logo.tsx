'use client';

import { motion } from 'framer-motion';

export function KutumLogo() {
  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-8xl md:text-9xl font-bold tracking-tighter"
      >
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-green-400 to-yellow-500">
          KUTUM
        </span>
      </motion.div>
      {/* Soft glow effect */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
        className="absolute inset-0 bg-gradient-to-r from-blue-500/40 via-teal-400/40 to-orange-400/40 blur-3xl rounded-full"
        style={{ filter: 'blur(100px)' }}
      />
    </div>
  );
}
