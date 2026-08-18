import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wallet, ArrowRightLeft, CalendarDays, FileText, Landmark, Users, Settings, Briefcase, FileSpreadsheet, Shield, ShoppingBag, BarChart3, FileCheck, Sparkles } from 'lucide-react';

const Sidebar = ({ onOpenChatbot }) => {
    const location = useLocation();
    
    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
        { name: 'Accounts & Banking', icon: <Landmark size={18} />, path: '/accounts' },
        { name: 'Payments', icon: <ArrowRightLeft size={18} />, path: '/payments' },
        { name: 'Collections', icon: <Wallet size={18} />, path: '/collections' },
        { name: 'Accounting', icon: <FileText size={18} />, path: '/accounting' },
        { name: 'GST & Tax', icon: <FileSpreadsheet size={18} />, path: '/gst-tax' },
        { name: 'Invoicing', icon: <FileText size={18} />, path: '/invoicing' },
        { name: 'Lending', icon: <Briefcase size={18} />, path: '/lending' },
        { name: 'Trade & Supply Chain', icon: <Users size={18} />, path: '/trade-supply-chain' },
        { name: 'Payroll & HR', icon: <Users size={18} />, path: '/payroll' },
        { name: 'Insurance', icon: <Shield size={18} />, path: '/insurance' },
        { name: 'Marketplace', icon: <ShoppingBag size={18} />, path: '/marketplace' },
        { name: 'Reports & Analytics', icon: <BarChart3 size={18} />, path: '/reports' },
        { name: 'Compliance', icon: <FileCheck size={18} />, path: '/compliance' },
        { name: 'Settings', icon: <Settings size={18} />, path: '/settings' },
    ];

    return (
        <div className="w-64 bg-[#0a192f] text-white flex flex-col shadow-xl hidden md:flex min-h-screen">
            <div className="p-6 pb-4">
                <h1 className="text-xl font-bold flex items-center gap-2 tracking-tight">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path></svg>
                    <span>ConnectBank</span>
                </h1>
                <p className="text-blue-200 text-[10px] font-medium tracking-wide ml-8 mt-[-2px]">for Business</p>
            </div>
            
            <div className="flex-1 overflow-y-auto py-2 custom-scrollbar">
                <nav className="space-y-0.5 px-3">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path || (location.pathname.startsWith(item.path) && item.path !== '/');
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all relative ${
                                    isActive 
                                    ? 'bg-blue-600 text-white' 
                                    : 'text-gray-300 hover:bg-[#112240] hover:text-white'
                                }`}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-md"></div>
                                )}
                                <div className={`${isActive ? 'text-white' : 'text-gray-400'}`}>
                                    {item.icon}
                                </div>
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>
            
            <div className="p-5 mt-auto border-t border-white/5">
                <div className="bg-gradient-to-r from-[#1e3a8a] to-[#312e81] p-4 rounded-xl relative overflow-hidden border border-blue-800/50">
                    <div className="absolute -right-2 -top-2 opacity-10">
                        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                    </div>
                    <div className="flex items-center gap-2 mb-1 relative z-10">
                        <h4 className="font-bold text-[13px] text-white">AI Business Assistant</h4>
                        <span className="bg-blue-400/20 text-blue-200 text-[9px] font-bold px-1.5 py-0.5 rounded leading-none border border-blue-400/30">Beta</span>
                    </div>
                    <p className="text-[11px] text-blue-200/80 mb-3 relative z-10 leading-snug">Ask me anything about your business</p>
                    <button onClick={onOpenChatbot} className="w-full mt-3 bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-semibold py-2 px-4 rounded-lg shadow-md transition-colors flex items-center justify-center gap-2">
                        <Sparkles size={14} /> Ask Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
