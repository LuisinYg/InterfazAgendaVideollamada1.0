'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Copy, Pencil } from 'lucide-react';
import { useToast } from '@/lib/hooks/use-toast';

interface MeetingSetupProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  mode: 'start' | 'join';
  userName: string;
}

const MeetingSetup = ({ isOpen, setIsOpen, mode, userName: initialUserName }: MeetingSetupProps) => {
  const router = useRouter();
  const { toast } = useToast();
  const [meetingId, setMeetingId] = useState('');
  const [userName, setUserName] = useState(initialUserName);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [meetingName, setMeetingName] = useState('Clase de Física Cuántica');
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Check for user from session storage for simulation
    const userJson = sessionStorage.getItem('user');
    if (userJson) {
      const user = JSON.parse(userJson);
      setUserName(user.displayName || initialUserName);
    }
  }, [initialUserName]);

  useEffect(() => {
    if (mode === 'start' && isOpen) {
      const newMeetingId = Math.random().toString(36).substring(2, 11);
      setMeetingId(newMeetingId);
    } else {
      setMeetingId('');
    }
  }, [mode, isOpen]);

  const handleJoin = () => {
    if (mode === 'join' && !meetingId.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Por favor, introduce un ID de reunión.',
      });
      return;
    }
    if (!userName.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Por favor, introduce tu nombre.',
      });
      return;
    }
    if (mode === 'start' && !meetingName.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Por favor, introduce un nombre para la videollamada.',
      });
      return;
    }

    setIsOpen(false);
    
    if (profilePic) {
      try {
        sessionStorage.setItem('avatarUrl', profilePic);
      } catch (e) {
        console.error("Could not save avatar to session storage", e);
        toast({
          variant: 'destructive',
          title: 'Error al guardar avatar',
          description: 'La imagen es demasiado grande. Por favor, elige una más pequeña.'
        });
        return;
      }
    } else {
      sessionStorage.removeItem('avatarUrl');
    }

    let url = `/conference?name=${encodeURIComponent(userName)}&mic=${isAudioMuted}&video=${isVideoMuted}`;
    if (mode === 'start') {
      url += `&meetingName=${encodeURIComponent(meetingName)}`;
    }
    
    router.push(url);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(meetingId);
    toast({
        title: 'Copiado',
        description: 'ID de la reunión copiado al portapapeles.',
    });
  }

  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  const handleProfilePicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[480px] bg-card text-card-foreground p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-center text-xl">
            {mode === 'start' ? 'Iniciar una reunión' : 'Unirse a una reunión'}
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 flex flex-col gap-6">
          <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="h-16 w-16">
                    {profilePic && <AvatarImage src={profilePic} alt={userName} />}
                    <AvatarFallback className="text-2xl">{getInitials(userName)}</AvatarFallback>
                </Avatar>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleProfilePicChange}
                    accept="image/*"
                    className="hidden"
                />
                <Button 
                  size="icon" 
                  variant="outline"
                  className="absolute bottom-0 right-0 h-7 w-7 rounded-full"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex-1">
                 <Label htmlFor="user-name">Tu Nombre</Label>
                 <Input 
                    id="user-name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Introduce tu nombre"
                 />
              </div>
          </div>

          {mode === 'start' ? (
             <>
                <div className="flex flex-col gap-2">
                    <Label htmlFor="meeting-name">Nombre de la Videollamada</Label>
                    <Input 
                        id="meeting-name"
                        value={meetingName}
                        onChange={(e) => setMeetingName(e.target.value)}
                        placeholder="E.g., Clase de Física Cuántica"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <Label htmlFor="meeting-id">ID de la reunión para compartir</Label>
                    <div className="flex items-center gap-2">
                        <Input id="meeting-id" value={meetingId} readOnly className="bg-secondary"/>
                        <Button variant="outline" size="icon" onClick={copyToClipboard}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
             </>
          ) : (
            <div className="flex flex-col gap-2">
                <Label htmlFor="join-meeting-id">ID de la reunión</Label>
                <Input 
                    id="join-meeting-id" 
                    placeholder="Introduce el código o enlace"
                    value={meetingId}
                    onChange={(e) => setMeetingId(e.target.value)}
                />
            </div>
          )}
          
          <div className="space-y-4">
              <p className="font-medium">Opciones para unirse</p>
               <div className="flex items-center justify-between">
                    <Label htmlFor="audio-muted">Conectar sin audio</Label>
                    <Switch 
                        id="audio-muted" 
                        checked={isAudioMuted}
                        onCheckedChange={setIsAudioMuted}
                    />
                </div>
                <div className="flex items-center justify-between">
                    <Label htmlFor="video-muted">Desactivar mi vídeo</Label>
                    <Switch 
                        id="video-muted" 
                        checked={isVideoMuted}
                        onCheckedChange={setIsVideoMuted}
                    />
                </div>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            Al hacer clic en "{mode === 'start' ? 'Iniciar ahora' : 'Unirse'}", acepta nuestros <a href="#" className="underline">Términos del servicio</a> y nuestra <a href="#" className="underline">Declaración de privacidad</a>.
          </p>

        </div>

        <DialogFooter className="p-6 pt-0 bg-card">
            <DialogClose asChild>
                <Button variant="ghost">Cancelar</Button>
            </DialogClose>
          <Button onClick={handleJoin} className="flex-1">
            {mode === 'start' ? 'Iniciar ahora' : 'Unirse'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default MeetingSetup;
