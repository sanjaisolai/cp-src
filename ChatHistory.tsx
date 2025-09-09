import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, MessageCircle, ChevronLeft, ChevronRight, RotateCcw, X } from 'lucide-react';
import { ClipLoader } from 'react-spinners';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

// Types for chat history
interface ChatHistory {
  id: string;
  datetime: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  summary: string;
  conversation: string;
}

// Mock data for chat history
const mockChatHistory: ChatHistory[] = [
  {
    id: 'chat-001',
    datetime: '2024-01-15T10:30:00Z',
    sentiment: 'positive',
    summary: 'User asked about product features and pricing. Provided detailed information about our premium plans and features.',
    conversation: 'User: Hi, I\'m interested in your premium features. Can you tell me more about the pricing?\n\nBot: Hello! I\'d be happy to help you with information about our premium features and pricing. We offer three main plans:\n\n1. Basic Plan - $9.99/month\n   - Core features\n   - Email support\n   - 5GB storage\n\n2. Pro Plan - $19.99/month\n   - All Basic features\n   - Priority support\n   - 50GB storage\n   - Advanced analytics\n\n3. Enterprise Plan - $49.99/month\n   - All Pro features\n   - 24/7 phone support\n   - Unlimited storage\n   - Custom integrations\n\nWould you like me to explain any specific features in more detail?\n\nUser: What about the Pro plan analytics?\n\nBot: Great question! The Pro plan analytics include:\n\n- Real-time dashboard\n- Custom reports\n- Data export capabilities\n- User behavior tracking\n- Performance metrics\n\nThese analytics help you understand user engagement and optimize your workflow. Would you like to see a demo or have any other questions?'
  },
  {
    id: 'chat-002',
    datetime: '2024-01-15T14:22:00Z',
    sentiment: 'neutral',
    summary: 'Technical support inquiry about login issues. Provided troubleshooting steps.',
    conversation: 'User: I\'m having trouble logging into my account. It keeps saying "invalid credentials" but I know my password is correct.\n\nBot: I\'m sorry to hear you\'re experiencing login issues. Let\'s troubleshoot this step by step:\n\n1. First, try clearing your browser cache and cookies\n2. Make sure Caps Lock is not enabled\n3. Try logging in from an incognito/private browsing window\n4. If the issue persists, try resetting your password\n\nIf none of these steps work, please contact our support team at support@company.com with your username and we\'ll investigate further.\n\nUser: I tried clearing cache but still having issues.\n\nBot: Since clearing the cache didn\'t resolve the issue, let\'s try a password reset. I\'ll send you a password reset link to your registered email address. Please check your inbox and spam folder. If you don\'t receive the email within 5 minutes, please let me know and I\'ll escalate this to our technical team.'
  },
  {
    id: 'chat-003',
    datetime: '2024-01-14T16:45:00Z',
    sentiment: 'negative',
    summary: 'User reported a bug with the mobile app. Escalated to technical team.',
    conversation: 'User: The mobile app keeps crashing when I try to upload photos. This is really frustrating!\n\nBot: I sincerely apologize for the inconvenience with the mobile app crashes. This is definitely not the experience we want you to have.\n\nTo help us resolve this quickly, could you please provide:\n\n1. Your device model and operating system version\n2. The app version you\'re using\n3. When exactly the crash occurs (during upload, after selecting photos, etc.)\n4. Any error messages you see\n\nI\'m escalating this to our technical team immediately. They will investigate and we\'ll provide a fix as soon as possible. I\'ll also ensure you receive a follow-up within 24 hours.\n\nUser: iPhone 13, iOS 17.2, app version 2.1.3. Crashes right when I tap the upload button.\n\nBot: Thank you for the detailed information. I\'ve escalated this critical issue to our technical team with high priority. This appears to be a known issue with iOS 17.2 and our current app version. Our team is working on a hotfix that should be available within 48 hours.\n\nIn the meantime, you can try using the web version for photo uploads. I\'ll personally follow up with you once the fix is deployed.'
  },
  {
    id: 'chat-004',
    datetime: '2024-01-14T09:15:00Z',
    sentiment: 'positive',
    summary: 'User praised the new dashboard design and requested additional customization options.',
    conversation: 'User: I love the new dashboard design! It\'s so much cleaner and easier to navigate. Great work!\n\nBot: Thank you so much for the positive feedback! We\'re thrilled that you\'re enjoying the new dashboard design. Our team worked hard to make it more intuitive and user-friendly.\n\nIs there anything specific about the new design that you particularly like, or any additional features you\'d like to see?\n\nUser: I really like the customizable widgets. Could we have more color themes?\n\nBot: Absolutely! We\'re actually working on expanding the customization options, including more color themes. We\'re planning to add:\n\n- Dark mode theme\n- High contrast theme\n- Custom color picker\n- Seasonal themes\n- Company branding options\n\nThese should be available in our next major update (version 3.0) scheduled for next month. Would you like to be notified when these features are released?'
  },
  {
    id: 'chat-005',
    datetime: '2024-01-13T20:30:00Z',
    sentiment: 'neutral',
    summary: 'General inquiry about account settings and privacy options.',
    conversation: 'User: How do I change my privacy settings? I want to make my profile more private.\n\nBot: I can help you adjust your privacy settings. Here\'s how to access and modify them:\n\n1. Go to your account settings\n2. Click on "Privacy & Security"\n3. You\'ll see several options:\n   - Profile visibility (Public, Friends only, Private)\n   - Contact information visibility\n   - Activity status\n   - Data sharing preferences\n\nWhich specific privacy settings would you like to modify?\n\nUser: I want to hide my email and phone number from other users.\n\nBot: Perfect! To hide your contact information:\n\n1. In Privacy & Security settings\n2. Under "Contact Information"\n3. Uncheck "Show email to other users"\n4. Uncheck "Show phone number to other users"\n5. Click "Save Changes"\n\nYour email and phone number will now only be visible to you and won\'t appear in your public profile or be searchable by other users.'
  }
];

const ChatHistory: React.FC = () => {
  const [chatHistory, setChatHistory] = useState<ChatHistory[]>(() => {
    return [...mockChatHistory];
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showPageSizeDropdown, setShowPageSizeDropdown] = useState(false);
  const [selectedChat, setSelectedChat] = useState<ChatHistory | null>(null);
  const [modalType, setModalType] = useState<'summary' | 'conversation' | null>(null);
  const navigate = useNavigate();

  // Listen for chat updates
  React.useEffect(() => {
    const handleChatUpdate = () => {
      setChatHistory([...mockChatHistory]);
    };

    window.addEventListener('chatUpdated', handleChatUpdate);
    return () => window.removeEventListener('chatUpdated', handleChatUpdate);
  }, []);

  const handleStartChatClick = () => {
    navigate('/chat');
  };

  useEffect(() => {
    // Recompute paginated data when page or size changes
    handleGetChatHistory();
  }, [currentPage, pageSize]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.page-size-dropdown')) {
        setShowPageSizeDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleGetChatHistory = () => {
    setIsLoading(true);
    const all = [...mockChatHistory];
    const total = all.length;
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const pageItems = all.slice(startIndex, endIndex);
    setChatHistory(pageItems);
    setTotalRecords(total);
    setIsLoading(false);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  const handleViewSummary = (chat: ChatHistory) => {
    setSelectedChat(chat);
    setModalType('summary');
  };

  const handleViewConversation = (chat: ChatHistory) => {
    setSelectedChat(chat);
    setModalType('conversation');
  };

  const closeModal = () => {
    setSelectedChat(null);
    setModalType(null);
  };

  const totalPages = totalRecords > 0 ? Math.ceil(totalRecords / pageSize) : 1;
  
  // Debug pagination info
  console.log('Pagination Debug:', {
    currentPage,
    pageSize,
    totalRecords,
    totalPages,
    chatHistoryLength: chatHistory.length
  });

  // Format date function
  const formatDate = (dateString: string) => {
    if (!dateString) return 'Invalid Date';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid Date';
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get sentiment badge styling
  const getSentimentBadgeStyle = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-800';
      case 'negative':
        return 'bg-red-100 text-red-800';
      case 'neutral':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Chat History</h1>
        <div className="flex items-center space-x-2">
          <Button
            onClick={() => handleGetChatHistory()}
            className="flex items-center space-x-2"
            aria-label="Refresh table"
            disabled={isLoading}
            onKeyDown={(e: React.KeyboardEvent<HTMLButtonElement>) => { if (e.key === 'Enter' || e.key === ' ') handleGetChatHistory(); }}
          >
            {isLoading ? (
              <ClipLoader size={16} color="#0c4a42" />
            ) : (
              <RotateCcw className="w-4 h-4" />
            )}
            <span>Refresh</span>
          </Button>
          <Button
            onClick={handleStartChatClick}
            className="flex items-center space-x-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Start New Chat</span>
          </Button>
        </div>
      </div>

      {/* Chat History Table */}
      <Card className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Chatbot Interactions</h2>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <ClipLoader size={32} color="#0c4a42" />
            <span className="ml-3 text-gray-600">Loading chat history...</span>
          </div>
        ) : chatHistory.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">No chat history yet</h3>
            <p className="text-gray-600 mb-4">Start a conversation with our chatbot to see your chat history here</p>
            <Button onClick={handleStartChatClick}>
              Start New Chat
            </Button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Datetime</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Sentiment</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Summary</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {chatHistory.map((chat) => (
                    <tr key={chat.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">{formatDate(chat.datetime)}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getSentimentBadgeStyle(chat.sentiment)}`}>
                          {chat.sentiment.charAt(0).toUpperCase() + chat.sentiment.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">
                        {chat.summary}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleViewSummary(chat)}
                            className="p-2 rounded-full transition-colors hover:bg-gray-100 text-gray-600 hover:text-gray-800"
                            title="View summary"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleViewConversation(chat)}
                            className="p-2 rounded-full transition-colors hover:bg-gray-100 text-gray-600 hover:text-gray-800"
                            title="View full conversation"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {chatHistory.length > 0 && (
              <div className="flex items-center justify-between mt-6">
                {/* Left side - Rows per page selector */}
                <div className="relative page-size-dropdown">
                  <button 
                    onClick={() => setShowPageSizeDropdown(!showPageSizeDropdown)}
                    className="px-4 py-2 rounded-md text-sm bg-white border border-blue-500 text-gray-600 flex items-center space-x-2"
                  >
                    <span>{pageSize} / page</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${showPageSizeDropdown ? 'rotate-90' : 'rotate-0'}`} />
                  </button>
                  
                  {/* Dropdown menu - Opens upward */}
                  {showPageSizeDropdown && (
                    <div className="absolute left-0 bottom-full mb-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-[120px]">
                      {[10, 20, 50].map((size) => (
                        <button
                          key={size}
                          onClick={() => {
                            handlePageSizeChange(size);
                            setShowPageSizeDropdown(false);
                          }}
                          className={`w-full px-4 py-2 text-left text-sm hover:bg-blue-50 ${
                            pageSize === size ? 'bg-blue-100 text-blue-600' : 'text-gray-700'
                          }`}
                        >
                          {size} / page
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Right side - Navigation controls */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        console.log('Previous button clicked, currentPage:', currentPage, 'newPage:', currentPage - 1);
                        handlePageChange(currentPage - 1);
                      }}
                      disabled={currentPage === 1}
                      className={`p-2 rounded-md transition-colors ${
                        currentPage === 1
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                      }`}
                      title={`Previous page (${currentPage === 1 ? 'disabled' : 'enabled'})`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    
                    {/* Page number buttons */}
                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNumber = index + 1;
                      return (
                        <button
                          key={pageNumber}
                          onClick={() => {
                            console.log('Page button clicked, page:', pageNumber);
                            handlePageChange(pageNumber);
                          }}
                          className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                            currentPage === pageNumber
                              ? 'bg-white border border-blue-500 text-blue-600'
                              : 'bg-gray-100 border border-gray-200 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {pageNumber}
                        </button>
                      );
                    })}
                    
                    <button
                      onClick={() => {
                        console.log('Next button clicked, currentPage:', currentPage, 'newPage:', currentPage + 1, 'totalPages:', totalPages);
                        handlePageChange(currentPage + 1);
                      }}
                      disabled={currentPage === totalPages}
                      className={`p-2 rounded-md transition-colors ${
                        currentPage === totalPages
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                      }`}
                      title={`Next page (${currentPage === totalPages ? 'disabled' : 'enabled'})`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </Card>

      {/* Modal for Summary and Conversation */}
      {selectedChat && modalType && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">
                {modalType === 'summary' ? 'Chat Summary' : 'Full Conversation'}
              </h3>
              <button
                onClick={closeModal}
                className="p-2 rounded-full transition-colors hover:bg-gray-100 text-gray-600 hover:text-gray-800"
                title="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                {/* Chat Info */}
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>Date: {formatDate(selectedChat.datetime)}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentBadgeStyle(selectedChat.sentiment)}`}>
                    {selectedChat.sentiment.charAt(0).toUpperCase() + selectedChat.sentiment.slice(1)}
                  </span>
                </div>

                {/* Content */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                    {modalType === 'summary' ? selectedChat.summary : selectedChat.conversation}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end p-6 border-t border-gray-200">
              <Button onClick={closeModal}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatHistory;