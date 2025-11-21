import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ChatPanel from './chat-panel';
import ParticipantsPanel from './participants-panel';
import { MessageSquare, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ChatMessage, Participant } from '@/lib/types';

interface SidePanelProps {
  isOpen: boolean;
  activeTab: 'chat' | 'participants';
  onTabChange: (tab: 'chat' | 'participants') => void;
  participants: Participant[];
  chatMessages: ChatMessage[];
  onSendMessage: (message: string) => void;
}

const SidePanel = ({ isOpen, activeTab, onTabChange, participants, chatMessages, onSendMessage }: SidePanelProps) => {
  return (
    <aside
      className={cn(
        'bg-card flex flex-col transition-all duration-300 ease-in-out',
        'fixed inset-y-0 right-0 h-full z-30 w-full max-w-sm transform',
        isOpen ? 'translate-x-0' : 'translate-x-full',
        'md:relative md:translate-x-0',
        isOpen ? 'md:w-[380px] md:border-l' : 'md:w-0 md:border-none'
      )}
    >
      <div className={cn(
          'flex-1 min-w-0 min-h-0 overflow-hidden transition-opacity',
          isOpen ? 'opacity-100' : 'opacity-0'
        )}
      >
        <Tabs value={activeTab} onValueChange={(value) => onTabChange(value as any)} className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-2 m-2">
            <TabsTrigger value="chat"><MessageSquare className="mr-2 h-4 w-4"/>Chat</TabsTrigger>
            <TabsTrigger value="participants"><Users className="mr-2 h-4 w-4"/>Participantes</TabsTrigger>
          </TabsList>
          <TabsContent value="chat" className="flex-1 mt-0 overflow-hidden">
            <ChatPanel messages={chatMessages} onSendMessage={onSendMessage} />
          </TabsContent>
          <TabsContent value="participants" className="flex-1 mt-0 overflow-hidden">
            <ParticipantsPanel participants={participants} />
          </TabsContent>
        </Tabs>
      </div>
    </aside>
  );
};

export default SidePanel;
