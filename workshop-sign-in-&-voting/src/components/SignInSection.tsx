import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserCheck, Users, LogOut, CheckCircle2, Search, Smile, Sparkles } from 'lucide-react';
import { Participant } from '../types';

interface SignInSectionProps {
  participants: Participant[];
  currentUserId: string | null;
  onSignIn: (name: string) => void;
  onSignOut: () => void;
  onSwitchUser: (id: string) => void;
}

export default function SignInSection({
  participants,
  currentUserId,
  onSignIn,
  onSignOut,
  onSwitchUser,
}: SignInSectionProps) {
  const [nameInput, setNameInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Find current active user
  const currentUser = participants.find((p) => p.id === currentUserId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    
    if (!trimmed) {
      setErrorMsg('请输入您的姓名');
      return;
    }

    if (trimmed.length > 20) {
      setErrorMsg('名字长度不能超过 20 个字符');
      return;
    }

    // Check if name is already added
    const existing = participants.find(
      (p) => p.name.toLowerCase() === trimmed.toLowerCase()
    );

    if (existing) {
      // Suggesting switching or warning
      setErrorMsg('该姓名已签到！您可以直接下方切换或输入新姓名');
      onSwitchUser(existing.id);
      return;
    }

    setErrorMsg('');
    setNameInput('');
    onSignIn(trimmed);
  };

  // Filter participants for searched list
  const filteredParticipants = participants
    .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  // Quick helper to generate a seed color representation based on strings
  const getAvatarColor = (str: string) => {
    const colors = [
      'from-fuchsia-500 to-purple-600',
      'from-purple-500 to-indigo-600',
      'from-indigo-500 to-blue-600',
      'from-blue-500 to-cyan-600',
      'from-cyan-500 to-emerald-600',
      'from-pink-500 to-rose-600',
    ];
    let sum = 0;
    for (let i = 0; i < str.length; i++) {
        sum += str.charCodeAt(i);
    }
    return colors[sum % colors.length];
  };

  return (
    <div id="signInSection" className="flex flex-col gap-6 h-full">
      {/* Active User Card vs Sign-In Form */}
      <div className="rounded-3xl border border-glass-border bg-glass-card/50 backdrop-blur-md p-6 shadow-xl relative overflow-hidden">
        {/* Glow behind section */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/5 rounded-full blur-2xl" />

        <h2 className="flex items-center gap-2 text-lg font-display font-semibold text-white mb-4">
          <UserCheck className="h-5 w-5 text-violet-400" />
          <span>研讨会签到</span>
        </h2>

        <AnimatePresence mode="wait">
          {currentUser ? (
            /* Current User Signed-In Deck */
            <motion.div
              key="signed-in-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex flex-col gap-4"
              id="activeSeat"
            >
              <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4">
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-tr ${getAvatarColor(currentUser.name)} flex items-center justify-center text-white font-bold text-lg shadow-inner`}>
                  {currentUser.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-sans font-bold text-white truncate max-w-[130px] sm:max-w-none">
                      {currentUser.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-500/10 text-emerald-400 font-mono ring-1 ring-emerald-500/10 px-1.5 py-0.5 rounded-md leading-none">
                      已签到 ✓
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5 truncate font-mono">
                    时间: {new Date(currentUser.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </p>
                </div>
                
                {/* Logout Button */}
                <button
                  id="signOutButton"
                  onClick={onSignOut}
                  title="离开当前席位"
                  className="p-2 bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white rounded-xl transition-all cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>

              {/* Status prompt */}
              <div className="bg-gradient-to-r from-violet-950/20 to-pink-950/10 border border-violet-500/15 rounded-2xl p-4 text-xs text-gray-300 leading-relaxed">
                <div className="flex items-start gap-2.5">
                  <Smile className="h-4.5 w-4.5 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">您好，{currentUser.name}！</p>
                    {currentUser.votedOptionId ? (
                      <p className="mt-1 text-gray-400">
                        您已成功投给选项 <span className="font-mono text-pink-400 font-bold bg-white/5 px-1 rounded">{currentUser.votedOptionId}</span>。谢谢您的宝贵一票！
                      </p>
                    ) : (
                      <p className="mt-1 text-gray-400">
                        检测到您尚未投票。快去右边的 <span className="text-violet-300 font-medium">投票区</span> 选择您最看重的 Vibe Coding 方向吧！
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Registration Form */
            <motion.form
              key="sign-in-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex flex-col gap-4"
              id="registrationForm"
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="participantNameInput" className="text-xs font-medium text-gray-400 font-sans">
                  输入您的真实姓名或昵称
                </label>
                <div className="relative">
                  <input
                    id="participantNameInput"
                    type="text"
                    spellCheck="false"
                    maxLength={20}
                    value={nameInput}
                    onChange={(e) => {
                      setNameInput(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="例如: 维布君, Alice, 张浩"
                    className="w-full h-12 bg-white/5 text-white placeholder-gray-500 text-sm border border-white/10 hover:border-white/20 focus:border-violet-500/60 focus:bg-white/8 rounded-2xl px-4 font-normal tracking-wide transition-all duration-300 outline-none focus:ring-2 focus:ring-violet-500/10"
                  />
                  {nameInput && (
                    <button
                      type="button"
                      onClick={() => setNameInput('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 hover:text-white text-gray-400 text-xs transition-colors cursor-pointer"
                    >
                      清空
                    </button>
                  )}
                </div>
                {errorMsg && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-rose-400 font-medium"
                  >
                    ⚠️ {errorMsg}
                  </motion.p>
                )}
              </div>

              <button
                id="submitSignIn"
                type="submit"
                className="w-full h-12 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-sm transition-all shadow-md shadow-violet-500/10 flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group border border-white/10 hover:shadow-lg hover:shadow-indigo-500/15"
              >
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                <Sparkles className="h-4.5 w-4.5 animate-pulse text-indigo-200" />
                <span>一键签到参与</span>
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Participants Live List Board */}
      <div className="flex-1 rounded-3xl border border-glass-border bg-glass-card/45 backdrop-blur-md p-6 shadow-xl flex flex-col min-h-[350px] relative">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="flex items-center gap-2 text-lg font-display font-semibold text-white">
            <Users className="h-5 w-5 text-indigo-400" />
            <span>实时签到看板</span>
          </h2>
          <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
            {participants.length} 人出席
          </span>
        </div>

        {/* Search Input inside the box */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            id="attendeeSearch"
            type="text"
            placeholder="搜索已签到姓名..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-9 pr-4 bg-white/5 border border-white/5 hover:border-white/10 focus:border-indigo-500/50 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none transition-all"
          />
        </div>

        {/* List scrollbox */}
        <div className="flex-1 overflow-y-auto max-h-[380px] pr-1 flex flex-col gap-2.5">
          <AnimatePresence>
            {filteredParticipants.length > 0 ? (
              filteredParticipants.map((p, index) => {
                const isMe = p.id === currentUserId;
                return (
                  <motion.div
                    key={p.id}
                    layoutId={`participant-${p.id}`}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2, delay: Math.min(index * 0.05, 0.4) }}
                    className={`group flex items-center justify-between gap-3 p-3 rounded-2xl border transition-all duration-300 ${
                      isMe 
                        ? 'bg-violet-500/10 border-violet-500/30' 
                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`h-9.5 w-0 sm:w-9.5 sm:scale-100 scale-0 rounded-lg bg-gradient-to-tr ${getAvatarColor(p.name)} flex items-center justify-center text-white font-bold text-xs uppercase shadow-md shrink-0 transition-transform`}>
                        {p.name.slice(0, 1).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-sm font-medium ${isMe ? 'text-violet-300 font-bold' : 'text-gray-200'} truncate`}>
                            {p.name}
                          </span>
                          {isMe && (
                            <span className="text-[9px] bg-violet-400/20 text-violet-200 px-1 py-0.5 rounded leading-none">
                              我
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-gray-500 font-mono">
                          {new Date(p.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {p.votedOptionId ? (
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-pink-500/10 border border-pink-500/10 text-pink-400 text-[10px] font-mono leading-none">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>已投 {p.votedOptionId}</span>
                        </div>
                      ) : (
                        <span className="text-[10px] text-gray-500 font-normal italic pr-2">
                          思考中...
                        </span>
                      )}

                      {/* Seat control to switch to this user if not active */}
                      {!isMe && (
                        <button
                          onClick={() => onSwitchUser(p.id)}
                          className="opacity-0 group-hover:opacity-100 px-2 py-1 bg-white/10 hover:bg-white/20 border border-white/5 text-[10px] text-gray-300 hover:text-white rounded-lg transition-all cursor-pointer whitespace-nowrap"
                        >
                          切换该席
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center text-gray-500 gap-2">
                <Smile className="h-8 w-8 text-gray-600 animate-bounce" />
                <p className="text-xs">
                  {searchQuery ? '未找到符合条件的签到者' : '暂无参与者签到，快来做第一个吧！'}
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
