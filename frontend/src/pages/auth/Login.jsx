import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-6 font-sans text-white">
      <div className="max-w-md w-full bg-[#1e1e1e] rounded-2xl shadow-2xl border border-white/5 p-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Clinical Curator</h1>
          <p className="text-gray-400 mt-2 text-sm text-balance">Sign in to your professional medical dashboard.</p>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
            <input
              type="email"
              className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white focus:border-[#FE5D26] outline-none transition-all placeholder:text-gray-600"
              placeholder="dr.aris@curator.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 bg-[#262626] border border-white/10 rounded-xl text-white focus:border-[#FE5D26] outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <Link
            to="/dashboard"
            className="block w-full bg-[#FE5D26] hover:bg-[#e45222] text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-[#FE5D26]/10 mt-4 text-center cursor-pointer"
          >
            Login
          </Link>
        </form>

      </div>
    </div>
  );
};

export default Login;