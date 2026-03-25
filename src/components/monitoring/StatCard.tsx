import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    delay?: number;
}

export function StatCard({ title, value, icon, delay = 0 }: StatCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="bg-card border border-border rounded-xl p-5 hover:border-border/80 transition-colors shadow-sm group"
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
                    <h3 className="text-2xl font-bold tracking-tight text-foreground group-hover:text-indigo-400 transition-colors">
                        {value}
                    </h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/50 flex items-center justify-center text-muted-foreground group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-colors">
                    {icon}
                </div>
            </div>
        </motion.div>
    );
}
