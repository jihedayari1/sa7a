import React, { useEffect, useState } from 'react';
import { enableTFA, disableTFA, generateTFASecret, generateQRCode } from '../../Guest/authentication/dummyauth';
import TFASetup from '../../Guest/components/TFAsetup';

export default function EmployerSettings({ activeTab = 'security' }) {
  const [message, setMessage] = useState('');
  const [twoFA, setTwoFA] = useState(false);
  const [showTfaSetup, setShowTfaSetup] = useState(false);
  const [tfaUserData, setTfaUserData] = useState(null);
  const [currentUser, setCurrentUser] = useState({});
  const [companyName, setCompanyName] = useState('Acme Corp');
  const [contactEmail, setContactEmail] = useState('hr@acme.test');

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    setCurrentUser(u);
    setTwoFA(!!u.tfaEnabled);
  }, []);

  const toast = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 2000);
  };

  const handleEnableTFA = async () => {
    const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    if (!user.username) {
      toast('Login first');
      return;
    }
    let tfaSecret = user.tfaSecret;
    if (!tfaSecret) {
      tfaSecret = generateTFASecret();
    }
    await generateQRCode(tfaSecret, user.username, 'Recrutopia'); // warm
    setTfaUserData({ ...user, tfaSecret });
    setShowTfaSetup(true);
  };

  const handleDisableTFA = () => {
    const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    if (!user.username) {
      toast('Login first');
      return;
    }
    const res = disableTFA(user.username);
    if (res.success) {
      setTwoFA(false);
      const updated = { ...user, tfaEnabled: false };
      localStorage.setItem('loggedUser', JSON.stringify(updated));
      setCurrentUser(updated);
      toast('TFA disabled');
    } else {
      toast('Disable failed');
    }
  };

  const handleTfaSetupComplete = () => {
    setShowTfaSetup(false);
    const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    if (!user.username) {
      toast('No user');
      return;
    }
    const res = enableTFA(user.username);
    if (res.success) {
      const updated = { ...user, tfaEnabled: true };
      localStorage.setItem('loggedUser', JSON.stringify(updated));
      setCurrentUser(updated);
      setTwoFA(true);
      toast('TFA enabled');
    } else {
      toast('Enable failed');
    }
  };

  const handleTfaSetupCancel = () => {
    setShowTfaSetup(false);
    setTfaUserData(null);
  };

  const handleSave = (e) => {
    e.preventDefault();
    toast('Saved');
  };

  const tab = activeTab;

  return (
    <form onSubmit={handleSave} className="w-full p-6 space-y-8">
      {message && (
        <div className="bg-cyan-500/10 border border-cyan-400/30 text-cyan-100 rounded-xl px-4 py-3">
          {message}
        </div>
      )}

      {tab === 'profile' && (
        <section className="bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-5 space-y-4">
          <h3 className="text-cyan-100 text-xl font-semibold">Company Profile</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-cyan-200 text-sm mb-2">Company name</label>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
              />
            </div>
            <div>
              <label className="block text-cyan-200 text-sm mb-2">Contact email</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full p-3 bg-white/10 border border-cyan-400/20 rounded-xl text-cyan-100"
              />
            </div>
          </div>
        </section>
      )}

      {tab === 'security' && (
        <section className="bg-white/5 backdrop-blur-lg rounded-2xl border border-cyan-400/20 p-5 space-y-6">
          <h3 className="text-cyan-100 text-xl font-semibold">Account & Security</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-white/5 border border-cyan-400/20 rounded-xl p-3">
              <div>
                <div className="text-cyan-100 font-medium">Two-Factor Authentication</div>
                <div className="text-cyan-200/80 text-sm">
                  {twoFA ? 'Enabled. Code required on login.' : 'Add an extra layer of security.'}
                </div>
                {twoFA && (
                  <div className="text-cyan-300/70 text-xs mt-1">✓ Next login requires code</div>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!twoFA) handleEnableTFA();
                  else if (window.confirm('Disable TFA?')) handleDisableTFA();
                }}
                className={`w-12 h-6 rounded-full relative transition-colors ${twoFA ? 'bg-cyan-500' : 'bg-gray-600'}`}
              >
                <span
                  className={`block w-5 h-5 bg-white rounded-full transform transition-transform ${
                    twoFA ? 'translate-x-6' : 'translate-x-1'
                  } mt-[2px]`}
                />
              </button>
            </div>

            {twoFA && (
              <div className="bg-green-500/10 border border-green-400/30 rounded-xl p-3 text-sm text-green-200">
                ✓ Active — keep your authenticator safe.
              </div>
            )}

            <div className="bg-green-500/10 border border-green-400/30 rounded-xl p-3">
              <div className="text-green-200 text-sm font-medium mb-2">TFA Debug</div>
              <button
                type="button"
                onClick={async () => {
                  const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');
                  if (!user.tfaSecret) {
                    alert('No secret.');
                    return;
                  }
                  const { getCurrentCode } = await import('../../Guest/authentication/tfa');
                  const c = await getCurrentCode(user.tfaSecret);
                  alert(`Current code: ${c}`);
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-full text-sm hover:bg-green-500 transition"
              >
                Show Expected Code
              </button>
            </div>

            {twoFA && (
              <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-4 text-sm text-amber-200">
                <div className="font-medium mb-2">Disable Two-Factor Authentication</div>
                <p className="mb-3">
                  Disabling removes the extra security layer. You will only use password to log in.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    window.confirm('Disable TFA? This lowers security.') && handleDisableTFA()
                  }
                  className="px-4 py-2 rounded-full bg-amber-600 hover:bg-amber-500 text-white text-sm transition"
                >
                  Disable TFA
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:from-cyan-500 hover:to-blue-500 transition border border-cyan-400/30"
        >
          Save Changes
        </button>
      </div>

      {showTfaSetup && tfaUserData && (
        <TFASetup
          user={tfaUserData}
            onSetupComplete={handleTfaSetupComplete}
            onCancel={handleTfaSetupCancel}
        />
      )}
    </form>
  );
}
