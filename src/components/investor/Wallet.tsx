import React, { useState } from 'react';

const Wallet: React.FC = () => {
  const [balance, setBalance] = useState<number>(15000);
  const [amount, setAmount] = useState<string>("");
  
  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(amount);
    if (val > balance) return alert("Insufficient funds");
    setBalance(balance - val);
    alert(`Successfully transferred $${val}`);
    setAmount("");
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Financial Hub</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-medium opacity-80 mb-1 uppercase tracking-wider">Total Balance</h3>
            <h1 className="text-5xl font-bold mb-8">${balance.toLocaleString()}</h1>
            <div className="flex gap-4">
              <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-lg backdrop-blur-sm transition border border-white/10">Deposit</button>
              <button className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold shadow hover:bg-gray-100 transition">Withdraw</button>
            </div>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
        </div>

        {/* Transfer Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold mb-6 text-gray-800">Quick Transfer</h3>
          <form onSubmit={handleTransfer} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">Recipient Email</label>
              <input type="email" required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition" placeholder="entrepreneur@nexus.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">Amount ($)</label>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition" 
                placeholder="0.00" 
              />
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
              Send Funds
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Wallet;