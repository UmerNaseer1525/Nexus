import React, { useState } from 'react';
import { FaShieldAlt, FaLock } from 'react-icons/fa';

const SecuritySettings: React.FC = () => {
  const [password, setPassword] = useState("");
  const [twoFactor, setTwoFactor] = useState(false);

  const getStrength = (pass: string) => {
    if (pass.length === 0) return 0;
    if (pass.length < 6) return 1;
    if (pass.length < 10) return 2;
    return 3;
  };

  const strength = getStrength(password);
  const colors = ['bg-gray-200', 'bg-red-500', 'bg-yellow-500', 'bg-green-500'];
  const labels = ['None', 'Weak', 'Medium', 'Strong'];

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 flex items-center gap-3">
        <FaShieldAlt className="text-indigo-600" /> Security Center
      </h2>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 space-y-8">
        
        {/* Password Strength Meter */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <FaLock className="text-gray-400" /> Password Check
          </h3>
          <input 
            type="password" 
            placeholder="Test a password..." 
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none mb-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="flex gap-2 h-2 mb-2">
            {[1, 2, 3].map((level) => (
              <div key={level} className={`flex-1 rounded-full transition-all duration-300 ${strength >= level ? colors[strength] : 'bg-gray-200'}`}></div>
            ))}
          </div>
          <p className="text-sm text-gray-500 text-right">Strength: <span className="font-medium text-gray-700">{labels[strength]}</span></p>
        </div>

        <hr className="border-gray-100" />

        {/* two factor authentication Toggle */}
        <div className="flex justify-between items-center">
          <div>
            <h4 className="font-semibold text-gray-900 text-lg">Two-Factor Authentication (2FA)</h4>
            <p className="text-sm text-gray-500 mt-1">Secure your account with OTP verification.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={twoFactor} 
              onChange={() => setTwoFactor(!twoFactor)} 
              className="sr-only peer" 
            />
            <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-green-500"></div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;