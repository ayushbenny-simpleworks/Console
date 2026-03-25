import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Server, Settings, Users, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
            if (e.key === 'Escape') setOpen(false);
        };

        document.addEventListener('keydown', down);
        return () => document.removeEventListener('keydown', down);
    }, []);

    const close = () => {
        setOpen(false);
        setSearch('');
    };

    const executeCommand = (path: string) => {
        navigate(path);
        close();
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] sm:pt-[25vh]">
            <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={close} />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="relative z-50 w-full max-w-2xl bg-card border border-border shadow-2xl rounded-xl overflow-hidden"
            >
                <div className="flex items-center px-4 py-3 border-b border-border">
                    <Search className="w-5 h-5 text-muted-foreground mr-3" />
                    <input
                        autoFocus
                        type="text"
                        className="flex-1 bg-transparent border-0 outline-none placeholder:text-muted-foreground text-foreground"
                        placeholder="Type a command or search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <div className="ml-2 flex items-center gap-1 text-xs text-muted-foreground font-mono bg-accent px-2 py-1 rounded">
                        ESC
                    </div>
                </div>

                <div className="max-h-96 overflow-y-auto p-2">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 py-2">
                        Suggestions
                    </div>

                    <div className="space-y-1">
                        <button onClick={() => executeCommand('/servers')} className="w-full flex items-center px-3 py-3 rounded-md hover:bg-accent hover:text-foreground text-muted-foreground transition-colors group">
                            <Server className="w-4 h-4 mr-3" />
                            <span className="flex-1 text-left font-medium">Manage Servers</span>
                            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                        <button onClick={() => executeCommand('/alerts')} className="w-full flex items-center px-3 py-3 rounded-md hover:bg-accent hover:text-foreground text-muted-foreground transition-colors group">
                            <FileText className="w-4 h-4 mr-3" />
                            <span className="flex-1 text-left font-medium">View Active Alerts</span>
                            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                        <button onClick={() => executeCommand('/customers')} className="w-full flex items-center px-3 py-3 rounded-md hover:bg-accent hover:text-foreground text-muted-foreground transition-colors group">
                            <Users className="w-4 h-4 mr-3" />
                            <span className="flex-1 text-left font-medium">Search Customers</span>
                            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                        <button onClick={() => executeCommand('/credentials')} className="w-full flex items-center px-3 py-3 rounded-md hover:bg-accent hover:text-foreground text-muted-foreground transition-colors group">
                            <Settings className="w-4 h-4 mr-3" />
                            <span className="flex-1 text-left font-medium">System Settings</span>
                            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
