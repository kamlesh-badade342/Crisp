import { useState } from 'react';
import TabNavigation from '../TabNavigation';

export default function TabNavigationExample() {
  const [activeTab, setActiveTab] = useState<'interview' | 'dashboard'>('interview');

  return (
    <div className="w-full">
      <TabNavigation 
        activeTab={activeTab} 
        onTabChange={(tab) => {
          setActiveTab(tab);
          console.log(`Switched to ${tab} tab`);
        }} 
      />
      <div className="p-4 text-muted-foreground">
        Current tab: {activeTab}
      </div>
    </div>
  );
}