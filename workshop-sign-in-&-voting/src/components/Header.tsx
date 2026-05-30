import { motion } from 'motion/react';
import { Users, Vote, Sparkles } from 'lucide-react';
import { Participant } from '../types';

interface HeaderProps {
  participants: Participant[];
  onShowSimulator: () => void;
  showSimulator: boolean;
}

export default function Header({ participants, onShowSimulator, showSimulator }: HeaderProps) {
  const totalParticipants = participants.length;
  const totalVotes = participants.filter((p) => p.votedOptionId !== null).length;
  const voteRate = totalParticipants > 0 ? Math.round((totalVotes / totalParticipants) * 100) : 0;

  return (
    <header className="relative w-full max-w-6xl mx-auto mb-8">
      {/* Glossy Header Container */}
      <div 
        id="appHeader"
        className="relative overflow-hidden rounded-3xl border border-glass-border bg-glass-bg backdrop-blur-xl px-6 py-6 md:px-8 md:py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-2xl"
      >
        {/* Ambient glow highlight internal to header */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl" />

        {/* Title Brand Info */}
        <div className="flex items-start md:items-center gap-4 relative z-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-pink-600 shadow-lg shadow-indigo-500/20 ring-1 ring-white/20">
            <Sparkles className="h-7 w-7 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight">
                Vibe Coding <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-pink-400 bg-clip-text text-transparent">2026</span>
              </h1>
              <span className="hidden sm:inline-flex items-center rounded-full bg-violet-400/10 px-2 py-0.5 text-xs font-medium font-mono text-violet-300 ring-1 ring-inset ring-violet-400/20">
                LIVE
              </span>
            </div>
            <p className="mt-1 text-sm text-gray-400 font-sans">
              🎉 暖场互动签到与项目方向投票 Mini-App
            </p>
          </div>
        </div>

        {/* Stats and Action Row */}
        <div className="flex flex-wrap items-center gap-4 md:gap-6 relative z-10">
          {/* Sign in Stat */}
          <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-2xl px-4 py-3 min-w-[120px] shadow-sm">
            <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-500/20">
              <Users className="h-5 w-5 text-violet-400" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                已签到
              </div>
              <motion.div 
                key={totalParticipants}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-lg font-bold text-white font-display"
              >
                {totalParticipants} <span className="text-xs font-normal text-gray-400">人</span>
              </motion.div>
            </div>
          </div>

          {/* Voting Stat */}
          <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-2xl px-4 py-3 min-w-[120px] shadow-sm">
            <div className="p-2 rounded-xl bg-pink-500/10 border border-pink-500/20">
              <Vote className="h-5 w-5 text-pink-400" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                已投票 (率)
              </div>
              <motion.div 
                key={totalVotes}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-lg font-bold text-white font-display"
              >
                {totalVotes} <span className="text-xs font-normal text-gray-400">票 ({voteRate}%)</span>
              </motion.div>
            </div>
          </div>

          {/* Simulate Controller Button */}
          <button
            id="simulationToggle"
            onClick={onShowSimulator}
            className={`flex h-11 px-4 items-center justify-center gap-2 rounded-2xl font-medium text-xs transition-all duration-300 ring-1 cursor-pointer ${
              showSimulator 
                ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-lg ring-white/20' 
                : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white ring-white/10 hover:ring-white/25'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>开发者沙盒</span>
          </button>
        </div>
      </div>
    </header>
  );
}
