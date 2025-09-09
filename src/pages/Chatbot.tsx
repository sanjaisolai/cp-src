import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { mockSessions } from '../data/mockData';

const BotTypingLoader: React.FC = () => (
  <>
    <span
      className="streaming-cursor"
      style={{
        display: 'inline-block',
        width: '2px',
        height: '1.2em',
        backgroundColor: '#1C6E8C',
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
  sessionId?: string;
  documentCount?: number;
}

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    const welcomeMessage: ChatMessage = {
      id: '1',
      type: 'bot',
      message: `Hello! How can I help you today?`,
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Document count queries
    if (lowerMessage.includes('how many') && (lowerMessage.includes('document') || lowerMessage.includes('session'))) {
      return `You have ${mockSessions.length} processed document sessions in total. Each session contains 4 documents: Contract, Purchasing Order, Agreement, and Deals.`;
    }
    
    // Recent uploads
    if (lowerMessage.includes('recent') || lowerMessage.includes('latest')) {
      const recentSession = mockSessions[0];
      return `Your most recent session is ${recentSession.session_id} from ${new Date(recentSession.inserted_on).toLocaleDateString()}. It contains documents with contract number CNT-2024-002 and vendor ID VND-67890.`;
    }
    
    // Escalation queries
    if (lowerMessage.includes('escalat') || lowerMessage.includes('problem') || lowerMessage.includes('issue')) {
      const escalatedSessions = mockSessions.filter(session => session.escalation_status === 'yes');
      return `You have ${escalatedSessions.length} sessions that require escalation. These sessions need manual review due to data inconsistencies or processing issues.`;
    }
    
    // Contract information
    if (lowerMessage.includes('contract')) {
      const contractNumbers = mockSessions.map(session => 
        session.documents?.contract?.fields?.find(field => field.field_name === 'Contract Number')?.value
      ).filter(Boolean);
      return `Your contracts include: ${contractNumbers.join(', ')}. Each contract is associated with different vendors and has varying values.`;
    }
    
    // Vendor information
    if (lowerMessage.includes('vendor') || lowerMessage.includes('supplier')) {
      const vendorIds = mockSessions.map(session => 
        session.documents?.contract?.fields?.find(field => field.field_name === 'Vendor/Supplier ID')?.value
      ).filter(Boolean);
      return `You work with ${vendorIds.length} different vendors: ${vendorIds.join(', ')}. Each vendor has multiple contracts and deals.`;
    }
    
    // Status queries
    if (lowerMessage.includes('status') || lowerMessage.includes('complete')) {
      const completedSessions = mockSessions.filter(session => session.status === 'completed');
      return `All ${completedSessions.length} of your sessions are completed. ${mockSessions.filter(s => s.escalation_status === 'yes').length} require escalation for review.`;
    }
    
    // Help queries
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
      return `I can help you with:
• Document upload statistics
• Session status information
• Contract and vendor details
• Escalation tracking
• Recent activity summaries

Just ask me about your documents!`;
    }
    
    // Default response
    return `Yes, tell me what you need help with.`;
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
    }, 3000);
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Document Assistant</h1>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
        </div>
      </div>

      <Card className="p-6 h-[75vh] flex flex-col">
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex flex-col ${message.type === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`flex items-start space-x-3 w-[50%] ${
                  message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    message.type === 'user'
                      ? 'bg-[#0c4b43] text-white'
: 'bg-[#0c4b43] text-white'
                  }`}
                >
                  {message.type === 'user' ? (
                    <User className="w-8 h-4" />
                  ) : (
                    <Bot className="w-8 h-4" />
                  )}
                </div>
                <div
                  className={`px-4 py-3 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-[#0c4b43] text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.message}</p>
                </div>
              </div>
              <p
                className={`text-xs mt-1 ${
                  message.type === 'user' ? 'text-gray-500 mr-12' : 'text-gray-500 ml-12'
                }`}
              >
                {formatTime(message.timestamp)}
              </p>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#0C4B43] text-white flex items-center justify-center">
                  <Bot className="w-8 h-4" />
                </div>
                <div className="bg-gray-100 text-gray-800 px-4 py-3 rounded-lg">
                  <BotTypingLoader />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="flex space-x-3  pt-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className="w-full px-3 py-2 border border-[#0C4B43] rounded-lg "
            />
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className="px-4 py-2 flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Chatbot;
