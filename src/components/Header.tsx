import { Search, Bell, Command, Menu } from 'lucide-react';
import { HeaderProfileMenu } from '@/components/HeaderProfileMenu';

interface HeaderProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}

export default function Header({ sidebarOpen, setSidebarOpen }: HeaderProps) {
    return (
        <header className="h-16 flex items-center justify-between px-6 border-b border-border/60 bg-background/30 backdrop-blur-2xl z-10 sticky top-0">
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="lg:hidden p-2 -ml-2 text-muted-foreground hover:text-foreground rounded-md hover:bg-accent"
                >
                    <Menu className="w-5 h-5" />
                </button>

                <button className="hidden md:flex items-center gap-2 text-sm text-muted-foreground bg-accent/50 hover:bg-accent hover:text-foreground border border-border px-3 py-1.5 rounded-md transition-colors group w-64">
                    <Search className="w-4 h-4 group-hover:text-foreground" />
                    <span>Search everything...</span>
                    <div className="ml-auto flex items-center gap-1">
                        <kbd className="inline-flex items-center gap-1 rounded bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground border border-border">
                            <Command className="w-3 h-3" /> K
                        </kbd>
                    </div>
                </button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative group">
                    <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-full transition-all group-active:scale-95 relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background shadow-[0_0_10px_rgba(239,68,68,0.5)]"></span>
                    </button>
                </div>

                <div className="h-6 w-px bg-border hidden sm:block"></div>
                <HeaderProfileMenu />
            </div>
        </header>
    );
}
