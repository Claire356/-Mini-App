import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Sparkles, Check, Heart } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
  angle: number;
  distance: number;
}

interface CelebrationEffectProps {
  votedOptionId: string;
  votedOptionLabel: string;
  onComplete: () => void;
}

export default function CelebrationEffect({
  votedOptionId,
  votedOptionLabel,
  onComplete,
}: CelebrationEffectProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate 60 beautiful particles with varying sizes and color spreads
    const generatedParticles: Particle[] = [];
    const colors = [
      'bg-purple-500 shadow-purple-500/50',
      'bg-indigo-500 shadow-indigo-500/50',
      'bg-pink-500 shadow-pink-500/50',
      'bg-blue-500 shadow-blue-500/50',
      'bg-cyan-500 shadow-cyan-500/50',
      'bg-violet-400 shadow-violet-400/50',
      'bg-rose-500 shadow-rose-500/50',
    ];

    for (let i = 0; i < 60; i++) {
      generatedParticles.push({
        id: i,
        x: Math.random() * 100, // percentage of screen starting
        y: Math.random() * 100,
        size: Math.random() * 12 + 6, // 6px to 18px size
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.4, // micro-stagger
        angle: Math.random() * 360, // random direct angle
        distance: Math.random() * 250 + 150, // fly distance in px
      });
    }

    setParticles(generatedParticles);

    // Auto complete the full ceremony after 3.8 seconds
    const timer = setTimeout(() => {
      onComplete();
    }, 3800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div 
      id="celebrationContainer"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden pointer-events-none"
    >
      {/* Full screen backdrop blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 bg-[#030611]/85 backdrop-blur-xl pointer-events-auto"
      />

      {/* Floating Sparkly Starburst Particles */}
      <div className="absolute inset-0 w-full h-full">
        {particles.map((p) => {
          // Calculate flight trajectory using trigonometry
          const rad = (p.angle * Math.PI) / 180;
          const targetX = Math.cos(rad) * p.distance;
          const targetY = Math.sin(rad) * p.distance;

          return (
            <motion.div
              key={p.id}
              initial={{
                x: '50vw',
                y: '50vh',
                scale: 0,
                opacity: 1,
              }}
              animate={{
                x: `calc(50vw + ${targetX}px)`,
                y: `calc(50vh + ${targetY}px)`,
                scale: [0, 1.2, 0.8, 0],
                opacity: [0, 1, 1, 0],
                rotate: p.angle * 2,
              }}
              transition={{
                delay: p.delay,
                duration: Math.random() * 1.5 + 1.2,
                ease: "easeOut",
              }}
              className={`absolute rounded-full shadow-lg ${p.color}`}
              style={{
                width: p.size,
                height: p.size,
              }}
            />
          );
        })}
      </div>

      {/* Primary Ceremony Dialog */}
      <motion.div
        initial={{ scale: 0.7, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.8, y: -30, opacity: 0 }}
        transition={{ type: "spring", damping: 15, stiffness: 100, delay: 0.2 }}
        className="relative mx-4 w-full max-w-md rounded-3xl border border-white/10 bg-gradient-to-tr from-[#14152e] via-[#1a1738] to-[#1d1431] p-8 text-center shadow-2xl shadow-indigo-600/20 backdrop-blur-3xl pointer-events-auto"
      >
        {/* Dynamic Glow Spotlight Inside Dialog */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl animate-pulse" />
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-32 h-32 bg-violet-600/10 rounded-full blur-2xl" />

        {/* Circular Centered Checkmark Badge */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-pink-500 shadow-lg shadow-indigo-500/20 ring-1 ring-white/20 mb-6 scale-95 hover:scale-105 transition-transform duration-300">
          <Check className="h-8 w-8 text-white stroke-[3px]" />
        </div>

        {/* Celebratory Text Info */}
        <span className="text-[10px] font-mono font-bold tracking-widest text-pink-400 uppercase bg-pink-500/10 border border-pink-500/20 px-3 py-1 rounded-full">
          🎟️ 选票已安全锁定
        </span>

        <h3 className="text-2xl font-display font-extrabold text-white mt-4 tracking-tight">
          投票成功，感谢参与！
        </h3>

        <p className="text-gray-400 text-sm mt-2 leading-relaxed px-2">
          您成功投给了 <span className="font-mono text-pink-400 font-bold bg-white/5 py-0.5 px-1.5 rounded">{votedOptionId}</span> 选项。
        </p>

        {/* Target Option Card Box Display */}
        <div className="mt-5 p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between gap-3 text-left">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20 flex items-center justify-center font-display font-bold text-sm shrink-0">
              {votedOptionId}
            </div>
            <div className="min-w-0">
              <span className="text-xs text-gray-500 block">您的支持方向</span>
              <span className="text-sm font-semibold text-white truncate block">
                {votedOptionLabel}
              </span>
            </div>
          </div>
          <Heart className="h-5 w-5 text-pink-500 fill-pink-500/30 animate-pulse shrink-0" />
        </div>

        {/* Timer status button */}
        <button
          onClick={onComplete}
          className="mt-6 w-full h-11 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-xs transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="h-4 w-4 text-violet-200" />
          <span>返回查看最新数据</span>
        </button>
      </motion.div>
    </div>
  );
}
