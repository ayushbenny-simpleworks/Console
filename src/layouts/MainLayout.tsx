import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import CommandPalette from '@/components/CommandPalette';
import AIPanel from '@/components/AIPanel';
import Toaster from '@/components/Toaster';
import { useState } from 'react';

export default function MainLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen w-full bg-transparent text-foreground overflow-hidden">
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

                <main className="flex-1 overflow-auto p-6 lg:p-10">
                    <Outlet />
                </main>
            </div>

            <CommandPalette />
            <AIPanel />
            <Toaster />
        </div>
    );
}
