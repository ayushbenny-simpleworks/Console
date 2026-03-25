import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { ChevronDown } from 'lucide-react';
import type { ServerStatus } from './StatusBadge';
import { StatusBadge } from './StatusBadge';
import { cn } from '@/lib/utils';
import { toast } from '@/store/toast';

interface StatusDropdownProps {
    status: ServerStatus;
    onStatusChange: (newStatus: ServerStatus) => void;
    serverName: string;
}

const statuses: { value: ServerStatus; label: string }[] = [
    { value: 'running', label: 'Running' },
    { value: 'stopped', label: 'Stopped' },
    { value: 'error', label: 'Error' },
    { value: 'starting', label: 'Starting' }
];

export function StatusDropdown({ status, onStatusChange, serverName }: StatusDropdownProps) {
    return (
        <div onClick={(e) => e.stopPropagation()}>
            <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                    <button className="flex items-center gap-1 hover:opacity-80 transition-opacity focus:outline-none rounded-full ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                        <StatusBadge status={status} className="pr-1" />
                        <ChevronDown className="w-3 h-3 text-muted-foreground -ml-2 z-10" />
                    </button>
                </DropdownMenu.Trigger>

                <DropdownMenu.Portal>
                    <DropdownMenu.Content
                        align="start"
                        className="w-32 bg-popover text-popover-foreground border border-border rounded-lg shadow-xl p-1 z-50 animate-in fade-in zoom-in-95 data-[side=bottom]:slide-in-from-top-2"
                    >
                        {statuses.map((s) => (
                            <DropdownMenu.Item
                                key={s.value}
                                onClick={() => {
                                    if (s.value !== status) {
                                        onStatusChange(s.value);
                                        toast.success('Status Updated', `${serverName} is now ${s.label}.`);
                                    }
                                }}
                                className={cn(
                                    "flex items-center gap-2 px-2 py-1.5 text-sm rounded cursor-pointer outline-none transition-colors",
                                    status === s.value ? "bg-accent/50" : "hover:bg-accent focus:bg-accent"
                                )}
                            >
                                <div className={cn(
                                    "w-1.5 h-1.5 rounded-full",
                                    s.value === 'running' ? 'bg-emerald-500' :
                                        s.value === 'error' ? 'bg-destructive' :
                                            s.value === 'starting' ? 'bg-blue-500 animate-pulse' :
                                                'bg-muted-foreground'
                                )} />
                                {s.label}
                            </DropdownMenu.Item>
                        ))}
                    </DropdownMenu.Content>
                </DropdownMenu.Portal>
            </DropdownMenu.Root>
        </div>
    );
}
