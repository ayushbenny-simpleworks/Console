import { LogOut, Settings, User } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

export function HeaderProfileMenu() {
    return (
        <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
                <button className="flex items-center gap-2 p-1 rounded-full hover:bg-accent transition-colors focus:outline-none focus:ring-2 focus:ring-ring">
                    <img
                        src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                        alt="User Avatar"
                        className="w-8 h-8 rounded-full border border-border"
                    />
                </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
                <DropdownMenu.Content
                    align="end"
                    sideOffset={8}
                    className="w-56 bg-card text-card-foreground border border-border rounded-xl shadow-xl overflow-hidden p-1 z-50 animate-in fade-in zoom-in-95 data-[side=bottom]:slide-in-from-top-2"
                >
                    <div className="px-2 py-2.5 border-b border-border mb-1">
                        <p className="text-sm font-medium">Alex Developer</p>
                        <p className="text-xs text-muted-foreground mt-0.5">alex@nexus.internal</p>
                    </div>

                    <DropdownMenu.Item className="flex items-center gap-2 px-2 py-2 text-sm rounded-md cursor-pointer hover:bg-accent focus:bg-accent focus:outline-none outline-none transition-colors">
                        <User className="w-4 h-4 text-muted-foreground" />
                        Profile
                    </DropdownMenu.Item>
                    <DropdownMenu.Item className="flex items-center gap-2 px-2 py-2 text-sm rounded-md cursor-pointer hover:bg-accent focus:bg-accent focus:outline-none outline-none transition-colors">
                        <Settings className="w-4 h-4 text-muted-foreground" />
                        Settings
                    </DropdownMenu.Item>

                    <DropdownMenu.Separator className="h-px bg-border my-1" />

                    <DropdownMenu.Item className="flex items-center gap-2 px-2 py-2 text-sm rounded-md cursor-pointer hover:bg-destructive/10 focus:bg-destructive/10 text-destructive focus:outline-none outline-none transition-colors">
                        <LogOut className="w-4 h-4" />
                        Logout
                    </DropdownMenu.Item>
                </DropdownMenu.Content>
            </DropdownMenu.Portal>
        </DropdownMenu.Root>
    );
}
