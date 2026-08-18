import React from 'react';
import { MOCK_DATA } from '../data/mockData';
import { Download, Plus, Search, Filter } from 'lucide-react';

const TradeSupplyChain = () => {
    return (
        <div className="max-w-[1400px] mx-auto space-y-6 pb-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-[22px] font-bold text-gray-900 leading-tight">Trade & Supply Chain</h2>
                    <p className="text-[13px] text-gray-500 mt-1">Manage letters of credit, guarantees, and supply chain finance.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                        <Download size={14} />
                        Export
                    </button>
                    <button className="flex items-center gap-1.5 bg-blue-600 border border-blue-600 px-3 py-1.5 rounded-lg text-xs font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm">
                        <Plus size={14} />
                        New Action
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[1, 2, 3].map(i => (
                    <div key={i} className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                        <p className="text-[13px] text-gray-500 font-medium mb-2">Metric {i}</p>
                        <p className="text-[22px] font-bold text-gray-900">1,234</p>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50 overflow-hidden min-h-[400px]">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white">
                    <div className="flex items-center gap-3">
                        <h3 className="font-bold text-[15px] text-gray-900">Recent Activity</h3>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                            <input 
                                type="text" 
                                placeholder="Search..." 
                                className="pl-8 pr-4 py-1.5 text-[12px] border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 w-48 bg-gray-50" 
                            />
                        </div>
                        <button className="flex items-center gap-1.5 border border-gray-200 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
                            <Filter size={14} />
                            Filter
                        </button>
                    </div>
                </div>
                <div className="p-8 text-center text-gray-500 text-[13px]">
                    <p>No recent activity found.</p>
                </div>
            </div>
            
            <div className="text-center text-[11px] text-gray-400 pt-2 pb-2">
                © 2024 ConnectBank. All rights reserved.
            </div>
        </div>
    );
};

export default TradeSupplyChain;
