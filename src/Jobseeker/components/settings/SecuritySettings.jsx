// components/settings/SecuritySettings.js
import React, { useState, useEffect } from "react";
import { enableTFA, disableTFA, generateTFASecret, generateQRCode, syncTFAStatus } from '../../../Guest/authentication/dummyauth';
import TFASetup from '../../../Guest/components/TFASetup';

export default function SecuritySettings({ isVisible, toast }) {
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [twoFA, setTwoFA] = useState(false);
  const [showTfaSetup, setShowTfaSetup] = useState(false);
  const [tfaUserData, setTfaUserData] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  
  const [sessions] = useState([
    { id: 1, device: "Chrome on Windows", ip: "102.88.xx.xx", lastActive: "2h ago", current: true },
    { id: 2, device: "Safari on iPhone", ip: "197.45.xx.xx", lastActive: "1d ago", current: false }
  ]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedUser") || "{}");
    setCurrentUser(user);
    
    if (user.username) {
      const actualTFAStatus = syncTFAStatus(user.username);
      setTwoFA(actualTFAStatus);
    } else {
      setTwoFA(user.tfaEnabled || false);
    }
  }, []);

  const handleEnableTFA = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("loggedUser") || "{}");
      
      if (!user || !user.username) {
        toast("Please log in first");
        return;
      }
      
      let tfaSecret = user.tfaSecret;
      let isReenabling = !!tfaSecret;
      
      if (!tfaSecret) {
        tfaSecret = generateTFASecret();
        console.log("🆕 Generating new TFA secret");
      } else {
        console.log("🔄 Reusing existing TFA secret for re-enablement");
      }
      
      const qrCode = await generateQRCode(tfaSecret, user.username, "Recrutopia");
      
      const userData = {
        ...user,
        tfaSecret,
        username: user.username
      };
      
      setTfaUserData(userData);
      setShowTfaSetup(true);
      
      console.log("🎯 TFA setup - Reenabling:", isReenabling, "Secret exists:", !!user.tfaSecret);
      
    } catch (error) {
      console.error('TFA setup error:', error);
      toast("Failed to setup TFA. Please try again.");
    }
  };

  const handleDisableTFA = () => {
    const user = JSON.parse(localStorage.getItem("loggedUser") || "{}");
    if (!user.username) {
      toast("Please log in first");
      return;
    }
    
    const result = disableTFA(user.username);
    
    if (result.success) {
      setTwoFA(false);
      const updatedUser = { ...user, tfaEnabled: false };
      localStorage.setItem("loggedUser", JSON.stringify(updatedUser));
      setCurrentUser(updatedUser);
      
      toast("Two-factor authentication disabled");
    } else {
      toast("Failed to disable TFA");
    }
  };

  const handleTfaSetupComplete = () => {
    setShowTfaSetup(false);
    
    const user = JSON.parse(localStorage.getItem("loggedUser") || "{}");
    
    if (!user.username) {
      toast("Error: No user logged in");
      return;
    }
    
    console.log("🎯 Finalizing TFA for:", user.username);
    
    const result = enableTFA(user.username);
    
    if (result.success) {
      setTwoFA(true);
      
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const systemUser = users.find(u => u.username === user.username);
      
      if (systemUser && systemUser.tfaEnabled === true) {
        toast("🎉 TFA enabled! Next login will require verification code.");
        console.log("✅ TFA properly enabled in system");
      } else {
        toast("⚠️ TFA may not be fully enabled - please check console");
        console.error("❌ TFA not set in users array:", systemUser);
      }
    } else {
      toast("Failed to enable TFA");
      setTwoFA(false);
    }
  };

  const handleTfaSetupCancel = () => {
    setShowTfaSetup(false);
    setTfaUserData(null);
  };

  const revokeSession = (id) => {
    toast(id === 1 ? "Can't revoke current session" : "Session revoked");
  };

  return (
    <>
      <section className={`
        w-full bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-5 sm:p-6
        transform transition-all duration-700 ease-out
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}
      `}>
        <h3 className="text-cyan-100 text-xl font-semibold mb-4">Account & Security</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Change Password */}
          <div className="space-y-4">
            <div>
              <label className="block text-cyan-200 text-sm mb-2">Current password</label>
              <input
                type="password"
                value={currentPwd}
                onChange={(e) => setCurrentPwd(e.target.value)}
                className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-cyan-200 text-sm mb-2">New password</label>
                <input
                  type="password"
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
                />
              </div>
              <div>
                <label className="block text-cyan-200 text-sm mb-2">Confirm password</label>
                <input
                  type="password"
                  value={confirmPwd}
                  onChange={(e) => setConfirmPwd(e.target.value)}
                  className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => toast("Password change requested")}
              className="px-4 py-2 rounded-full text-sm text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition"
            >
              Update Password
            </button>
          </div>

          {/* 2FA & Sessions */}
          <div className="space-y-4">
            {/* TFA Toggle Section */}
            <div className="flex items-center justify-between bg-white/5 border border-cyan-400/20 rounded-xl p-3">
              <div>
                <div className="text-cyan-100 font-medium">Two-Factor Authentication</div>
                <div className="text-cyan-200/80 text-sm">
                  {twoFA 
                    ? "TFA is enabled. You'll need a verification code to log in." 
                    : "Add an extra layer of security to your account"
                  }
                </div>
                {twoFA && (
                  <div className="text-cyan-300/70 text-xs mt-1">
                    ✓ Next login will require verification code
                  </div>
                )}
              </div>
            
            <button
              type="button"
              onClick={() => {
                if (!twoFA) {
                  handleEnableTFA();
                } else {
                  if (window.confirm("Are you sure you want to disable Two-Factor Authentication? This will make your account less secure.")) {
                    handleDisableTFA();
                  }
                }
              }}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                twoFA ? "bg-cyan-500" : "bg-gray-600"
              }`}
            >
              <span
                className={`block w-5 h-5 bg-white rounded-full transform transition-transform ${
                  twoFA ? "translate-x-6" : "translate-x-1"
                } mt-[2px]`}
              />
            </button>
            </div>

            {/* Disable TFA Section */}
            {twoFA && (
              <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-4">
                <div className="text-amber-200 font-medium mb-2">Disable Two-Factor Authentication</div>
                <div className="text-amber-200/80 text-sm mb-3">
                  Disabling TFA will remove the extra security layer from your account. 
                  You'll no longer need a verification code to log in.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("⚠️ Security Warning\n\nAre you sure you want to disable Two-Factor Authentication?\n\nThis will make your account less secure and easier to compromise.")) {
                      handleDisableTFA();
                    }
                  }}
                  className="px-4 py-2 rounded-full text-sm text-white bg-amber-600 hover:bg-amber-500 transition border border-amber-500/30"
                >
                  Disable TFA
                </button>
              </div>
            )}

            {/* Active Sessions */}
            <div className="bg-white/5 border border-cyan-400/20 rounded-xl p-3">
              <div className="text-cyan-100 font-medium mb-2">Active Sessions</div>
              <ul className="space-y-2">
                {sessions.map((s) => (
                  <li key={s.id} className="flex items-center justify-between text-cyan-200/90">
                    <div className="text-sm">
                      <div>{s.device} • {s.ip}</div>
                      <div className="text-xs text-cyan-200/70">Last active: {s.lastActive} {s.current && "(current)"}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => revokeSession(s.id)}
                      className="text-xs px-3 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-cyan-400/20 text-cyan-100"
                    >
                      Revoke
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* TFA Status Info */}
            {twoFA && (
              <div className="bg-green-500/10 border border-green-400/30 rounded-xl p-3">
                <div className="text-green-200 font-medium mb-1">✓ Two-Factor Authentication Active</div>
                <div className="text-green-200/80 text-sm">
                  Your account is protected with an extra security layer. 
                  Keep your authenticator app secure and consider saving backup codes.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TFA Setup Modal */}
      {showTfaSetup && tfaUserData && (
        <TFASetup
          user={tfaUserData}
          onSetupComplete={handleTfaSetupComplete}
          onCancel={handleTfaSetupCancel}
        />
      )}
    </>
  );
}