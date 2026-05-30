import { motion } from 'motion/react';
import { Award, CheckCircle2, ChevronRight, Lock, Eye, BarChart3, HelpCircle } from 'lucide-react';
import { Participant } from '../types';
import { VOTE_OPTIONS } from '../data';

interface VotingSectionProps {
  participants: Participant[];
  currentUserId: string | null;
  onVote: (optionId: string) => void;
  revealResultsWithoutVoting: boolean;
  onToggleRevealResults: () => void;
}

export default function VotingSection({
  participants,
  currentUserId,
  onVote,
  revealResultsWithoutVoting,
  onToggleRevealResults,
}: VotingSectionProps) {
  // Find current active user
  const currentUser = participants.find((p) => p.id === currentUserId);
  const hasVoted = currentUser && currentUser.votedOptionId !== null;

  // Whether we should show results: either they voted, or they clicked reveal
  const shouldShowResults = hasVoted || revealResultsWithoutVoting || participants.length === 0;

  // Calculate vote statistics
  const totalVotes = participants.filter((p) => p.votedOptionId !== null).length;

  const voteCounts = VOTE_OPTIONS.reduce((acc, option) => {
    acc[option.id] = participants.filter((p) => p.votedOptionId === option.id).length;
    return acc;
  }, {} as Record<string, number>);

  // Determine the highest vote count to award "Leader" medal
  const maxVotes = Math.max(...Object.values(voteCounts), 0);
  const leadingOptions = Object.keys(voteCounts).filter(
    (key) => voteCounts[key] === maxVotes && maxVotes > 0
  );

  return (
    <div id="votingSection" className="h-full">
      <div className="rounded-3xl border border-glass-border bg-glass-card/50 backdrop-blur-md p-6 shadow-xl relative overflow-hidden h-full flex flex-col">
        {/* Glow behind section */}
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl" />

        {/* Section title */}
        <div className="flex flex-col gap-1 mb-6 relative z-10">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-pink-400 bg-pink-400/10 px-2 py-0.5 rounded border border-pink-400/15">
              💡 投票调研
            </span>
            <span className="text-xs text-gray-400 font-mono flex items-center gap-1.5">
              <BarChart3 className="h-3.5 w-3.5" />
              共收到 {totalVotes} 票
            </span>
          </div>
          <h2 className="font-display font-bold text-lg md:text-xl text-white mt-2 leading-snug">
            今天你最喜欢哪个 vibe coding 项目方向？
          </h2>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            每位签到用户仅有 1 票，选择后实时解锁其他各组的支持进度。
          </p>
        </div>

        {/* Outer Area containing Options List */}
        <div className="flex-1 flex flex-col gap-4 relative z-10">
          {VOTE_OPTIONS.map((option) => {
            const votes = voteCounts[option.id] || 0;
            const percentage = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
            const isLeading = leadingOptions.includes(option.id);
            const isMyVote = currentUser?.votedOptionId === option.id;

            return (
              <div
                key={option.id}
                className="relative rounded-2xl overflow-hidden border border-white/5 bg-white/5 transition-all duration-300"
              >
                {/* Real-time Animated Bar Meter behind text */}
                {shouldShowResults && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r opacity-15 ${option.color}`}
                  />
                )}

                {/* Option Content Layout */}
                <div className="relative p-4 flex items-center justify-between gap-4 z-10">
                  <div className="flex items-start gap-3.5 min-w-0">
                    {/* Circle badge letter */}
                    <div className={`h-11 w-11 rounded-xl bg-gradient-to-tr ${option.color} flex items-center justify-center text-white font-display font-bold shrink-0 shadow-md`}>
                      {option.id}
                    </div>
                    
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white truncate">
                          {option.label}
                        </span>
                        {isMyVote && (
                          <span className="inline-flex items-center gap-1 bg-pink-500/25 border border-pink-500/20 text-pink-300 text-[9px] font-medium px-1.5 py-0.5 rounded font-mono">
                            我的选择 ✓
                          </span>
                        )}
                        {shouldShowResults && isLeading && (
                          <span className="inline-flex items-center gap-1 bg-yellow-500/10 border border-yellow-500/10 text-yellow-400 text-[9px] px-1.5 py-0.5 rounded">
                            <Award className="h-3 w-3" />
                            领先中
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-1">
                        {option.description}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Buttons vs Percentage Display Box */}
                  <div className="shrink-0 flex items-center gap-3">
                    {shouldShowResults ? (
                      /* Display Results stats */
                      <div className="text-right flex flex-col justify-center min-w-[55px]">
                        <motion.span 
                          key={votes}
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          className="font-display font-extrabold text-white text-base md:text-lg block"
                        >
                          {percentage}%
                        </motion.span>
                        <span className="text-[10px] text-gray-500 block font-mono">
                          {votes} 票
                        </span>
                      </div>
                    ) : (
                      /* Button to cast vote */
                      <button
                        onClick={() => {
                          if (!currentUser) return; // Guaranteed from wrapper checks
                          onVote(option.id);
                        }}
                        disabled={!currentUser}
                        className={`h-10 px-4 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer ${
                          currentUser 
                            ? `bg-white/5 hover:bg-gradient-to-r ${option.color} text-white border border-white/15 hover:border-transparent hover:shadow-lg hover:translate-x-1` 
                            : 'bg-white/5 text-gray-500 border border-transparent cursor-not-allowed'
                        }`}
                      >
                        <span>支持一票</span>
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Voting Rules Warning Board & Switch Results Button */}
        <div className="mt-6 pt-5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[11px] text-gray-500">
            {currentUser ? (
              hasVoted ? (
                <span className="text-emerald-400 font-medium flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> 已完成投票！大屏结果刷新中。
                </span>
              ) : (
                <span className="text-purple-300 font-medium flex items-center gap-1">
                  <HelpCircle className="h-3.5 w-3.5 animate-pulse" /> 点击相应项目的「支持一票」按钮即可锁定。
                </span>
              )
            ) : (
              <span className="text-amber-400 font-medium flex items-center gap-1">
                <Lock className="h-3.5 w-3.5" /> 请先在前左侧「签到区」签到，方可获取投票权。
              </span>
            )}
          </div>

          {/* Reveal button with eye icon */}
          <button
            onClick={onToggleRevealResults}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-400 hover:text-white border border-white/5 transition-all cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{revealResultsWithoutVoting ? '隐藏实时结果' : '查看实时结果 (无需投票)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
