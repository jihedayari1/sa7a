// components/TFASetup.js
import React, { useState, useEffect } from 'react';
import { generateQRCode, verifyTFACode } from '../authentication/tfa';
import { enableTFA } from '../authentication/dummyauth';

const TFASetup = ({ user, onSetupComplete, onCancel }) => {
  const [qrCode, setQrCode] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: QR code, 2: verification

  useEffect(() => {
    const generateQR = async () => {
      try {
        const qr = await generateQRCode(user.tfaSecret, user.username, "Recrutopia");
        setQrCode(qr);
      } catch (err) {
        setError('Failed to generate QR code');
      }
    };
    
    generateQR();
  }, [user]);

  // In TFASetup.js - FIXED handleVerify function:
// In TFASetup.js - UPDATE handleVerify:
const handleVerify = async () => {
  console.log("🔐 Starting TFA verification...");
  setLoading(true);
  setError('');

  if (!verificationCode || verificationCode.length !== 6) {
    setError('Please enter a valid 6-digit code');
    setLoading(false);
    return;
  }

  console.log("🔢 Verifying code:", verificationCode);
  console.log("🔑 Using secret:", user.tfaSecret);

  try {
    // Verify the code
    const isValid = await verifyTFACode(user.tfaSecret, verificationCode);
    console.log("✅ Code validation result:", isValid);
    
    if (isValid) {
      console.log("🎯 Code valid, enabling TFA...");
      // Enable TFA for the user
      const result = enableTFA(user.username);
      console.log("📝 Enable TFA result:", result);
      
      if (result.success) {
        console.log("🎉 TFA setup complete!");
        onSetupComplete();
      } else {
        console.log("❌ Failed to enable TFA");
        setError('Failed to enable TFA');
      }
    } else {
      console.log("❌ Invalid verification code");
      setError('Invalid verification code. Please try again.');
    }
  } catch (err) {
    console.error('❌ TFA verification error:', err);
    setError('Verification failed. Please try again.');
  }
  
  setLoading(false);
};

  const handleManualSetup = () => {
    setStep(2);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900/90 border border-cyan-400/30 rounded-2xl p-6 max-w-md w-full">
        <h2 className="text-2xl font-bold text-cyan-200 mb-4 text-center">
          Set Up Two-Factor Authentication
        </h2>
        
        {step === 1 && (
          <div className="space-y-4">
            <p className="text-cyan-100 text-sm text-center">
              Scan this QR code with your authenticator app (Google Authenticator, Authy, etc.)
            </p>
            
            {qrCode && (
              <div className="flex justify-center">
                <img src={qrCode} alt="QR Code" className="w-48 h-48 border-2 border-cyan-400/30 rounded-lg" />
              </div>
            )}
            
            <div className="bg-white/5 rounded-lg p-3">
              <p className="text-cyan-100 text-sm text-center mb-2">
                Prefer to set up manually?
              </p>
              <button
                type="button"
                onClick={handleManualSetup}
                className="w-full p-2 text-cyan-300 border border-cyan-400/30 rounded-lg hover:bg-white/5 transition-all"
              >
                Enter Secret Key Manually
              </button>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 p-3 border border-cyan-400/30 text-cyan-300 rounded-full hover:bg-white/5 transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleManualSetup}
                className="flex-1 p-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-full hover:from-cyan-500 hover:to-blue-500 transition-all"
              >
                I've Scanned the QR Code
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="bg-white/5 rounded-lg p-3">
              <p className="text-cyan-100 text-sm text-center mb-2">
                Enter this secret key in your authenticator app:
              </p>
              <code className="block bg-black/30 px-3 py-2 rounded text-xs font-mono text-cyan-200 text-center break-all">
                {user.tfaSecret}
              </code>
            </div>

            {/* Replace the form with a div to avoid nested forms */}
            <div className="space-y-4">
              <div>
                <label className="block text-cyan-200 text-sm font-medium mb-2">
                  Enter verification code
                </label>
                <input
                  type="text"
                  maxLength="6"
                  placeholder="000000"
                  className="w-full p-3 bg-white/5 backdrop-blur-sm border border-cyan-400/30 rounded-full text-cyan-50 text-center text-lg font-mono focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-500/20"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleVerify();
                    }
                  }}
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
                  onClick={() => setStep(1)}
                  className="flex-1 p-3 border border-cyan-400/30 text-cyan-300 rounded-full hover:bg-white/5 transition-all"
                  disabled={loading}
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleVerify}
                  disabled={loading || verificationCode.length !== 6}
                  className="flex-1 p-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-full hover:from-cyan-500 hover:to-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Verifying...' : 'Verify & Enable'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TFASetup;