import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import { FileText, Mail, Lock } from 'lucide-react';
import CenturyPropertiesLogo from '../components/CenturyPropertiesLogo';
import { apiRequest, LoginApiRequest } from '../components/API/apiFunctions';
import { setCookie } from '../utils/cookieUtils';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

   handleLogin();
  };



  const handleLogin = async () => {
    console.log(email, password); 
    const dataParams = JSON.stringify({
      flag: "login_api",
      email: email,
      password: password
    });

    try {
      const response = await LoginApiRequest(dataParams);
      console.log(JSON.parse(response.body),"responseee");

      if (response && response.statusCode === 200) {
        // Parse the body if it's a JSON string
        let parsedData;
        if (typeof response.body === 'string') {
          parsedData = JSON.parse(response.body);
        } else {
          parsedData = response.body;
        }
        console.log(parsedData,"parsedData");
        // Store all relevant data in cookies
        setCookie('user_id', parsedData.user_attributes.sub);
        setCookie('email', parsedData.user_attributes.email);
        setCookie('role', parsedData.user_attributes.profile);
        setCookie('username', parsedData.user_attributes.name);
        setCookie('id_token', parsedData.tokens.id_token);


        // Store the entire response for future use
        setCookie('login_response', JSON.stringify(parsedData));

        // Call the login function from AuthContext
        const loginSuccess = await login(parsedData);
        
        if (loginSuccess) {
          // Navigate to dashboard
          navigate('/dashboard');
        } else {
          setError('Login failed. Please try again.');
        }
      } else {
        setError('Login failed. Please check your credentials.');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('An error occurred during login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#f3f3f3' }}>
      <Card className="w-full max-w-4xl overflow-hidden">
        <div className="flex flex-col md:flex-row min-h-[600px]">
          {/* Left Side - Login Form */}
          <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">
              <div className="text-center mb-8">
              
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
                <p className="text-gray-600">Sign in to your document processing account</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="password"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>

             
            </div>
          </div>

          {/* Right Side - Placeholder Image */}
          <div className="flex-1 bg-gradient-to-br from-green-800 to-teal-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-black bg-opacity-20"></div>
            <div className="relative z-10 p-8 md:p-12 flex flex-col justify-center h-full text-white">
              <h2 className="text-4xl font-bold mb-6">Process Documents with Confidence</h2>
              <p className="text-xl opacity-90 mb-8">
                Advanced AI-powered document processing for Purchase Orders, Sales Invoices, and Delivery Receipts.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span>Automated field extraction</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span>Cross-document validation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span>Real-time processing status</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Login;