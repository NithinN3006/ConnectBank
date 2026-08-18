import React, { useState } from 'react';
import { MOCK_DATA } from '../data/mockData';
import { Landmark, Plus, Settings2, Info, ArrowRight, Download, Upload } from 'lucide-react';

const Accounts = () => {
    const { accounts, dashboardSummary } = MOCK_DATA;
    const [expandedAccountId, setExpandedAccountId] = useState(null);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount).replace('₹', '₹');
    };

    return (
        <div className="max-w-[1400px] mx-auto space-y-6 pb-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-[22px] font-bold text-gray-900 leading-tight">Accounts & Banking</h2>
                    <p className="text-[13px] text-gray-500 mt-1">Manage your connected bank accounts and view balances.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                        <Settings2 size={14} />
                        Manage Bank Feeds
                    </button>
                    <button className="flex items-center gap-1.5 bg-blue-600 border border-blue-600 px-3 py-1.5 rounded-lg text-xs font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm">
                        <Plus size={14} />
                        Add Bank Account
                    </button>
                </div>
            </div>

            {/* Summary Cards to match dashboard style */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                    <div className="flex justify-between items-start mb-2">
                        <p className="text-[13px] text-gray-500 font-medium">Total Balance</p>
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                            <Landmark size={16} />
                        </div>
                    </div>
                    <h3 className="text-[22px] font-bold text-gray-900 mb-2">{formatCurrency(dashboardSummary.totalBalance)}</h3>
                    <p className="text-[11px] text-gray-500 font-medium">Across {accounts.length} active accounts</p>
                </div>
                <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                    <div className="flex justify-between items-start mb-2">
                        <p className="text-[13px] text-gray-500 font-medium">Monthly Inflow</p>
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <Download size={16} />
                        </div>
                    </div>
                    <h3 className="text-[22px] font-bold text-gray-900 mb-2">₹1,42,60,000</h3>
                    <p className="text-[11px] text-green-600 font-medium">↑ Healthy cash flow</p>
                </div>
                <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                    <div className="flex justify-between items-start mb-2">
                        <p className="text-[13px] text-gray-500 font-medium">Monthly Outflow</p>
                        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                            <Upload size={16} />
                        </div>
                    </div>
                    <h3 className="text-[22px] font-bold text-gray-900 mb-2">₹95,40,000</h3>
                    <p className="text-[11px] text-gray-500 font-medium">Within expected range</p>
                </div>
            </div>

            <div className="bg-white rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50 overflow-hidden">
                <div className="p-5 border-b border-gray-50 flex justify-between items-center bg-white">
                    <h3 className="font-bold text-[15px] text-gray-900">Connected Accounts</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5 bg-[#f8fafc]">
                    {accounts.map(acc => (
                        <div key={acc.id} className="bg-white rounded-[12px] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                            <div className="p-5 flex-1">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                                            <Landmark size={20} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[14px] text-gray-900 leading-tight">{acc.accountName}</h3>
                                            <p className="text-[11px] text-gray-500 mt-0.5">{acc.bank} • {acc.maskedAccountNumber}</p>
                                        </div>
                                    </div>
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${acc.balance < 0 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                                        {acc.balance < 0 ? 'Overdraft' : 'Active'}
                                    </span>
                                </div>
                                <div className="pt-2">
                                    <p className="text-[11px] text-gray-500 font-medium mb-0.5">Available Balance</p>
                                    <p className={`text-[20px] font-extrabold ${acc.balance < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                                        {formatCurrency(acc.balance)}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-5 py-3 border-t border-gray-50 flex justify-between items-center">
                                <button className="text-[12px] text-blue-600 font-semibold hover:underline flex items-center gap-1">
                                    View Statement <ArrowRight size={12} />
                                </button>
                                <span className="text-[10px] text-gray-400 font-medium">Updated just now</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="text-center text-[11px] text-gray-400 pt-2 pb-2">
                © 2024 ConnectBank. All rights reserved.
            </div>
        </div>
    );
};

export default Accounts;
