'use client';

import type { Participant, VideoEffect } from '@/lib/types';
import ParticipantVideo from './participant-video';
import { Card } from './ui/card';
import LocalVideoView from './local-video-view';
import ScreenShareView from './screen-share-view';

interface VideoGridProps {
  isScreenSharing: boolean;
  stream: MediaStream | null;
  isCameraOff: boolean;
  isMicMuted: boolean;
  hasCameraPermission: boolean;
  isHandRaised: boolean;
  name: string;
  participants: Participant[];
  isFocusMode: boolean;
  videoEffect: VideoEffect;
}

const VideoGrid = ({ 
  isScreenSharing, 
  stream, 
  isCameraOff, 
  isMicMuted,
  hasCameraPermission,
  isHandRaised,
  name,
  participants,
  isFocusMode,
  videoEffect,
}: VideoGridProps) => {

  const localParticipant = participants.find(p => p.id === 'local-user');

  if (isScreenSharing) {
    return (
      <div className="flex-1 p-4 flex items-center justify-center">
        <ScreenShareView stream={stream} name={name} />
      </div>
    );
  }
  
  if (isFocusMode) {
    const speaker = participants.find(p => p.isSpeaking) || localParticipant || participants[0];
    const otherViewers = participants.filter(p => p.id !== speaker?.id);

    const renderParticipant = (p: Participant, isMain: boolean) => {
      if (p.id === 'local-user') {
        return (
          <LocalVideoView
            stream={stream}
            isCameraOff={isCameraOff}
            isMicMuted={isMicMuted}
            hasCameraPermission={isMain ? hasCameraPermission : false}
            name={name}
            isHandRaised={isHandRaised}
            avatarUrl={p.avatarUrl}
            videoEffect={videoEffect}
          />
        );
      }
      return <ParticipantVideo participant={p} isMainFeed={isMain} />;
    };

    return (
      <div className="flex-1 p-4 flex flex-col md:flex-row gap-4 h-full overflow-hidden">
        <div className="flex-1 h-3/5 md:h-full flex items-center justify-center transition-all duration-300">
          {speaker && renderParticipant(speaker, true)}
        </div>
        <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto md:w-52 pb-2 md:pb-0">
          {otherViewers.map((p) => (
            <div key={p.id} className="w-40 md:w-full flex-shrink-0">
              {renderParticipant(p, false)}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const otherParticipants = participants.filter(p => p.id !== 'local-user');

  if (participants.length <= 1) {
    return (
       <div className="flex-1 p-4 flex items-center justify-center">
        <div className="w-full max-w-4xl">
            {localParticipant && <LocalVideoView
                stream={stream}
                isCameraOff={isCameraOff}
                isMicMuted={isMicMuted}
                hasCameraPermission={hasCameraPermission}
                name={name}
                isHandRaised={isHandRaised}
                avatarUrl={localParticipant.avatarUrl}
                videoEffect={videoEffect}
            />}
        </div>
      </div>
    )
  }

  const gridCols = participants.length > 4 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <div className="flex-1 p-4 overflow-y-auto">
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridCols} gap-4`}>
        {localParticipant && (
            <LocalVideoView
                stream={stream}
                isCameraOff={isCameraOff}
                isMicMuted={isMicMuted}
                hasCameraPermission={hasCameraPermission}
                name={name}
                isHandRaised={isHandRaised}
                avatarUrl={localParticipant.avatarUrl}
                videoEffect={videoEffect}
            />
        )}
        {otherParticipants.map((p: Participant) => (
          <ParticipantVideo key={p.id} participant={p} />
        ))}
      </div>
    </div>
  );
};

export default VideoGrid;
