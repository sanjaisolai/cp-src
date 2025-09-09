import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Upload, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { ClipLoader } from 'react-spinners';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { ProcessedSession } from '../types';
import { mockSessions } from '../data/mockData';
// Removed API usage; using static records for the table

const Records: React.FC = () => {
  const [sessions, setSessions] = useState<ProcessedSession[]>(() => {
    // Only use mock data for now to avoid localStorage issues
    return [...mockSessions];
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showPageSizeDropdown, setShowPageSizeDropdown] = useState(false);
  const navigate = useNavigate();

  // Listen for session updates
  React.useEffect(() => {
    const handleSessionUpdate = () => {
      // Only use mock data for now to avoid localStorage issues
      setSessions([...mockSessions]);
    };

    window.addEventListener('sessionUpdated', handleSessionUpdate);
    return () => window.removeEventListener('sessionUpdated', handleSessionUpdate);
  }, []);

  const handleUploadClick = () => {
    navigate('/process');
  };

  useEffect(() => {
    // Clear any problematic localStorage data and use only mock data
    localStorage.removeItem('processingSessions');
    // Recompute paginated static data when page or size changes
    handleGetRecords();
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

  const handleGetRecords = () => {
    setIsLoading(true);
    // Use only mock data to avoid localStorage issues
    const all = [...mockSessions];
    const total = all.length;
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const pageItems = all.slice(startIndex, endIndex);
    setSessions(pageItems);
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

  const totalPages = totalRecords > 0 ? Math.ceil(totalRecords / pageSize) : 1;
  
  // Debug pagination info
  console.log('Pagination Debug:', {
    currentPage,
    pageSize,
    totalRecords,
    totalPages,
    sessionsLength: sessions.length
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Records</h1>
        <div className="flex items-center space-x-2">
          <Button
            onClick={() => handleGetRecords()}
            className="flex items-center space-x-2"
            aria-label="Refresh table"
            disabled={isLoading}
            onKeyDown={(e: React.KeyboardEvent<HTMLButtonElement>) => { if (e.key === 'Enter' || e.key === ' ') handleGetRecords(); }}
          >
            {isLoading ? (
              <ClipLoader size={16} color="#0c4a42" />
            ) : (
              <RotateCcw className="w-4 h-4" />
            )}
            <span>Refresh</span>
          </Button>
          <Button
            onClick={handleUploadClick}
            className="flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Documents</span>
          </Button>
        </div>
      </div>

      {/* Sessions Table */}
      <Card className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Processing Sessions</h2>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <ClipLoader size={32} color="#0c4a42" />
            <span className="ml-3 text-gray-600">Loading records...</span>
          </div>
        ) : sessions.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">No sessions yet</h3>
            <p className="text-gray-600 mb-4">Start by uploading and processing your first documents</p>
            <Button onClick={handleUploadClick}>
              Upload Documents
            </Button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Tracking ID</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Escalation Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Created At</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((session) => (
                    <tr key={session.session_id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">{session.session_id}</td>
                      <td className="py-3 px-4">
                        {session.status === 'processing' ? (
                          <div className="flex items-center space-x-2">
                            <ClipLoader size={16} color="#0c4a42" />
                            <span className="text-sm text-gray-600">Processing...</span>
                          </div>
                        ) : (
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                            session.status === 'completed' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {(session as any).escalation_status && (
                          (session as any).escalation_status === 'processing' ? (
                            <div className="flex items-center space-x-2">
                              <ClipLoader size={16} color="#0c4a42" />
                              <span className="text-sm text-gray-600">Processing...</span>
                            </div>
                          ) : (
                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                              (session as any).escalation_status === 'yes' 
                                ? 'bg-red-100 text-red-800' 
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {(session as any).escalation_status === 'yes' ? 'Yes' : 'No'}
                            </span>
                          )
                        )}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{formatDate(session.inserted_on)}</td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => {
                            console.log('Eye icon clicked for session:', session.session_id, 'status:', session.status);
                            navigate(`/processed/${session.session_id}`);
                          }}
                          disabled={false}
                          className="p-2 rounded-full transition-colors hover:bg-gray-100 text-gray-600 hover:text-gray-800"
                          title={`View details (${session.status === 'completed' ? 'enabled' : 'disabled'})`}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {sessions.length > 0 && (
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
                  {/* <div className="text-sm text-gray-600">
                    Showing {sessions.length} of {totalRecords} records (Page {currentPage} of {totalPages})
                  </div> */}
                  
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
    </div>
  );
};

export default Records;