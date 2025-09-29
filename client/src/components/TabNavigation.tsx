import { Button } from "@/components/ui/button";
import { Users, MessageSquare } from "lucide-react";

interface TabNavigationProps {
  activeTab: 'interview' | 'dashboard';
  onTabChange: (tab: 'interview' | 'dashboard') => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="flex items-center gap-2 p-2 bg-background border-b border-border">
      <Button
        variant={activeTab === 'interview' ? 'default' : 'ghost'}
        className="flex items-center gap-2"
        onClick={() => onTabChange('interview')}
        data-testid="tab-interview"
      >
        <MessageSquare className="w-4 h-4" />
        Interview
      </Button>
      <Button
        variant={activeTab === 'dashboard' ? 'default' : 'ghost'}
        className="flex items-center gap-2"
        onClick={() => onTabChange('dashboard')}
        data-testid="tab-dashboard"
      >
        <Users className="w-4 h-4" />
        Dashboard
      </Button>
    </div>
  );
}