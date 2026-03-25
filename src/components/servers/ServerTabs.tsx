import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export type TabValue = 'aws-prod' | 'aws-nonprod' | 'gcp-prod' | 'gcp-nonprod';

interface ServerTabsProps {
    activeTab: TabValue;
    onTabChange: (tab: TabValue) => void;
}

const tabs: { id: TabValue; label: string }[] = [
    { id: 'aws-prod', label: 'AWS Production' },
    { id: 'aws-nonprod', label: 'AWS Non-Prod' },
    { id: 'gcp-prod', label: 'GCP Production' },
    { id: 'gcp-nonprod', label: 'GCP Non-Prod' },
];

export function ServerTabs({ activeTab, onTabChange }: ServerTabsProps) {
    return (
        <div className="flex items-center gap-1 p-1 bg-accent/50 rounded-lg w-full overflow-x-auto hide-scrollbar border border-border">
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={cn(
                            'relative px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors flex-1 text-center',
                            isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                        )}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="server-tab-indicator"
                                className="absolute inset-0 bg-background border border-border shadow-sm rounded-md"
                                initial={false}
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
