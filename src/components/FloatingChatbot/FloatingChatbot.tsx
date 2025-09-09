import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User, Minimize2 } from 'lucide-react';

// Typing loader component
const BotTypingLoader: React.FC = () => (
  <>
    <span
      className="streaming-cursor"
      style={{
        display: 'inline-block',
        width: '2px',
        height: '1.2em',
        backgroundColor: '#0c4a42',
        marginLeft: '2px',
        animation: 'cursor-blink 1s infinite'
      }}
    />
    <style>{`
      @keyframes cursor-blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
      }
    `}</style>
  </>
);

interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  message: string;
  timestamp: Date;
}

interface FloatingChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
}

const FloatingChatbot: React.FC<FloatingChatbotProps> = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message when opened for the first time
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: '1',
        type: 'bot',
        message: `Hello! 👋 I'm your Document Assistant. I can help you with:

• Document processing status
• Upload statistics  
• Contract and vendor information
• Recent activity summaries
• Escalation tracking

What would you like to know?`,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, messages.length]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Greeting responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return `Hello! 😊 I'm here to help you with your document processing needs. What can I assist you with today?`;
    }
    
    // Document count queries
    if (lowerMessage.includes('how many') && (lowerMessage.includes('document') || lowerMessage.includes('session'))) {
      return `📊 You currently have 5 processed document sessions. Each session typically contains 4 types of documents: Contracts, Purchase Orders, Agreements, and Deal summaries.`;
    }
    
    // Recent uploads
    if (lowerMessage.includes('recent') || lowerMessage.includes('latest')) {
      return `📋 Your most recent session was processed today and includes documents with contract number CNT-2024-002. The session contains vendor ID VND-67890 and has been successfully processed.`;
    }
    
    // Escalation queries
    if (lowerMessage.includes('escalat') || lowerMessage.includes('problem') || lowerMessage.includes('issue')) {
      return `⚠️ You have 2 sessions that require manual escalation. These need review due to data inconsistencies or missing information. Would you like me to show you the details?`;
    }
    
    // Contract information
    if (lowerMessage.includes('contract')) {
      return `📄 Your active contracts include: CNT-2024-001, CNT-2024-002, CNT-2024-003. Each contract is linked to different vendors with varying values and terms. Need details on a specific contract?`;
    }
    
    // Vendor information
    if (lowerMessage.includes('vendor') || lowerMessage.includes('supplier')) {
      return `🏢 You're currently working with 4 vendors: VND-67890, VND-12345, VND-54321, VND-98765. Each vendor has multiple active contracts and ongoing deals.`;
    }
    
    // Status queries
    if (lowerMessage.includes('status') || lowerMessage.includes('complete')) {
      return `✅ All 5 of your sessions are completed successfully. However, 2 sessions require escalation for manual review. The processing accuracy rate is 95%.`;
    }
    
    // Help queries
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
      return `🤖 I can help you with:

📊 Document Statistics
📋 Session Status Information  
📄 Contract & Vendor Details
⚠️ Escalation Tracking
📈 Processing Analytics
🔍 Search Specific Documents

Just ask me anything about your documents!`;
    }

    // Thank you responses
    if (lowerMessage.includes('thank')) {
      return `You're welcome! 😊 I'm always here to help with your document processing needs. Is there anything else you'd like to know?`;
    }
    
    // Default response
    return `I understand you're asking about "${userMessage}". Let me help you with that! You can ask me about document status, contracts, vendors, or any processing-related questions. What specific information do you need?`;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      message: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        message: generateBotResponse(inputMessage),
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-[#0c4a42] to-[#0f5a4f] text-white rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center z-50 group border-2 border-white"
        aria-label="Open chatbot"
      >
        <MessageCircle className="w-7 h-7" />
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-400 to-red-500 rounded-full animate-pulse border-2 border-white shadow-sm">
          <div className="w-full h-full bg-white rounded-full opacity-20 animate-ping"></div>
        </div>
        
        {/* Tooltip */}
        <div className="absolute right-full mr-4 px-4 py-2 bg-gray-900 text-white text-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-lg border border-gray-700">
          💬 Ask me anything!
          <div className="absolute top-1/2 right-0 transform translate-x-full -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
        </div>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-[420px] h-[650px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col z-50 overflow-hidden backdrop-blur-sm">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0c4a42] to-[#0f5a4f] text-white p-5 flex items-center justify-between rounded-t-2xl">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-white bg-opacity-15 rounded-full flex items-center justify-center border border-white border-opacity-20">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Document Assistant</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
              <p className="text-sm opacity-90">Online • Ready to help</p>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button
            onClick={onToggle}
            className="w-9 h-9 rounded-full hover:bg-white hover:bg-opacity-15 flex items-center justify-center transition-all duration-200 hover:scale-105"
            aria-label="Minimize chatbot"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={onToggle}
            className="w-9 h-9 rounded-full hover:bg-white hover:bg-opacity-15 flex items-center justify-center transition-all duration-200 hover:scale-105"
            aria-label="Close chatbot"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-gray-50 to-white">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
          >
            <div
              className={`flex items-start space-x-3 max-w-[85%] ${
                message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
                  message.type === 'user'
                    ? 'bg-gradient-to-r from-[#0c4a42] to-[#0f5a4f] text-white'
                    : 'bg-gradient-to-r from-gray-100 to-gray-200 text-[#0c4a42] border border-gray-200'
                }`}
              >
                {message.type === 'user' ? (
                  <User className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
              </div>
              <div className="flex flex-col space-y-1">
                <div
                  className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-[#0c4a42] to-[#0f5a4f] text-white rounded-br-md'
                      // : 'bg-[#b7c9c7] text-gray-800 border border-gray-100 rounded-bl-md'
                      : 'bg-white text-gray-800 border border-gray-100 rounded-bl-md'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.message}</p>
                </div>
                <p
                  className={`text-xs px-1 ${
                    message.type === 'user' ? 'text-gray-400 text-right' : 'text-gray-500'
                  }`}
                >
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 text-[#0c4a42] flex items-center justify-center shadow-sm border border-gray-200">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white text-gray-800 px-4 py-3 rounded-2xl rounded-bl-md text-sm shadow-sm border border-gray-100">
                <BotTypingLoader />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-5 border-t border-gray-100 bg-white rounded-b-2xl">
        <div className="flex space-x-3 items-end">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-[#0c4a42] focus:ring-opacity-20 focus:border-[#0c4a42] transition-all duration-200 bg-gray-50 focus:bg-white"
              disabled={isTyping}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <span className="text-xs">⏎</span>
            </div>
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className="px-4 py-3 bg-gradient-to-r from-[#0c4a42] to-[#0f5a4f] text-white rounded-xl hover:from-[#0a3a35] hover:to-[#0d4942] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 shadow-sm"
            aria-label="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Powered by Century Properties AI Assistant
        </p>
      </div>
    </div>
  );
};

export default FloatingChatbot;
