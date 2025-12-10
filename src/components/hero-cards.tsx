'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const notifications = [
  { text: 'Don’t miss Grandma’s birthday 🎉', position: 'top-[-20%] left-[10%]', rotation: -8, scale: 0.9 },
  { text: 'Vaccination reminder for your child 💉', position: 'top-[0%] right-[5%]', rotation: 10, scale: 1.0 },
  { text: 'Time to update size measurements ⚠️', position: 'top-[30%] left-[-15%]', rotation: 5, scale: 0.85 },
  { text: 'Health check due next week 📄', position: 'top-[50%] right-[-10%]', rotation: -12, scale: 0.95 },
  { text: 'Health check due next week 📄', position: 'top-[75%] left-[0%]', rotation: 12, scale: 0.9 },
  { text: 'Growth spurt expected – track height 📊', position: 'bottom-[-25%] right-[20%]', rotation: -6, scale: 1.0 },
  { text: 'Document renewal – track height 💘✍️', position: 'bottom-[-10%] left-[-5%]', rotation: 15, scale: 0.8 },
];

const cardVariants = {
  initial: { opacity: 0, y: 20, scale: 0.95 },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

export function HeroCards() {
  return (
    <div className="absolute inset-0 w-full h-full">
      {notifications.map((note, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          className={cn(
            'absolute p-3 rounded-xl shadow-2xl shadow-black/30',
            'bg-white/10 backdrop-blur-md border border-white/10',
            'text-foreground text-sm text-center leading-tight',
            'w-48 transform-gpu',
            note.position
          )}
          style={{ 
            rotate: note.rotation, 
            scale: note.scale,
            animation: `float ${6 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        >
          {note.text}
        </motion.div>
      ))}
    </div>
  );
}
