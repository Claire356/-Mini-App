import { motion } from 'motion/react';
import { Sparkles, Trash2, UserPlus } from 'lucide-react';
import { VOTE_OPTIONS } from '../data';

interface AdminPanelProps {
  onAddSimulatedParticipants: (count: number) => void;
  onResetAllData: () => void;
  onAddSpecificVote: (optionId: string) => void;
}

export default function AdminPanel({
  onAddSimulatedParticipants,
  onResetAllData,
  onAddSpecificVote,
}: AdminPanelProps) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3 }}
      id="developerSandboxPanel"
      className="relative overflow-hidden mb-8 rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-950/20 to-indigo-950/25 p-5 shadow-2xl"
    >
      {/* Background soft light */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col gap-4">
        {/* Title and stats bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-violet-400 animate-ping" />
            <span className="font-display font-semibold text-sm text-violet-200">
              ⚡ 开发者调试沙盒 (Developer Sandbox)
            </span>
          </div>
          <span className="text-[10px] text-violet-300 font-mono bg-violet-500/10 px-2 py-0.5 rounded">
            全地端 State 控制
          </span>
        </div>

        {/* Action Panel Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Quick simulation buttons */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-gray-400">🔥 批量模拟签到 & 投票</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onAddSimulatedParticipants(1)}
                className="flex-1 min-w-[70px] h-9 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-white border border-white/5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>+1 人</span>
              </button>
              <button
                onClick={() => onAddSimulatedParticipants(5)}
                className="flex-1 min-w-[70px] h-9 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-white border border-white/5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>+5 人</span>
              </button>
              <button
                onClick={() => onAddSimulatedParticipants(15)}
                className="flex-1 min-w-[70px] h-9 rounded-xl bg-gradient-to-r from-violet-600/50 to-indigo-600/50 hover:from-violet-500/60 hover:to-indigo-500/60 text-xs text-white border border-white/10 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 animate-bounce" />
                <span>秒入 15 人</span>
              </button>
            </div>
            <p className="text-[10px] text-gray-500">
              自动使用随机中文姓名进行签到，并随机完成一次投票。
            </p>
          </div>

          {/* Specific Channel Incrementers */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-gray-400">🎯 微调特定方向选票</span>
            <div className="flex gap-1.5">
              {VOTE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => onAddSpecificVote(opt.id)}
                  title={`为「${opt.label}」增投一张随机选票`}
                  className={`flex-1 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-extrabold text-white border border-white/5 transition-all flex items-center justify-center cursor-pointer`}
                >
                  {opt.id}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-gray-500">
              快速为指定字母选项注入一张出席票，便于测试百分比例和领先状态。
            </p>
          </div>

          {/* Reset and maintenance controls */}
          <div className="flex flex-col gap-2 justify-between">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-gray-400">⚠️ 系统重设</span>
              <button
                onClick={onResetAllData}
                className="w-full h-9 rounded-xl bg-rose-500/10 hover:bg-rose-500/25 text-rose-300 border border-rose-500/20 text-xs font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>初始化清空看板</span>
              </button>
            </div>
            <p className="text-[10px] text-gray-400 leading-none">
              该操作将清除浏览器 localStorage 中全部数据。
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
