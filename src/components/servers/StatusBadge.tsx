import { cn } from '@/lib/utils';

export type ServerStatus = 'running' | 'stopped' | 'starting' | 'error';

interface StatusBadgeProps {
    status: ServerStatus;
    className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
    return (
        <div className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border",
            status === 'running' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                status === 'error' ? 'bg-destructive/10 text-destructive border-destructive/20' :
                    status === 'starting' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20 animate-pulse' :
                        'bg-muted text-muted-foreground border-border',
            className
        )}>
            <span className={cn(
                "w-1.5 h-1.5 rounded-full",
                status === 'running' ? 'bg-emerald-500' :
                    status === 'error' ? 'bg-destructive' :
                        status === 'starting' ? 'bg-blue-500 animate-ping' :
                            'bg-muted-foreground'
            )}></span>
            <span className="capitalize">{status}</span>
        </div>
    );
}
