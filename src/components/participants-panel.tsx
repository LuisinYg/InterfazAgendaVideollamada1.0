'use client';

import type { Participant } from '@/lib/types';
import { Mic, MicOff, Video, VideoOff, Hand } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';

interface ParticipantsPanelProps {
  participants: Participant[];
}

const ParticipantsPanel = ({ participants }: ParticipantsPanelProps) => {
  return (
    <div className="h-full flex flex-col">
       <div className="p-4">
        <h3 className="font-semibold text-lg">Participantes ({participants.length})</h3>
      </div>
      <Separator />
      <ScrollArea className="flex-1">
        <ul className="divide-y divide-border">
          {participants.map((p) => (
            <li key={p.id} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Avatar>
                  {p.avatarUrl && <AvatarImage src={p.avatarUrl} alt={p.name} />}
                  <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium truncate">{p.id === 'local-user' ? `${p.name} (Tú)` : p.name}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                {p.isHandRaised && <Hand className="h-5 w-5 text-accent" />}
                {p.isCameraOff ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5 text-accent" />}
                {p.isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5 text-accent" />}
              </div>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
};

export default ParticipantsPanel;
