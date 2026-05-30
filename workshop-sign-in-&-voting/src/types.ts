export interface Participant {
  id: string;
  name: string;
  timestamp: string;
  votedOptionId: string | null; // ID of the voted option, or null if has not voted yet
}

export interface VoteOption {
  id: string; // A, B, C, D, E
  label: string;
  description: string;
  color: string; // Tailind gradient color class or hex values
}

export interface AppState {
  participants: Participant[];
  currentUserId: string | null; // Keep track of current device's active session
}
