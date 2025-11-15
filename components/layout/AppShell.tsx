'use client';

import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { ChatbotWidget } from '@/components/chatbot/ChatbotWidget';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 lg:ml-0">
        <TopBar />
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
      <ChatbotWidget />
    </div>
  );
}
