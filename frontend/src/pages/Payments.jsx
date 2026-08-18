import React, { useState } from 'react';
import { MOCK_DATA } from '../data/mockData';
import { ArrowRightLeft, Plus, Search, Trash2, Eye, Filter, Download } from 'lucide-react';

const Payments = () => {
    const { payments } = MOCK_DATA;
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedPaymentId, setExpandedPaymentId] = useState(null);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount).replace('₹', '₹');
    };

    const today = new Date('2024-05-20'); // Using a fixed date corresponding to mock data
    const totalPayments = payments.reduce((sum, p) => sum + p.amount, 0);
    const completedPayments = payments.filter(p => p.status === 'COMPLETED').length;
    const pendingPayments = payments.filter(p => p.status === 'PENDING').length;

    return (
        <div className="max-w-[1400px] mx-auto space-y-6 pb-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-[22px] font-bold text-gray-900 leading-tight">Payments</h2>
                    <p className="text-[13px] text-gray-500 mt-1">Manage and track your outgoing payments and vendor bills.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                        <Download size={14} />
                        Export
                    </button>
                    <button className="flex items-center gap-1.5 bg-blue-600 border border-blue-600 px-3 py-1.5 rounded-lg text-xs font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm">
                        <Plus size={14} />
                        New Payment
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                    <p className="text-[13px] text-gray-500 font-medium mb-2">Total Payments (May)</p>
                    <p className="text-[22px] font-bold text-gray-900">{formatCurrency(totalPayments)}</p>
                </div>
                <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                    <p className="text-[13px] text-gray-500 font-medium mb-2">Upcoming Payments</p>
                    <p className="text-[22px] font-bold text-orange-500">₹1,25,000</p>
                </div>
                <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                    <p className="text-[13px] text-gray-500 font-medium mb-2">Completed</p>
                    <p className="text-[22px] font-bold text-green-600">{completedPayments}</p>
                </div>
                <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                    <p className="text-[13px] text-gray-500 font-medium mb-2">Pending</p>
                    <p className="text-[22px] font-bold text-gray-900">{pendingPayments}</p>
                </div>
            </div>

            {/* Payments Table */}
            <div className="bg-white rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white">
                    <div className="flex items-center gap-3">
                        <h3 className="font-bold text-[15px] text-gray-900">Payment History</h3>
                        <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{payments.length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                            <input 
                                type="text" 
                                placeholder="Search payments..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-8 pr-4 py-1.5 text-[12px] border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 w-48 bg-gray-50" 
                            />
                        </div>
                        <button className="flex items-center gap-1.5 border border-gray-200 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
                            <Filter size={14} />
                            Filter
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100 text-[11px] text-gray-500 uppercase tracking-wider font-semibold">
                                <th className="p-4 pl-5">Vendor</th>
                                <th className="p-4">Account</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 pr-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {payments.map((payment) => (
                                <tr key={payment.id} className="hover:bg-gray-50/80 transition-colors group">
                                    <td className="p-4 pl-5">
                                        <div className="font-bold text-[13px] text-gray-900 group-hover:text-blue-600 transition-colors cursor-pointer">{payment.vendor.name}</div>
                                        <div className="text-[11px] text-gray-500 mt-0.5">{payment.description}</div>
                                    </td>
                                    <td className="p-4 text-[12px] font-medium text-gray-600">{payment.account.accountName}</td>
                                    <td className="p-4 font-bold text-[13px] text-gray-900">{formatCurrency(payment.amount)}</td>
                                    <td className="p-4 text-[12px] font-medium text-gray-600">{new Date(payment.paymentDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-[4px] text-[10px] font-bold ${
                                            payment.status === 'COMPLETED' ? 'bg-[#22c55e]/10 text-[#22c55e]' : 
                                            payment.status === 'PENDING' ? 'bg-[#f97316]/10 text-[#f97316]' : 
                                            'bg-gray-100 text-gray-700'
                                        }`}>
                                            {payment.status}
                                        </span>
                                    </td>
                                    <td className="p-4 pr-5">
                                        <div className="flex gap-1.5 justify-end">
                                            <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="View Details">
                                                <Eye size={15} />
                                            </button>
                                            <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Delete">
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="text-center text-[11px] text-gray-400 pt-2 pb-2">
                © 2024 ConnectBank. All rights reserved.
            </div>
        </div>
    );
};

export default Payments;
