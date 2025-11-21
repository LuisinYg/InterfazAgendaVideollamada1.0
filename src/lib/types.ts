export type Participant = {
  id: string;
  name: string;
  isMuted: boolean;
  isCameraOff: boolean;
  isSpeaking: boolean;
  isHandRaised?: boolean;
  avatarUrl?: string;
};

export type ChatMessage = {
  id: string;
  participantName: string;
  timestamp: string;
  message: string;
};

export type VideoEffect = 
  | { type: 'none' }
  | { type: 'blur' }
  | { type: 'background'; value: string };
