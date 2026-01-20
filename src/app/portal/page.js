'use client';

import { useScrollReveal } from '@/hooks';
import { Shield, Lock, LogOut, Key, User, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function PortalPage() {
  useScrollReveal();
  const [mounted, setMounted] = useState(false);
  
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [view, setView] = useState('login'); // 'login', 'dashboard', 'change-password'
  
  // Form State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Change Password State
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Feedback
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Initialize Credentials on Client Mount
  useEffect(() => {
    setMounted(true);
    const storedCreds = localStorage.getItem('defencex_portal_auth_v2');
    
    if (!storedCreds) {
      // Set default credentials if not present
      localStorage.setItem('defencex_portal_auth_v2', JSON.stringify({
        username: 'admin',
        password: 'admin123'
      }));
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    
    // Simple basic validation
    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    try {
      const creds = JSON.parse(localStorage.getItem('defencex_portal_auth_v2'));
      
      // Check credentials (case-insensitive for username)
      if (creds && username.toLowerCase() === creds.username.toLowerCase() && password === creds.password) {
        setIsAuthenticated(true);
        setView('dashboard');
        setUsername('');
        setPassword('');
      } else {
        setError('Invalid credentials. Access denied.');
      }
    } catch (err) {
      setError('System error. Please reset application data.');
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!oldPassword || !newPassword || !confirmPassword) {
      setError('All fields are required.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }

    try {
      const creds = JSON.parse(localStorage.getItem('defencex_portal_auth_v2'));
      
      if (creds && oldPassword === creds.password) {
        // Update password
        const newCreds = { ...creds, password: newPassword };
        localStorage.setItem('defencex_portal_auth_v2', JSON.stringify(newCreds));
        
        setSuccess('Password updated successfully.');
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
        
        // Return to dashboard after short delay
        setTimeout(() => {
            setSuccess('');
            setView('dashboard');
        }, 1500);
      } else {
        setError('Incorrect current password.');
      }
    } catch (err) {
      setError('Failed to update password.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setView('login');
    setUsername('');
    setPassword('');
    setError('');
    setSuccess('');
  };

  if (!mounted) return null;

  return (
    <div className="pt-32 min-h-screen bg-slate-50 flex items-center justify-center p-6">
      
      {/* LOGIN VIEW */}
      {view === 'login' && (
        <div className="bg-white p-8 md:p-12 rounded-sm shadow-xl w-full max-w-md border border-stone-200">
            <div className="text-center mb-8">
                <div className="w-12 h-12 bg-slate-900 rounded-sm flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-amber-500" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 font-serif mb-2">Portal Access</h1>
                <p className="text-slate-500 text-sm">Authorized Personnel Only</p>
            </div>
            
            <form className="space-y-6" onSubmit={handleLogin}>
                {error && (
                    <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-semibold rounded-sm">
                        {error}
                    </div>
                )}
                
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Username</label>
                    <input 
                        type="text" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full p-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-amber-600 outline-none transition-colors"
                        placeholder="Enter username"
                        autoComplete="username"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Password</label>
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-amber-600 outline-none transition-colors"
                        placeholder="••••••••"
                        autoComplete="current-password"
                    />
                </div>
                
                <button type="submit" className="w-full py-3 bg-slate-900 text-white font-bold uppercase tracking-wider text-sm hover:bg-blue-900 transition-colors shadow-lg flex items-center justify-center gap-2 active:scale-95">
                    <Lock className="w-4 h-4" />
                    Secure Login
                </button>
            </form>
            
            <div className="mt-6 text-center">
                <span className="text-xs text-slate-400">Default: admin / admin123</span>
            </div>
        </div>
      )}

      {/* DASHBOARD VIEW */}
      {view === 'dashboard' && (
        <div className="bg-white p-8 md:p-12 rounded-sm shadow-xl w-full max-w-2xl border border-stone-200">
             <div className="flex justify-between items-start mb-8 border-b border-stone-100 pb-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center border border-green-100">
                        <User className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 font-serif">Welcome, Admin</h1>
                        <p className="text-slate-500 text-xs uppercase tracking-wider">System Operational</p>
                    </div>
                </div>
                <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-sm text-xs font-bold uppercase tracking-wide transition-colors">
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                 {/* Placeholder for actual portal content */}
                 <div className="p-6 bg-slate-50 rounded-sm border border-stone-200">
                    <h3 className="font-bold text-slate-900 mb-2">Registry Status</h3>
                    <p className="text-slate-600 text-sm mb-4">Database connection active. 0 pending verifications.</p>
                     <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full w-full bg-green-500"></div>
                     </div>
                 </div>

                 <div className="p-6 bg-slate-50 rounded-sm border border-stone-200">
                    <h3 className="font-bold text-slate-900 mb-2">Security</h3>
                    <button 
                        onClick={() => setView('change-password')}
                        className="w-full py-2 bg-white border border-stone-300 text-slate-700 font-bold text-xs uppercase hover:border-amber-600 hover:text-amber-600 transition-colors flex items-center justify-center gap-2"
                    >
                        <Key className="w-3 h-3" />
                        Change Password
                    </button>
                 </div>
            </div>
        </div>
      )}

      {/* CHANGE PASSWORD VIEW */}
      {view === 'change-password' && (
        <div className="bg-white p-8 md:p-12 rounded-sm shadow-xl w-full max-w-md border border-stone-200">
             <div className="text-center mb-8">
                <div className="w-12 h-12 bg-amber-50 rounded-sm flex items-center justify-center mx-auto mb-4">
                    <Key className="w-6 h-6 text-amber-600" />
                </div>
                <h1 className="text-xl font-bold text-slate-900 font-serif mb-2">Change Password</h1>
                <p className="text-slate-500 text-sm">Update your secure access credentials</p>
            </div>

             <form className="space-y-4" onSubmit={handleChangePassword}>
                {error && (
                    <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-semibold rounded-sm">
                        {error}
                    </div>
                )}
                 {success && (
                    <div className="p-3 bg-green-50 border border-green-100 text-green-600 text-xs font-semibold rounded-sm flex items-center gap-2">
                        <CheckCircle className="w-3 h-3" />
                        {success}
                    </div>
                )}

                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Current Password</label>
                    <input 
                        type="password" 
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        className="w-full p-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-amber-600 outline-none transition-colors"
                        autoComplete="current-password"
                    />
                </div>
                <div>
                     <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">New Password</label>
                    <input 
                        type="password" 
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full p-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-amber-600 outline-none transition-colors"
                        autoComplete="new-password"
                    />
                </div>
                <div>
                     <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Confirm New Password</label>
                    <input 
                        type="password" 
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full p-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-amber-600 outline-none transition-colors"
                        autoComplete="new-password"
                    />
                </div>

                <div className="pt-2 flex flex-col gap-2">
                    <button type="submit" className="w-full py-3 bg-slate-900 text-white font-bold uppercase tracking-wider text-sm hover:bg-blue-900 transition-colors shadow-lg active:scale-95">
                        Update Password
                    </button>
                    <button 
                        type="button" 
                        onClick={() => {
                            setError('');
                            setSuccess('');
                            setView('dashboard');
                        }}
                        className="w-full py-3 bg-transparent text-slate-500 font-bold uppercase tracking-wider text-xs hover:text-slate-900 transition-colors"
                    >
                        Cancel
                    </button>
                </div>
             </form>
        </div>
      )}

    </div>
  );
}
