const fs = require('fs');
const path = require('path');

const pages = [
    { name: 'Accounting', title: 'Accounting', desc: 'Manage journal entries, reconciliations, and general ledger.' },
    { name: 'GstTax', title: 'GST & Tax', desc: 'File returns, view tax summaries, and manage GST compliance.' },
    { name: 'Lending', title: 'Lending', desc: 'Manage your business loans, credit lines, and working capital.' },
    { name: 'TradeSupplyChain', title: 'Trade & Supply Chain', desc: 'Manage letters of credit, guarantees, and supply chain finance.' },
    { name: 'Payroll', title: 'Payroll & HR', desc: 'Manage employee salaries, benefits, and HR compliance.' },
    { name: 'Insurance', title: 'Insurance', desc: 'Manage business insurance policies and claims.' },
    { name: 'Marketplace', title: 'Marketplace', desc: 'Discover third-party apps and services to integrate with ConnectBank.' },
    { name: 'Reports', title: 'Reports & Analytics', desc: 'Generate customized financial and operational reports.' },
    { name: 'Compliance', title: 'Compliance', desc: 'Track regulatory filings, KYC status, and audit reports.' },
    { name: 'Settings', title: 'Settings', desc: 'Manage your business profile, user access, and preferences.' }
];

const template = (name, title, desc) => `import React from 'react';
import { MOCK_DATA } from '../data/mockData';
import { Download, Plus, Search, Filter } from 'lucide-react';

const ${name} = () => {
    return (
        <div className="max-w-[1400px] mx-auto space-y-6 pb-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-[22px] font-bold text-gray-900 leading-tight">${title}</h2>
                    <p className="text-[13px] text-gray-500 mt-1">${desc}</p>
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

export default ${name};
`;

pages.forEach(p => {
    fs.writeFileSync(path.join(__dirname, 'src', 'pages', p.name + '.jsx'), template(p.name, p.title, p.desc));
});
