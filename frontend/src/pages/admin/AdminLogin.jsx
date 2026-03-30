import { useState } from 'react';
import { useStore } from '../../store/store';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Lock, User } from 'lucide-react';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setToken } = useStore();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5001/api/auth/login', {
        username,
        password
      });
      setToken(res.data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-[80vh] bg-[#F7FAFC] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-lg shadow-sm border border-brand-border">
        <div>
          <div className="w-16 h-16 bg-brand-blue rounded-lg mx-auto flex items-center justify-center mb-4">
             <span className="text-white font-bold text-3xl">B</span>
          </div>
          <h2 className="mt-2 text-center text-2xl font-bold text-brand-dark">Admin Login</h2>
          <p className="mt-2 text-center text-sm text-brand-gray">Sign in to Brand Marketplace</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded text-sm font-medium border border-red-100 flex items-center">
              <span className="mr-2">⚠️</span> {error}
            </div>
          )}
          
          <div className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-lightgray">
                <User size={20} />
              </div>
              <input
                type="text"
                required
                className="w-full px-4 py-3.5 pl-10 border border-brand-border rounded text-brand-dark focus:outline-none focus:border-brand-blue"
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-lightgray">
                <Lock size={20} />
              </div>
              <input
                type="password"
                required
                className="w-full px-4 py-3.5 pl-10 border border-brand-border rounded text-brand-dark focus:outline-none focus:border-brand-blue"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-medium rounded text-white bg-brand-blue hover:bg-blue-700 transition"
            >
              Log in
            </button>
          </div>
          
          <div className="text-center border-t border-brand-border pt-6">
            <p className="text-sm text-brand-lightgray">Demo credentials: admin / admin123</p>
          </div>
        </form>
      </div>
    </div>
  );
}
