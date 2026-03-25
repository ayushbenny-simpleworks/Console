import { Server, LayoutDashboard, ChevronLeft, ChevronRight, Globe, FileCode } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Monitoring URLs', href: '/monitoring', icon: Globe },
    { name: 'PHP URLs', href: '/php-urls', icon: FileCode },
    { name: 'Servers', href: '/servers', icon: Server, role: 'admin' },
];

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
    const location = useLocation();
    const [role] = useState<'admin' | 'viewer'>('admin');

    return (
        <motion.aside
            initial={{ width: isOpen ? 240 : 80 }}
            animate={{ width: isOpen ? 240 : 80 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex flex-col border-r border-border/60 bg-card/30 backdrop-blur-2xl relative z-40 h-full"
        >
            <div className="h-16 flex items-center justify-between px-4 border-b border-border/60">
                <div className={cn("flex items-center w-full", isOpen ? "justify-start" : "justify-center")}>
                    <img
                        src="/simplecrm_logo.jpg"
                        alt="SimpleCRM Logo"
                        className="w-12 h-12 object-contain rounded-md"
                    />
                </div>
            </div>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="absolute -right-3 top-20 bg-card border border-border rounded-full p-1 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors z-50 focus:outline-none"
            >
                {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>

            <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
                {navigation.map((item) => {
                    if (item.role && item.role !== role && role !== 'admin') return null;

                    const isActive = location.pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            to={item.href}
                            className={cn(
                                'group flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 relative',
                                isActive
                                    ? 'bg-accent text-foreground'
                                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                            )}
                            title={!isOpen ? item.name : undefined}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="active-sidebar"
                                    className="absolute left-0 top-0 bottom-0 w-1 bg-foreground rounded-r-full"
                                />
                            )}
                            <item.icon
                                className={cn(
                                    'flex-shrink-0',
                                    isOpen ? 'mr-3 w-5 h-5' : 'mx-auto w-5 h-5',
                                    isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'
                                )}
                            />
                            {isOpen && <span className="truncate">{item.name}</span>}
                        </Link>
                    );
                })}
            </nav>
        </motion.aside>
    );
}
