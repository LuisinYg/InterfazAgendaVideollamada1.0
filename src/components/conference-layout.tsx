'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import UAMVirtualLogo from './aula-connect-logo';
import ControlBar from './control-bar';
import SidePanel from './side-panel';
import VideoGrid from './video-grid';
import SettingsDialog from './settings-dialog';
import { useToast } from '@/lib/hooks/use-toast';
import type { Participant, ChatMessage, VideoEffect } from '@/lib/types';
import { Circle } from 'lucide-react';

type PanelType = 'chat' | 'participants';

interface ConferenceLayoutProps {
  initialName: string;
  initialMeetingName: string;
  initialMicMuted: boolean;
  initialVideoOff: boolean;
}

const ConferenceLayout = ({ initialName, initialMeetingName, initialMicMuted, initialVideoOff }: ConferenceLayoutProps) => {
  const [userName, setUserName] = useState(initialName);
  const [meetingName, setMeetingName] = useState(initialMeetingName);
  const [isMicMuted, setIsMicMuted] = useState(initialMicMuted);
  const [isCameraOff, setIsCameraOff] = useState(initialVideoOff);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [activePanel, setActivePanel] = useState<PanelType | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [screenStream, setScreenStream] = useState<MediaStream | null>(null);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [videoEffect, setVideoEffect] = useState<VideoEffect>({ type: 'none' });
  const [isRecording, setIsRecording] = useState(false);
  
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [elapsedTime, setElapsedTime] = useState(0);

  const { toast } = useToast();
  const router = useRouter();

  const activeStream = isScreenSharing ? screenStream : cameraStream;

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(prevTime => prevTime + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    // Read avatar from session storage
    const avatarUrl = sessionStorage.getItem('avatarUrl') || undefined;

    const localParticipant: Participant = {
      id: 'local-user',
      name: initialName,
      isMuted: initialMicMuted,
      isCameraOff: initialVideoOff,
      isSpeaking: true,
      isHandRaised: false,
      avatarUrl: avatarUrl,
    };

    setParticipants([localParticipant]);
    setUserName(initialName);
    setMeetingName(initialMeetingName);
  }, [initialName, initialMeetingName, initialMicMuted, initialVideoOff]);
  

  useEffect(() => {
    const getMedia = async () => {
      try {
        const userStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        
        userStream.getAudioTracks().forEach((track) => {
          track.enabled = !initialMicMuted;
        });
        userStream.getVideoTracks().forEach((track) => {
          track.enabled = !initialVideoOff;
        });

        setCameraStream(userStream);
        setHasCameraPermission(true);
      } catch (error) {
        console.error('Error accessing media devices.', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Acceso a cámara y micrófono denegado',
          description:
            'Por favor, activa los permisos de cámara y micrófono en la configuración de tu navegador.',
        });
      }
    };
    getMedia();

    return () => {
        cameraStream?.getTracks().forEach(track => track.stop());
        screenStream?.getTracks().forEach(track => track.stop());
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateLocalParticipant = useCallback((updates: Partial<Participant>) => {
    setParticipants(prev =>
      prev.map(p => (p.id === 'local-user' ? { ...p, ...updates } : p))
    );
  }, []);

  const toggleMic = useCallback(() => {
    if (cameraStream) {
      cameraStream.getAudioTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      const newMutedState = !isMicMuted;
      setIsMicMuted(newMutedState);
      updateLocalParticipant({ isMuted: newMutedState });
    }
  }, [cameraStream, isMicMuted, updateLocalParticipant]);

  const toggleCamera = useCallback(() => {
    if (cameraStream) {
      cameraStream.getVideoTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      const newCameraState = !isCameraOff;
      setIsCameraOff(newCameraState);
      updateLocalParticipant({ isCameraOff: newCameraState });
    }
  }, [cameraStream, isCameraOff, updateLocalParticipant]);

  const toggleScreenShare = useCallback(async () => {
    if (isScreenSharing) {
      screenStream?.getTracks().forEach(track => track.stop());
      setScreenStream(null);
      setIsScreenSharing(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        stream.getVideoTracks()[0].onended = () => {
            setIsScreenSharing(false);
            setScreenStream(null);
        };
        setScreenStream(stream);
        setIsScreenSharing(true);
      } catch (error) {
        console.error('Error sharing screen.', error);
        toast({
            variant: 'destructive',
            title: 'No se pudo compartir la pantalla',
            description: 'Asegúrate de conceder los permisos necesarios.',
        });
      }
    }
  }, [isScreenSharing, screenStream, toast]);
  
  const toggleRaiseHand = useCallback(() => {
      const newHandState = !isHandRaised;
      setIsHandRaised(newHandState);
      updateLocalParticipant({ isHandRaised: newHandState });
  }, [isHandRaised, updateLocalParticipant]);

  const toggleFocusMode = useCallback(() => {
    setIsFocusMode(prev => {
      if (!prev) setActivePanel(null);
      return !prev;
    });
  }, []);

  const handleShowPanel = useCallback((panel: PanelType) => {
    if (isFocusMode) return;
    setActivePanel((currentPanel) => (currentPanel === panel ? null : panel));
  }, [isFocusMode]);

  const toggleRecording = useCallback(() => {
    const newRecordingState = !isRecording;
    setIsRecording(newRecordingState);
    toast({
        title: newRecordingState ? 'Grabación iniciada' : 'Grabación detenida',
        description: newRecordingState ? 'La videollamada se está grabando.' : 'La grabación ha sido guardada.',
    });
  }, [isRecording, toast]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }
      
      const key = event.key.toLowerCase();
      
      switch(key) {
        case 'm':
          toggleMic();
          break;
        case 'v':
          toggleCamera();
          break;
        case 's':
          toggleScreenShare();
          break;
        case 'h':
          toggleRaiseHand();
          break;
        case 'f':
          toggleFocusMode();
          break;
        case 'c':
          handleShowPanel('chat');
          break;
        case 'p':
          handleShowPanel('participants');
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [toggleMic, toggleCamera, toggleScreenShare, toggleRaiseHand, toggleFocusMode, handleShowPanel]);

  const handleLeaveCall = () => {
    cameraStream?.getTracks().forEach(track => track.stop());
    screenStream?.getTracks().forEach(track => track.stop());
    toast({
      title: 'Videollamada terminada',
      description: 'Has salido de la conferencia.',
    });
    router.push('/');
  };

  const handleSendMessage = (message: string) => {
    if (!message.trim()) return;
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      participantName: userName,
      timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
      message,
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60).toString().padStart(2, '0');
    const seconds = (timeInSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="w-full h-screen flex flex-col">
      <header className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-4">
          <UAMVirtualLogo />
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {isRecording && (
              <div className="flex items-center gap-2 text-red-500 font-semibold">
                  <Circle className="h-3 w-3 fill-current" />
                  <span>Grabando</span>
              </div>
          )}
          <span className="hidden sm:inline">{meetingName} | </span>
          <time>{formatTime(elapsedTime)}</time>
        </div>
      </header>
      <main className="flex-1 flex overflow-hidden relative">
        {/* Mobile Overlay */}
        {activePanel && (
            <div
                onClick={() => setActivePanel(null)}
                className="fixed inset-0 bg-black/50 z-20 md:hidden"
                aria-hidden="true"
            />
        )}
        <div className="flex-1 flex flex-col min-w-0">
          <VideoGrid 
            isScreenSharing={isScreenSharing}
            stream={activeStream}
            isCameraOff={isCameraOff}
            isMicMuted={isMicMuted}
            hasCameraPermission={hasCameraPermission}
            isHandRaised={isHandRaised}
            name={userName}
            participants={participants}
            isFocusMode={isFocusMode}
            videoEffect={videoEffect}
          />
          <ControlBar
            isMicMuted={isMicMuted}
            toggleMic={toggleMic}
            isCameraOff={isCameraOff}
            toggleCamera={toggleCamera}
            isScreenSharing={isScreenSharing}
            toggleScreenShare={toggleScreenShare}
            onShowPanel={handleShowPanel}
            activePanel={activePanel}
            onLeaveCall={handleLeaveCall}
            isHandRaised={isHandRaised}
            toggleRaiseHand={toggleRaiseHand}
            isFocusMode={isFocusMode}
            toggleFocusMode={toggleFocusMode}
            onOpenSettings={() => setIsSettingsOpen(true)}
            isRecording={isRecording}
            toggleRecording={toggleRecording}
          />
        </div>
        <SidePanel 
          isOpen={activePanel !== null} 
          activeTab={activePanel || 'chat'} 
          onTabChange={(tab) => setActivePanel(tab as any)}
          participants={participants}
          chatMessages={chatMessages}
          onSendMessage={handleSendMessage}
        />
      </main>
      <SettingsDialog
        isOpen={isSettingsOpen}
        setIsOpen={setIsSettingsOpen}
        videoEffect={videoEffect}
        setVideoEffect={setVideoEffect}
      />
    </div>
  );
};

export default ConferenceLayout;
