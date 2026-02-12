
import React, { useState } from 'react';
import { ShieldIcon } from '../components/Icons';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 neural-bg">
      <div className="max-w-md w-full glass rounded-[24px] p-8 space-y-8 border border-white/10 shadow-2xl">
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[#32B8C6] flex items-center justify-center text-white glow-teal shadow-[0_0_30px_rgba(50,184,198,0.3)]">
            <ShieldIcon className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white">TamilGuard AI</h2>
          <p className="text-gray-400">Enterprise Tamil Content Moderation</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#181A1A] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#32B8C6]/50 focus:border-[#32B8C6] transition-all"
                placeholder="admin@corp.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#181A1A] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#32B8C6]/50 focus:border-[#32B8C6] transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-[#32B8C6] hover:bg-[#2CA8B5] text-white rounded-xl font-bold transition-all transform hover:scale-[1.02] glow-teal"
          >
            Sign In to Dashboard
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-[#1F2121] text-gray-500">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all">
            <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-5 h-5" alt="Google" />
            <span className="text-sm font-medium">Google SSO</span>
          </button>
          <button className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all">
            <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" className="w-5 h-5 invert" alt="Github" />
            <span className="text-sm font-medium">GitHub</span>
          </button>
        </div>

        <p className="text-center text-xs text-gray-500">
          Secure, AI-powered systems. Managed by Gov-Tech Group.
        </p>
      </div>
    </div>
  );
};

export default Login;
