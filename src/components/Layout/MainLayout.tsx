import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Breadcrumb from '../UI/Breadcrumb';
import FloatingChatbot from '../FloatingChatbot/FloatingChatbot';
import { useLocation, matchPath } from 'react-router-dom';
import { useChatbot } from '../../context/ChatbotContext';

const getBreadcrumbItems = (pathname: string) => {
  const segments = pathname.split('/').filter(Boolean);
  // Special case: /processed/:sessionId
  if (segments[0] === 'processed' && segments.length === 2) {
    return [
      { label: 'Home', href: '/dashboard' },
      { label: 'Records', href: '/records' },
      { label: 'Session Details' }
    ];
  }
  // Special case: /process
  if (segments[0] === 'process' && segments.length === 1) {
    return [
      { label: 'Home', href: '/dashboard' },
      { label: 'Records', href: '/records' },
      { label: 'Process Documents' }
    ];
  }
  // Special case: /chatbot
  if (segments[0] === 'chatbot' && segments.length === 1) {
    return [
      { label: 'Home', href: '/dashboard' },
      { label: 'Chatbot' }
    ];
  }
  const items = [
    { label: 'Home', href: '/dashboard' },
    ...segments.map((seg, idx) => {
      const isDynamic = seg.match(/^[0-9]+|sess_/);
      let label = seg;
      if (seg === 'dashboard') label = 'Dashboard';
      else if (seg === 'process') label = 'Process Documents';
      else if (seg === 'records') label = 'Records';
      else if (seg === 'chatbot') label = 'Chatbot';
      else if (seg === 'processed') label = 'Processed Session';
      else if (isDynamic) label = 'Session Details';
      else label = seg.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      return {
        label,
        href: '/' + segments.slice(0, idx + 1).join('/'),
      };
    })
  ];
  return items;
};

const MainLayout: React.FC = () => {
  const location = useLocation();
  const breadcrumbItems = getBreadcrumbItems(location.pathname);
  const { isChatbotOpen, toggleChatbot } = useChatbot();
  
  // Don't show floating chatbot on the dedicated chatbot page
  const shouldShowFloatingChatbot = location.pathname !== '/chatbot';
  
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
      <main className="flex-1 overflow-x-hidden flex flex-col">
        <div className="p-6 flex-1 flex flex-col">
          {location.pathname !== '/dashboard' && (
            <Breadcrumb items={breadcrumbItems} />
          )}
          <div className="flex-1">
            <Outlet />
          </div>
        </div>
      </main>
      </div>
      
      {/* Floating Chatbot - only show if not on dedicated chatbot page */}
      {shouldShowFloatingChatbot && (
        <FloatingChatbot 
          isOpen={isChatbotOpen} 
          onToggle={toggleChatbot} 
        />
      )}
    </div>
  );
};

export default MainLayout;