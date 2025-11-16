// components/TFAVerification.js
import React, { useState } from 'react';
import { verifyTFA } from '../authentication/dummyauth';

const TFAVerification = ({ user, onVerificationComplete, onBack }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!code || code.length !== 6) {
      setError('Please enter a valid 6-digit code');
      setLoading(false);
      return;
    }

    // Await the async verification
    const result = await verifyTFA(user.username, code);
    
    if (result.success) {
      onVerificationComplete(result.user);
    } else {
      setError(result.error || 'Invalid verification code');
    }
    
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900/90 border border-cyan-400/30 rounded-2xl p-6 max-w-md w-full">
        <h2 className="text-2xl font-bold text-cyan-200 mb-2 text-center">
          Two-Factor Authentication
        </h2>
        
        <p className="text-cyan-100 text-sm text-center mb-6">
          Enter the 6-digit code from your authenticator app
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              maxLength="6"
              placeholder="000000"
              className="w-full p-4 bg-white/5 backdrop-blur-sm border border-cyan-400/30 rounded-full text-cyan-50 text-center text-xl font-mono focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              autoFocus
            />
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-400/30 rounded-xl p-3">
              <p className="text-red-300 text-sm text-center">{error}</p>
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 p-3 border border-cyan-400/30 text-cyan-300 rounded-full hover:bg-white/5 transition-all"
              disabled={loading}
            >
              Back to Login
            </button>
            <button
              type="submit"
              disabled={loading || code.length !== 6}
              className="flex-1 p-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-full hover:from-cyan-500 hover:to-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Verifying...' : 'Verify'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TFAVerification;