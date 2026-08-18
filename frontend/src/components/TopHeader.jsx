import React, { useState, useRef, useEffect } from 'react';
import { Bell, HelpCircle, Search, Menu, Check } from 'lucide-react';
import { MOCK_DATA } from '../data/mockData';

const TopHeader = () => {
    const { user, notifications: initialNotifications } = MOCK_DATA;
    const [notifications, setNotifications] = useState(initialNotifications);
    const [showNotifications, setShowNotifications] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleMarkAsRead = (id, event) => {
        event.stopPropagation();
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <header className="bg-white border-b border-gray-100 h-16 flex items-center justify-between px-6 z-10 relative shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-4 flex-1">
                <button className="md:hidden text-gray-500 hover:text-gray-700">
                    <Menu size={20} />
                </button>
                <div className="relative w-[400px] hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input type="text" placeholder="Search for transactions, invoices, vendors..." 
                        className="w-full pl-9 pr-12 py-2 bg-gray-50 border-none rounded-md text-[13px] text-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder-gray-400" />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <kbd className="hidden sm:inline-block border border-gray-200 bg-white rounded px-1.5 text-[10px] font-sans font-medium text-gray-400">⌘</kbd>
                        <kbd className="hidden sm:inline-block border border-gray-200 bg-white rounded px-1.5 text-[10px] font-sans font-medium text-gray-400">K</kbd>
                    </div>
                </div>
            </div>
            
            <div className="flex items-center gap-5">
                <button className="text-gray-500 hover:text-gray-700 relative p-1 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>
                </button>
                
                <div className="relative" ref={dropdownRef}>
                    <button 
                        className={`text-gray-500 hover:text-gray-700 relative p-1 transition-colors ${showNotifications ? 'text-blue-600' : ''}`}
                        onClick={() => setShowNotifications(!showNotifications)}
                    >
                        <Bell size={18} />
                        {unreadCount > 0 && (
                            <span className="absolute top-0 right-0 bg-red-500 text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold border-2 border-white">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-100 rounded-xl shadow-xl z-50 max-h-96 overflow-y-auto">
                            <div className="p-3 border-b border-gray-50 flex justify-between items-center">
                                <span className="font-semibold text-[13px] text-gray-800">Notifications</span>
                                {unreadCount > 0 && (
                                    <button 
                                        className="text-[11px] text-blue-600 hover:underline"
                                        onClick={() => setNotifications(prev => prev.map(n => ({...n, read: true})))}
                                    >
                                        Mark all as read
                                    </button>
                                )}
                            </div>
                            {notifications.length === 0 ? (
                                <div className="p-4 text-center text-gray-500 text-[12px]">
                                    No notifications found.
                                </div>
                            ) : (
                                <ul className="divide-y divide-gray-50">
                                    {notifications.map(notification => (
                                        <li key={notification.id} className={`p-3 text-[12px] flex gap-3 hover:bg-gray-50 transition-colors ${!notification.read ? 'bg-blue-50/20' : ''}`}>
                                            <div className="flex-1">
                                                <p className={`text-gray-800 leading-snug ${!notification.read ? 'font-medium' : ''}`}>
                                                    {notification.message}
                                                </p>
                                                {notification.subtext && <p className="text-[10px] text-gray-500 mt-0.5">{notification.subtext}</p>}
                                                <p className="text-[10px] text-gray-400 mt-1.5">
                                                    {new Date(notification.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                                </p>
                                            </div>
                                            {!notification.read && (
                                                <button 
                                                    onClick={(e) => handleMarkAsRead(notification.id, e)}
                                                    className="text-blue-500 hover:text-blue-700 p-1 rounded hover:bg-blue-100 self-start transition-colors"
                                                    title="Mark as read"
                                                >
                                                    <Check size={14} />
                                                </button>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                </div>

                <button className="text-gray-500 hover:text-gray-700 relative p-1 transition-colors">
                    <HelpCircle size={18} />
                </button>
                
                <div className="flex items-center gap-3 border-l border-gray-200 pl-5 cursor-pointer group">
                    <div className="text-right hidden sm:block">
                        <p className="text-[13px] font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-none">{user.company}</p>
                        <p className="text-[10px] text-gray-500 mt-1">{user.type} - GSTIN {user.gstin}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-[13px] shadow-sm group-hover:bg-blue-700 transition-colors">
                        ST
                    </div>
                </div>
            </div>
        </header>
    );
};

export default TopHeader;
