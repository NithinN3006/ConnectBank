import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Settings2, Wallet, Users, AlertCircle, AlertTriangle, Info, Landmark, Download, Upload, Plus, Send, FileText, CheckCircle2, TrendingUp } from 'lucide-react';
import { MOCK_DATA } from '../data/mockData';

const Dashboard = () => {
    const { user, dashboardSummary, cashFlow, accounts, receivables, payables, health, notifications, aiInsight } = MOCK_DATA;
    
    // Manage local UI states for dropdowns/selects if any, but interactions are minimal here
    
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount).replace('₹', '₹');
    };

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

    return (
        <div className="max-w-[1400px] mx-auto space-y-6 pb-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-[22px] font-bold text-gray-900 leading-tight">Good morning, {user.name} 👋</h2>
                    <p className="text-[13px] text-gray-500 mt-1">Here's what's happening with your business today.</p>
                </div>
                <button className="flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 hover:bg-gray-50 transition-colors shadow-sm">
                    <Settings2 size={14} />
                    Customize Dashboard
                </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 mt-6">
                {/* Main Left Area */}
                <div className="xl:col-span-9 space-y-5">
                    
                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                            <div className="flex justify-between items-start mb-2">
                                <p className="text-[13px] text-gray-500 font-medium">Total Balance <Info size={14} className="inline text-gray-400 ml-1"/></p>
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                                    <Landmark size={16} />
                                </div>
                            </div>
                            <h3 className="text-[22px] font-bold text-gray-900 mb-2">{formatCurrency(dashboardSummary.totalBalance)}</h3>
                            <p className="text-[11px] text-gray-500 font-medium">Across {dashboardSummary.numberOfAccounts} accounts</p>
                        </div>

                        <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                            <div className="flex justify-between items-start mb-2">
                                <p className="text-[13px] text-gray-500 font-medium">Today's Collections <Info size={14} className="inline text-gray-400 ml-1"/></p>
                                <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600 border border-green-100">
                                    <Download size={16} />
                                </div>
                            </div>
                            <h3 className="text-[22px] font-bold text-gray-900 mb-2">₹18,75,000</h3>
                            <p className="text-[11px] text-green-600 font-medium flex items-center gap-1">
                                ↑ {dashboardSummary.collectionComparison}
                            </p>
                        </div>

                        <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                            <div className="flex justify-between items-start mb-2">
                                <p className="text-[13px] text-gray-500 font-medium">Today's Payments <Info size={14} className="inline text-gray-400 ml-1"/></p>
                                <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-600 border border-red-100">
                                    <Upload size={16} />
                                </div>
                            </div>
                            <h3 className="text-[22px] font-bold text-gray-900 mb-2">₹7,85,000</h3>
                            <p className="text-[11px] text-red-600 font-medium flex items-center gap-1">
                                ↓ {dashboardSummary.paymentComparison}
                            </p>
                        </div>

                        <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                            <p className="text-[13px] text-gray-500 font-medium mb-3">Working Capital Limit <Info size={14} className="inline text-gray-400 ml-1"/></p>
                            <h3 className="text-[22px] font-bold text-gray-900 mb-3">₹50,00,000</h3>
                            <p className="text-[11px] text-gray-500 font-medium mt-1">Utilized ₹18,40,000 (36.8%)</p>
                        </div>
                    </div>


                    {/* ROW 1: Cash Flow & Account Summary */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                        {/* Cash Flow */}
                        <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                            <div className="flex justify-between items-center mb-5">
                                <div>
                                    <h3 className="font-bold text-[15px] text-gray-900 flex items-center gap-1.5">Cash Flow Overview <Info size={14} className="text-gray-400"/></h3>
                                    <p className="text-[12px] text-gray-500 mt-0.5">This Month ({cashFlow.period})</p>
                                </div>
                                <select className="border border-gray-200 rounded-md px-2 py-1 text-[12px] text-gray-600 focus:outline-none cursor-pointer">
                                    <option>This Month</option>
                                    <option>Last Month</option>
                                </select>
                            </div>
                            <div className="flex gap-6 mb-6">
                                <div>
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <div className="w-2 h-2 rounded-full bg-[#22c55e]"></div>
                                        <span className="text-[11px] font-medium text-gray-500">Inflow</span>
                                    </div>
                                    <p className="text-[15px] font-bold text-[#22c55e]">₹1,42,60,000</p>
                                </div>
                                <div>
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <div className="w-2 h-2 rounded-full bg-[#ef4444]"></div>
                                        <span className="text-[11px] font-medium text-gray-500">Outflow</span>
                                    </div>
                                    <p className="text-[15px] font-bold text-[#ef4444]">₹95,40,000</p>
                                </div>
                            </div>
                            <div className="h-52 w-full mt-2">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={cashFlow.data} barGap={4}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#888'}} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#888'}} tickFormatter={(value) => `${value/100000}L`} dx={-10} />
                                        <RechartsTooltip formatter={(value) => formatCurrency(value)} cursor={{fill: '#f9fafb'}} />
                                        <Bar dataKey="inflow" fill="#22c55e" radius={[2, 2, 0, 0]} barSize={8} />
                                        <Bar dataKey="outflow" fill="#ef4444" radius={[2, 2, 0, 0]} barSize={8} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Account Summary */}
                        <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50 flex flex-col">
                            <div className="flex justify-between items-center mb-5">
                                <h3 className="font-bold text-[15px] text-gray-900 flex items-center gap-1.5">Account Summary <Info size={14} className="text-gray-400"/></h3>
                                <Link to="/accounts" className="text-[12px] text-blue-600 font-semibold hover:underline">View All Accounts</Link>
                            </div>
                            <div className="space-y-4 flex-1 overflow-y-auto pr-1">
                                {accounts.map((acc) => (
                                    <div key={acc.id} className="flex justify-between items-center group cursor-pointer">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 text-[#0f172a] group-hover:bg-blue-50 transition-colors">
                                                <Landmark size={14} />
                                            </div>
                                            <div>
                                                <p className="text-[13px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{acc.accountName}</p>
                                                <p className="text-[11px] text-gray-500 mt-0.5">{acc.maskedAccountNumber}</p>
                                            </div>
                                        </div>
                                        <p className={`text-[13px] font-bold ${acc.balance < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                                            {formatCurrency(acc.balance)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ROW 2: Top Receivables, Payables, Business Health */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50 relative">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-[14px] text-gray-900">Top Receivables</h3>
                                <Link to="/invoicing" className="text-[11px] text-blue-600 font-semibold hover:underline">View All</Link>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-28 w-28 relative flex-shrink-0">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie data={receivables} innerRadius={35} outerRadius={50} paddingAngle={2} dataKey="value" stroke="none">
                                                {receivables.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <RechartsTooltip formatter={(value) => formatCurrency(value)} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-1">
                                        <span className="text-[9px] text-gray-500 font-medium leading-none">Total</span>
                                        <span className="text-[11px] font-bold text-gray-900 mt-1">₹38,75,000</span>
                                    </div>
                                </div>
                                <div className="space-y-1.5 flex-1">
                                    {receivables.slice(0, 4).map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center">
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: COLORS[idx % COLORS.length]}}></div>
                                                <span className="text-[10px] text-gray-600 truncate max-w-[70px]">{item.name}</span>
                                            </div>
                                            <span className="text-[10px] font-medium text-gray-900">₹{(item.value/100000).toFixed(2)}L</span>
                                        </div>
                                    ))}
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-1.5">
                                            <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                                            <span className="text-[10px] text-gray-600">Others</span>
                                        </div>
                                        <span className="text-[10px] font-medium text-gray-900">₹4.00L</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50 relative">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-[14px] text-gray-900">Top Payables</h3>
                                <Link to="/payments" className="text-[11px] text-blue-600 font-semibold hover:underline">View All</Link>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-28 w-28 relative flex-shrink-0">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie data={payables} innerRadius={35} outerRadius={50} paddingAngle={2} dataKey="value" stroke="none">
                                                {payables.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <RechartsTooltip formatter={(value) => formatCurrency(value)} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-1">
                                        <span className="text-[9px] text-gray-500 font-medium leading-none">Total</span>
                                        <span className="text-[11px] font-bold text-gray-900 mt-1">₹25,85,000</span>
                                    </div>
                                </div>
                                <div className="space-y-1.5 flex-1">
                                    {payables.slice(0, 4).map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center">
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: COLORS[idx % COLORS.length]}}></div>
                                                <span className="text-[10px] text-gray-600 truncate max-w-[70px]">{item.name}</span>
                                            </div>
                                            <span className="text-[10px] font-medium text-gray-900">₹{(item.value/100000).toFixed(2)}L</span>
                                        </div>
                                    ))}
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-1.5">
                                            <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                                            <span className="text-[10px] text-gray-600">Others</span>
                                        </div>
                                        <span className="text-[10px] font-medium text-gray-900">₹2.80L</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50 flex flex-col items-center justify-center text-center">
                            <h3 className="font-bold text-[14px] text-gray-900 w-full text-left mb-2 flex items-center gap-1.5">Business Health Score <Info size={14} className="text-gray-400"/></h3>
                            
                            <div className="relative w-28 h-28 flex items-center justify-center mt-2 mb-1">
                                <svg viewBox="0 0 36 36" className="w-full h-full text-[#22c55e]">
                                    <path
                                        className="text-gray-100"
                                        strokeWidth="3.5"
                                        stroke="currentColor"
                                        fill="none"
                                        strokeLinecap="round"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                    <path
                                        className="text-[#22c55e]"
                                        strokeDasharray={`${health.score}, 100`}
                                        strokeWidth="3.5"
                                        strokeLinecap="round"
                                        stroke="currentColor"
                                        fill="none"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                                    <span className="text-[28px] font-extrabold text-gray-900 leading-none">{health.score}<span className="text-[12px] text-gray-400 font-medium ml-0.5">/100</span></span>
                                </div>
                            </div>
                            
                            <p className="text-[14px] font-bold text-[#22c55e]">{health.status}</p>
                            <p className="text-[10px] text-gray-500 mt-1 max-w-[180px] leading-snug">{health.message}</p>
                            <Link to="/reports" className="text-[11px] text-blue-600 font-semibold hover:underline mt-2">View Full Report →</Link>
                        </div>
                    </div>

                    {/* ROW 3: AI Insights & Shortcuts */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {/* AI Business Insights */}
                        <div className="md:col-span-2 bg-[#f5f8ff] p-5 rounded-[14px] border border-[#e0eaff] flex flex-col justify-between">
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <h3 className="font-bold text-[14px] text-gray-900">AI Business Insights</h3>
                                    <span className="bg-blue-100 text-blue-700 text-[9px] font-bold px-1.5 py-0.5 rounded leading-none">Beta</span>
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    {aiInsight.map((insight) => (
                                        <div key={insight.id} className="flex flex-col justify-between bg-white/80 p-3 rounded-xl border border-blue-50/50 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                                            <div className="flex items-start gap-2 mb-2">
                                                <div className={`mt-0.5 p-1 rounded-md shrink-0 bg-${insight.color}-50 text-${insight.color}-600 border border-${insight.color}-100`}>
                                                    {insight.color === 'blue' ? <Info size={12} strokeWidth={2.5}/> :
                                                     insight.color === 'green' ? <FileText size={12} strokeWidth={2.5}/> :
                                                     <AlertCircle size={12} strokeWidth={2.5}/>}
                                                </div>
                                                <p className="text-[10px] text-gray-700 leading-snug font-medium">
                                                    {insight.text}
                                                </p>
                                            </div>
                                            <button className="text-blue-600 text-[10px] font-semibold hover:underline self-start">View Details →</button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        
                        {/* Shortcuts & Integrations */}
                        <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-[14px] text-gray-900">Shortcuts & Integrations</h3>
                                <Link to="/settings" className="text-[11px] text-blue-600 font-semibold hover:underline">Manage</Link>
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                {[
                                    { name: 'Tally', icon: 'T', color: 'text-blue-600' },
                                    { name: 'Zoho Books', icon: 'Z', color: 'text-red-500' },
                                    { name: 'Busy', icon: 'B', color: 'text-blue-800' },
                                    { name: 'Marg ERP', icon: 'M', color: 'text-orange-500' },
                                    { name: 'GST Portal', icon: 'G', color: 'text-green-600' },
                                    { name: 'Bank Statement', icon: '📄', color: 'text-gray-500' }
                                ].map((integration, idx) => (
                                    <div key={idx} className="flex flex-col items-center justify-center p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group">
                                        <div className={`w-10 h-10 rounded-[10px] shadow-sm border border-gray-100/80 flex items-center justify-center text-lg font-bold bg-white mb-1.5 group-hover:shadow transition-all ${integration.color}`}>
                                            {integration.icon}
                                        </div>
                                        <span className="text-[10px] font-medium text-gray-600 text-center">{integration.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar Column */}
                <div className="xl:col-span-3 space-y-5">
                    {/* Quick Actions */}
                    <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                        <h3 className="font-bold text-[15px] text-gray-900 mb-4">Quick Actions</h3>
                        <div className="grid grid-cols-4 gap-2 mb-4 mt-2">
                            {[
                                { name: 'New Payment', icon: <Send size={18} className="text-blue-600" />, path: '/payments' },
                                { name: 'Collect Payment', icon: <Download size={18} className="text-green-600" />, path: '/collections' },
                                { name: 'Create Invoice', icon: <FileText size={18} className="text-purple-600" />, path: '/invoicing' },
                                { name: 'Bulk Payments', icon: <Users size={18} className="text-orange-600" />, path: '/payments' },
                                { name: 'Pay Vendor', icon: <Users size={18} className="text-blue-600" />, path: '/payments' },
                                { name: 'Add Expense', icon: <FileText size={18} className="text-blue-600" />, path: '/accounting' },
                                { name: 'Payroll', icon: <Landmark size={18} className="text-blue-600" />, path: '/payroll' },
                                { name: 'Reconcile', icon: <CheckCircle2 size={18} className="text-blue-600" />, path: '/accounting' },
                            ].map((action, i) => (
                                <Link key={i} to={action.path} className="flex flex-col items-center justify-start group">
                                    <div className="w-10 h-10 rounded-[10px] flex items-center justify-center border border-blue-50/50 bg-white shadow-[0_2px_8px_-4px_rgba(0,0,0,0.05)] mb-1.5 transition-all group-hover:bg-blue-50 group-hover:border-blue-100">
                                        {action.icon}
                                    </div>
                                    <span className="text-[10px] text-center text-gray-700 font-medium leading-tight">{action.name}</span>
                                </Link>
                            ))}
                        </div>
                        <div className="text-center pt-3 border-t border-gray-50">
                            <Link to="/settings" className="text-[12px] text-blue-600 font-semibold hover:underline">View All Actions →</Link>
                        </div>
                    </div>

                    {/* Alerts & Notifications */}
                    <div className="bg-white p-5 rounded-[14px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-gray-100/50">
                        <div className="flex justify-between items-center mb-5">
                            <h3 className="font-bold text-[15px] text-gray-900">Alerts & Notifications</h3>
                            <Link to="/notifications" className="text-[12px] text-blue-600 font-semibold hover:underline">View All</Link>
                        </div>
                        <div className="space-y-4">
                            {notifications.map((notif) => (
                                <div key={notif.id} className="flex gap-3 items-start border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                                    <div className="mt-0.5 flex-shrink-0">
                                        {notif.severity === 'HIGH' ? <AlertTriangle size={16} className="text-red-500" /> :
                                         notif.severity === 'WARNING' ? <Info size={16} className="text-yellow-500" /> :
                                         notif.severity === 'SUCCESS' ? <CheckCircle2 size={16} className="text-green-500" /> :
                                         <Info size={16} className="text-blue-500" />}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[12px] text-gray-800 leading-snug font-medium">{notif.message}</p>
                                        {notif.subtext && <p className="text-[10px] text-gray-500 mt-0.5">{notif.subtext}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Funding Promo Card */}
                    <div className="bg-gradient-to-br from-[#0d213f] to-[#1e3a8a] p-6 rounded-[14px] text-white shadow-lg relative overflow-hidden">
                        <div className="absolute -bottom-4 -right-4 p-4 opacity-10 pointer-events-none transform -rotate-12">
                            <TrendingUp size={140} />
                        </div>
                        <div className="relative z-10">
                            <h3 className="font-bold text-[15px] mb-2">Need Business Funding?</h3>
                            <p className="text-[11px] text-blue-200 mb-0.5 font-medium">You are pre-approved for</p>
                            <p className="text-[28px] font-extrabold mb-1 tracking-tight">₹35,00,000</p>
                            <p className="text-[10px] text-blue-200 mb-5">Get funds in 24 hours</p>
                            <button className="bg-blue-600 hover:bg-blue-500 text-white text-[12px] font-semibold py-2 px-5 rounded-md shadow-md transition-colors w-max">
                                Explore Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="text-center text-[11px] text-gray-400 pt-2 pb-2">
                © 2024 ConnectBank. All rights reserved.
            </div>
        </div>
    );
};

export default Dashboard;
