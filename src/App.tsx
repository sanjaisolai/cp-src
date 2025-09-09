import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ChatbotProvider } from './context/ChatbotContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/Layout/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProcessDocuments from './pages/ProcessDocuments';
import Records from './pages/Records';
import ProcessedSession from './pages/ProcessedSession';
import Chatbot from './pages/Chatbot';

function App() {
  return (
    <AuthProvider>
      <ChatbotProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <MainLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="process" element={<ProcessDocuments />} />
              <Route path="records" element={<Records />} />
              <Route path="processed/:sessionId" element={<ProcessedSession />} />
              <Route path="chatbot" element={<Chatbot />} />
            </Route>
          </Routes>
        </Router>
      </ChatbotProvider>
    </AuthProvider>
  );
}

export default App;