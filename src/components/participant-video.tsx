import { Mic, MicOff, VideoOff } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import type { Participant } from '@/lib/types';

interface ParticipantVideoProps {
  participant: Participant;
  isMainFeed?: boolean;
}

const ParticipantVideo = ({ participant, isMainFeed = false }: ParticipantVideoProps) => {
  return (
    <Card
      className={cn(
        'relative group overflow-hidden rounded-lg aspect-video flex items-center justify-center bg-card/50',
        participant.isSpeaking && !isMainFeed && 'ring-4 ring-accent'
      )}
    >
      <Image
        src={`https://placehold.co/600x400.png?text=${encodeURIComponent(participant.name.charAt(0))}`}
        alt={participant.name}
        width={600}
        height={400}
        className={cn('h-full w-full object-cover transition-transform group-hover:scale-105', participant.isCameraOff && 'opacity-0')}
        data-ai-hint="person portrait"
      />
      {participant.isCameraOff && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-secondary">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted text-4xl font-bold text-muted-foreground">
            {participant.name.charAt(0)}
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2 md:p-4">
        <div className="flex items-center justify-between">
          <span className="truncate text-sm font-medium text-white">{participant.name}</span>
          <div className="flex items-center gap-2">
            {participant.isCameraOff && <VideoOff className="h-4 w-4 text-white" />}
            {participant.isMuted ? <MicOff className="h-4 w-4 text-white" /> : <Mic className="h-4 w-4 text-white" />}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ParticipantVideo;
