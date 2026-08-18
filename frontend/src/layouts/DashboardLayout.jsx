import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import TopHeader from '../components/TopHeader';
import ChatbotModal from '../components/ChatbotModal';

const DashboardLayout = ({ children }) => {
    const [isChatbotOpen, setIsChatbotOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-50 font-sans relative">
            <Sidebar onOpenChatbot={() => setIsChatbotOpen(true)} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <TopHeader />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
                    {children}
                </main>
            </div>
            <ChatbotModal isOpen={isChatbotOpen} onClose={() => setIsChatbotOpen(false)} />
        </div>
    );
};

export default DashboardLayout;
