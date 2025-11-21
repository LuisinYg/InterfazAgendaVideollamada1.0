'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Mic, MicOff, Video, VideoOff, Hand } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import type { VideoEffect } from '@/lib/types';

interface LocalVideoViewProps {
  stream: MediaStream | null;
  isCameraOff: boolean;
  isMicMuted: boolean;
  hasCameraPermission: boolean;
  name: string;
  isHandRaised: boolean;
  avatarUrl?: string;
  videoEffect: VideoEffect;
}

const LocalVideoView = ({ 
  stream, 
  isCameraOff, 
  isMicMuted, 
  hasCameraPermission, 
  name, 
  isHandRaised, 
  avatarUrl,
  videoEffect,
}: LocalVideoViewProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const showVideo = !isCameraOff && hasCameraPermission;

  return (
    <Card className="relative group overflow-hidden rounded-lg aspect-video flex items-center justify-center bg-card/50 w-full h-full">
      {videoEffect.type === 'background' && videoEffect.value && (
        <Image
          src={videoEffect.value}
          alt="Fondo virtual"
          layout="fill"
          objectFit="cover"
          className="absolute inset-0 z-0"
        />
      )}
      
      <video
        ref={videoRef}
        className={cn(
          'absolute inset-0 h-full w-full object-cover transition-opacity z-10', 
          !showVideo && 'opacity-0',
          videoEffect.type === 'blur' && 'blur-2xl'
        )}
        autoPlay
        muted
        playsInline
      />
      
      {!showVideo && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-secondary z-20">
          <Avatar className="h-24 w-24 text-4xl">
            {avatarUrl && <AvatarImage src={avatarUrl} alt={name} />}
            <AvatarFallback className="text-4xl font-bold">{name.charAt(0)}</AvatarFallback>
          </Avatar>
        </div>
      )}

      {isHandRaised && (
        <div className="absolute top-4 right-4 bg-accent p-2 rounded-full z-30">
            <Hand className="h-5 w-5 text-accent-foreground" />
        </div>
      )}

      {!hasCameraPermission && (
         <div className="absolute top-4 left-4 right-4 z-30">
            <Alert variant="destructive">
                <AlertTitle>Acceso a cámara/micrófono denegado</AlertTitle>
                <AlertDescription>
                    Por favor, habilita los permisos para compartir tu video.
                </AlertDescription>
            </Alert>
         </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2 md:p-4 z-30">
        <div className="flex items-center justify-between">
          <span className="truncate text-sm font-medium text-white">{name} (Tú)</span>
          <div className="flex items-center gap-2">
            {isCameraOff ? <VideoOff className="h-4 w-4 text-white" /> : <Video className="h-4 w-4 text-white" />}
            {isMicMuted ? <MicOff className="h-4 w-4 text-white" /> : <Mic className="h-4 w-4 text-white" />}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default LocalVideoView;
