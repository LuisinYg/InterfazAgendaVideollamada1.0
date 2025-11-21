'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import UAMVirtualLogo from '@/components/aula-connect-logo';
import { Video, LogIn, Zap, Component, Palette, Smartphone, UserCheck, BrainCircuit, LogOut } from 'lucide-react';
import MeetingSetup from '@/components/meeting-setup';

// Mock user type for simulation
type MockUser = {
  displayName: string;
  email: string;
}

export default function Home() {
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const [setupMode, setSetupMode] = useState<'start' | 'join'>('start');
  const [user, setUser] = useState<MockUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate checking user session
    const userJson = sessionStorage.getItem('user');
    if (userJson) {
      setUser(JSON.parse(userJson));
    } else {
      router.push('/login');
    }
    setIsLoading(false);
  }, [router]);

  const handleStartMeeting = () => {
    setSetupMode('start');
    setIsSetupOpen(true);
  };

  const handleJoinMeeting = () => {
    setSetupMode('join');
    setIsSetupOpen(true);
  };

  const handleSignOut = async () => {
    sessionStorage.removeItem('user');
    router.push('/login');
  };

  const features = [
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Carga rápida y fluida',
      description: 'Gracias al uso combinado de renderizado en servidor (SSR) y cliente (CSR), la interfaz se muestra rápidamente y mantiene una experiencia interactiva sin interrupciones.',
    },
    {
      icon: <Component className="h-8 w-8 text-primary" />,
      title: 'Diseño modular y reutilizable',
      description: 'La interfaz está construida con componentes independientes (React) lo que facilita su mantenimiento, escalabilidad y coherencia visual.',
    },
    {
      icon: <Palette className="h-8 w-8 text-primary" />,
      title: 'Estética limpia y profesional',
      description: 'Tailwind CSS permite un diseño visual ordenado, sin elementos redundantes, con un estilo coherente y atractivo.',
    },
    {
        icon: <Smartphone className="h-8 w-8 text-primary" />,
        title: 'Adaptabilidad multidispositivo',
        description: 'La interfaz se adapta automáticamente a distintos tamaños de pantalla, garantizando usabilidad en computadoras, tabletas y móviles.',
    },
    {
        icon: <UserCheck className="h-8 w-8 text-primary" />,
        title: 'Interacción intuitiva y centrada en el usuario',
        description: 'Se aplica el enfoque de Interacción Humano-Computadora (HCI), siguiendo principios como visibilidad del estado del sistema y diseño minimalista.',
    },
    {
        icon: <BrainCircuit className="h-8 w-8 text-primary" />,
        title: 'Menor carga cognitiva',
        description: 'Se prioriza mostrar solo lo esencial mediante revelación progresiva y jerarquía visual clara, lo que reduce distracciones y mejora el enfoque.',
    }
  ];

  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="p-4 border-b sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <div className="container mx-auto flex items-center justify-between">
          <UAMVirtualLogo />
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium hidden sm:inline">
              ¡Hola, {user.displayName || user.email}!
            </span>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="flex flex-col items-center justify-center p-4 text-center py-20 md:py-32">
          <div className="flex flex-col items-center max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
             Sistema de Videoconferencias
            </h1>
            <p className="text-lg text-muted-foreground mb-12">
              ¡Bienvenido!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={handleStartMeeting}>
                <Video className="mr-2" />
                Iniciar videollamada
              </Button>
              <Button size="lg" variant="outline" onClick={handleJoinMeeting}>
                <LogIn className="mr-2" />
                Unirse a videollamada
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col items-center text-center">
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <MeetingSetup
        isOpen={isSetupOpen}
        setIsOpen={setIsSetupOpen}
        mode={setupMode}
        userName={user.displayName || ''}
      />
    </div>
  );
}
