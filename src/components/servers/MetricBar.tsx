import { cn } from '@/lib/utils';

interface MetricBarProps {
    label: string;
    value: number;
    color?: 'indigo' | 'blue' | 'emerald';
    className?: string;
}

export function MetricBar({ label, value, color = 'indigo', className }: MetricBarProps) {
    const isHigh = value > 80;

    return (
        <div className={cn("flex flex-col gap-1 w-full max-w-[100px]", className)}>
            <div className="flex justify-between items-center text-[10px] text-muted-foreground">
                <span className="font-medium uppercase tracking-wider">{label}</span>
                <span className={cn(isHigh && "text-destructive font-bold")}>{value}%</span>
            </div>
            <div className="h-1.5 w-full bg-accent rounded-full overflow-hidden">
                <div
                    className={cn(
                        "h-full rounded-full transition-all duration-500",
                        isHigh ? 'bg-destructive' :
                            color === 'blue' ? 'bg-blue-500' :
                                color === 'emerald' ? 'bg-emerald-500' : 'bg-indigo-500'
                    )}
                    style={{ width: `${value}%` }}
                />
            </div>
        </div>
    );
}
