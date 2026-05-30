import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Code, ShieldCheck } from 'lucide-react';
import { Participant } from './types';
import { SIM_LAST_NAMES, SIM_FIRST_NAMES, VOTE_OPTIONS } from './data';
import Header from './components/Header';
import CelebrationEffect from './components/CelebrationEffect';
import SignInSection from './components/SignInSection';
import VotingSection from './components/VotingSection';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [showSimulator, setShowSimulator] = useState(false);
  const [revealResultsWithoutVoting, setRevealResultsWithoutVoting] = useState(false);
  const [votedOptionForOverlay, setVotedOptionForOverlay] = useState<{ id: string; label: string } | null>(null);

  // 1. Initial State Load from LocalStorage
  useEffect(() => {
    try {
      const storedParticipants = localStorage.getItem('vibe_participants_v1');
      const storedUserId = localStorage.getItem('vibe_current_user_id_v1');
      
      if (storedParticipants) {
        setParticipants(JSON.parse(storedParticipants));
      }
      if (storedUserId) {
        setCurrentUserId(storedUserId);
      }
    } catch (e) {
      console.error('Error reading from localStorage:', e);
    }
  }, []);

  // 2. Persist states on modification
  const saveStateToLocalStorage = (updatedParticipants: Participant[], updatedUserId: string | null) => {
    try {
      localStorage.setItem('vibe_participants_v1', JSON.stringify(updatedParticipants));
      if (updatedUserId === null) {
        localStorage.removeItem('vibe_current_user_id_v1');
      } else {
        localStorage.setItem('vibe_current_user_id_v1', updatedUserId);
      }
    } catch (e) {
      console.error('Error saving to localStorage:', e);
    }
  };

  // 3. Handlers
  const handleSignIn = (name: string) => {
    const newParticipant: Participant = {
      id: `p_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: name,
      timestamp: new Date().toISOString(),
      votedOptionId: null,
    };

    const nextParticipants = [newParticipant, ...participants];
    setParticipants(nextParticipants);
    setCurrentUserId(newParticipant.id);
    saveStateToLocalStorage(nextParticipants, newParticipant.id);
  };

  const handleSignOut = () => {
    setCurrentUserId(null);
    try {
      localStorage.removeItem('vibe_current_user_id_v1');
    } catch (e) {
      console.error(e);
    }
  };

  const handleSwitchUser = (id: string) => {
    // Check if the user really exists
    const exists = participants.some((p) => p.id === id);
    if (exists) {
      setCurrentUserId(id);
      saveStateToLocalStorage(participants, id);
    }
  };

  const handleVote = (optionId: string) => {
    if (!currentUserId) return;
    
    const option = VOTE_OPTIONS.find((o) => o.id === optionId);
    if (option) {
      setVotedOptionForOverlay({ id: option.id, label: option.label });
    }

    const nextParticipants = participants.map((p) => {
      if (p.id === currentUserId) {
        return { ...p, votedOptionId: optionId };
      }
      return p;
    });

    setParticipants(nextParticipants);
    saveStateToLocalStorage(nextParticipants, currentUserId);
  };

  // Simulation Tool: Adds multiple participants with randomized names and votes
  const handleAddSimulatedParticipants = (count: number) => {
    const voteOptions = ['A', 'B', 'C', 'D', 'E'];
    const newSimValues: Participant[] = [];

    // Filter used names to reduce duplicate occurrences
    const existingNames = new Set(participants.map(p => p.name));

    for (let i = 0; i < count; i++) {
      let uniqueNameFound = false;
      let simulatedName = '';
      let attempts = 0;

      while (!uniqueNameFound && attempts < 100) {
        const ln = SIM_LAST_NAMES[Math.floor(Math.random() * SIM_LAST_NAMES.length)];
        const fn = SIM_FIRST_NAMES[Math.floor(Math.random() * SIM_FIRST_NAMES.length)];
        simulatedName = `${ln}${fn}`;
        attempts++;

        if (!existingNames.has(simulatedName)) {
          uniqueNameFound = true;
          existingNames.add(simulatedName);
        }
      }

      // Fallback
      if (!uniqueNameFound) {
        simulatedName = `访客_${Math.floor(Math.random() * 10000)}`;
      }

      // Generate simulated timestamp representing earlier periods today
      const earlierTime = new Date();
      earlierTime.setMinutes(earlierTime.getMinutes() - Math.floor(Math.random() * 180));

      // Choose a random vote with weighted tendency towards A, B, C or purely random
      const randomVote = voteOptions[Math.floor(Math.random() * voteOptions.length)];

      newSimValues.push({
        id: `sim_${Date.now()}_${i}_${Math.random().toString(36).substring(2, 7)}`,
        name: simulatedName,
        timestamp: earlierTime.toISOString(),
        votedOptionId: randomVote,
      });
    }

    const nextParticipants = [...newSimValues, ...participants];
    setParticipants(nextParticipants);
    saveStateToLocalStorage(nextParticipants, currentUserId);
  };

  // Fine-tuner helper: Increments a specific options by injecting one vote
  const handleAddSpecificVote = (optionId: string) => {
    const ln = SIM_LAST_NAMES[Math.floor(Math.random() * SIM_LAST_NAMES.length)];
    const fn = SIM_FIRST_NAMES[Math.floor(Math.random() * SIM_FIRST_NAMES.length)];
    const name = `模拟_${ln}${fn}`;

    const newSim: Participant = {
      id: `sim_spec_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: name,
      timestamp: new Date().toISOString(),
      votedOptionId: optionId,
    };

    const nextParticipants = [newSim, ...participants];
    setParticipants(nextParticipants);
    saveStateToLocalStorage(nextParticipants, currentUserId);
  };

  const handleResetAllData = () => {
    setParticipants([]);
    setCurrentUserId(null);
    setRevealResultsWithoutVoting(false);
    
    try {
      localStorage.removeItem('vibe_participants_v1');
      localStorage.removeItem('vibe_current_user_id_v1');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div id="vibeAppContainer" className="relative min-h-screen w-full bg-[#030712] overflow-x-hidden text-gray-100 font-sans">
      
      {/* Immersive Glowing Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none glow-orb" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-pink-600/10 blur-[120px] pointer-events-none glow-orb-delay" />
      <div className="absolute top-[40%] left-[35%] w-[30%] h-[30%] rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      {/* Main Outer Content Grid */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-10 flex flex-col justify-between min-h-screen">
        
        {/* App Top */}
        <div>
          {/* Header Component */}
          <Header 
            participants={participants} 
            onShowSimulator={() => setShowSimulator(!showSimulator)} 
            showSimulator={showSimulator} 
          />

          {/* Sandbox Controls Drawer */}
          <AnimatePresence>
            {showSimulator && (
              <AdminPanel
                onAddSimulatedParticipants={handleAddSimulatedParticipants}
                onResetAllData={handleResetAllData}
                onAddSpecificVote={handleAddSpecificVote}
              />
            )}
          </AnimatePresence>

          {/* Split Sign-In Board and Voting Board Grid */}
          <main className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start mt-2">
            
            {/* Left Side: Sign-In Controller & Live Status Table */}
            <section aria-label="Sign In Area" className="h-full">
              <SignInSection
                participants={participants}
                currentUserId={currentUserId}
                onSignIn={handleSignIn}
                onSignOut={handleSignOut}
                onSwitchUser={handleSwitchUser}
              />
            </section>

            {/* Right Side: Visual Voting Poll & Percentage Meter */}
            <section aria-label="Voting Options Area" className="h-full">
              <VotingSection
                participants={participants}
                currentUserId={currentUserId}
                onVote={handleVote}
                revealResultsWithoutVoting={revealResultsWithoutVoting}
                onToggleRevealResults={() => setRevealResultsWithoutVoting(!revealResultsWithoutVoting)}
              />
            </section>

          </main>
        </div>

        {/* Dynamic Footer section */}
        <footer className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <Code className="h-4 w-4 text-gray-600" />
            <span>Built for Vibe Coding 2026 • Local Persisted State Stack</span>
          </div>
          <div className="flex items-center gap-1">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>无需外部连接，全流程本地安全跑通</span>
          </div>
        </footer>

      </div>

      {/* Dynamic Celebration & Burst Effect Layer */}
      <AnimatePresence>
        {votedOptionForOverlay && (
          <CelebrationEffect
            votedOptionId={votedOptionForOverlay.id}
            votedOptionLabel={votedOptionForOverlay.label}
            onComplete={() => setVotedOptionForOverlay(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
