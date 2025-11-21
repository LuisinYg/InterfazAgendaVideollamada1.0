'use client';

import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  ScreenShare,
  ScreenShareOff,
  PhoneOff,
  MessageSquare,
  Users,
  Settings,
  Hand,
  Maximize,
  Minimize,
  Circle,
} from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { cn } from '@/lib/utils';

interface ControlBarProps {
  isMicMuted: boolean;
  toggleMic: () => void;
  isCameraOff: boolean;
  toggleCamera: () => void;
  isScreenSharing: boolean;
  toggleScreenShare: () => void;
  onShowPanel: (panel: 'chat' | 'participants') => void;
  activePanel: string | null;
  onLeaveCall: () => void;
  isHandRaised: boolean;
  toggleRaiseHand: () => void;
  isFocusMode: boolean;
  toggleFocusMode: () => void;
  onOpenSettings: () => void;
  isRecording: boolean;
  toggleRecording: () => void;
}

const ControlBar = ({
  isMicMuted,
  toggleMic,
  isCameraOff,
  toggleCamera,
  isScreenSharing,
  toggleScreenShare,
  onShowPanel,
  activePanel,
  onLeaveCall,
  isHandRaised,
  toggleRaiseHand,
  isFocusMode,
  toggleFocusMode,
  onOpenSettings,
  isRecording,
  toggleRecording,
}: ControlBarProps) => {
  return (
    <TooltipProvider>
      <div className="bg-card/80 backdrop-blur-sm border-t p-2 md:p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
            {/* El botón de ajustes se movió a la derecha */}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" onClick={toggleMic} className={cn(isMicMuted && 'bg-destructive hover:bg-destructive/90 text-destructive-foreground')}>
                {isMicMuted ? <MicOff /> : <Mic />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isMicMuted ? 'Activar audio' : 'Silenciar'}</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" onClick={toggleCamera} className={cn(isCameraOff && 'bg-destructive hover:bg-destructive/90 text-destructive-foreground')}>
                {isCameraOff ? <VideoOff /> : <Video />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isCameraOff ? 'Iniciar video' : 'Detener video'}</TooltipContent>
          </Tooltip>
          
           <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" onClick={toggleScreenShare} className={cn(isScreenSharing && 'bg-accent text-accent-foreground')}>
                {isScreenSharing ? <ScreenShareOff /> : <ScreenShare />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isScreenSharing ? 'Dejar de compartir' : 'Compartir pantalla'}</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" onClick={toggleRaiseHand} className={cn(isHandRaised && 'bg-accent text-accent-foreground hover:bg-accent/90')}>
                <Hand />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isHandRaised ? 'Bajar la mano' : 'Levantar la mano'}</TooltipContent>
          </Tooltip>

          <Separator orientation="vertical" className="h-8 mx-2 hidden md:block" />

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" onClick={toggleRecording} className={cn(isRecording && 'bg-destructive hover:bg-destructive/90 text-destructive-foreground')}>
                <Circle className={cn(isRecording && 'fill-current')} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isRecording ? 'Detener grabación' : 'Grabar'}</TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" onClick={toggleFocusMode} className={cn(isFocusMode && 'bg-accent text-accent-foreground hover:bg-accent/90')}>
                {isFocusMode ? <Minimize /> : <Maximize />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isFocusMode ? 'Vista de galería' : 'Modo de enfoque'}</TooltipContent>
          </Tooltip>
        </div>

        <div className="flex items-center gap-2">
            {!isFocusMode && (
                <>
                <Tooltip>
                    <TooltipTrigger asChild>
                    <Button variant="secondary" size="icon" onClick={() => onShowPanel('chat')} className={cn(activePanel === 'chat' && 'bg-accent text-accent-foreground')}>
                        <MessageSquare />
                    </Button>
                    </TooltipTrigger>
                    <TooltipContent>Chat</TooltipContent>
                </Tooltip>
                
                <Tooltip>
                    <TooltipTrigger asChild>
                    <Button variant="secondary" size="icon" onClick={() => onShowPanel('participants')} className={cn(activePanel === 'participants' && 'bg-accent text-accent-foreground')}>
                        <Users />
                    </Button>
                    </TooltipTrigger>
                    <TooltipContent>Participantes</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="secondary" size="icon" onClick={onOpenSettings}>
                      <Settings />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Ajustes</TooltipContent>
                </Tooltip>
                <Separator orientation="vertical" className="h-8 mx-2"/>
                </>
            )}

            <Button variant="destructive" onClick={onLeaveCall}>
                <PhoneOff />
                <span className="sr-only md:not-sr-only ml-2">Salir</span>
            </Button>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default ControlBar;
