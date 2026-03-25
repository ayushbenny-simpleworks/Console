import { ArrowUpRight, Flame, Database, ShieldAlert, Cpu, HardDrive } from 'lucide-react';
import { motion } from 'framer-motion';

const alerts = [
    {
        id: 1,
        title: 'Database Load High',
        description: 'Multiple primary database nodes in us-east-1 are experiencing >85% CPU load for the last 15 minutes.',
        severity: 'critical',
        time: '12m ago',
        icon: Database,
        groupCount: 4,
        recommendedAction: 'Scale up read replicas immediately.',
    },
    {
        id: 2,
        title: 'Unusual Login Spikes',
        description: 'Detected 500+ failed login attempts from unseen IP ranges targeting the Auth service.',
        severity: 'warning',
        time: '45m ago',
        icon: ShieldAlert,
        groupCount: 12,
        recommendedAction: 'Enable rate limiting on /auth endpoint.',
    },
    {
        id: 3,
        title: 'Worker Node Memory Leak',
        description: 'worker-node-alpha memory usage growing steadily by 1GB/hour.',
        severity: 'warning',
        time: '2h ago',
        icon: HardDrive,
        groupCount: 1,
        recommendedAction: 'Restart worker-node-alpha.',
    }
];

export default function Alerts() {
    return (
        <div className="space-y-6 max-w-[1200px] mx-auto">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Alerts & Monitoring</h1>
                <p className="text-muted-foreground text-sm mt-1">Smart grouped alerts and intelligent recommendations.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {alerts.map((alert, i) => (
                    <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex flex-col md:flex-row gap-6 p-5 border border-border rounded-xl bg-card hover:border-muted-foreground/50 transition-colors"
                    >
                        <div className="flex-1 flex gap-4">
                            <div className={`mt-0.5 w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${alert.severity === 'critical' ? 'bg-destructive/10 text-destructive' : 'bg-amber-500/10 text-amber-500'
                                }`}>
                                <alert.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="flex items-center gap-3">
                                    <h3 className="font-semibold text-base">{alert.title}</h3>
                                    <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider bg-accent text-muted-foreground border border-border">
                                        <Flame className="w-3 h-3 text-amber-500" />
                                        {alert.groupCount} Similar Events
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed max-w-2xl">
                                    {alert.description}
                                </p>
                                <div className="mt-3 flex items-center text-xs font-mono text-muted-foreground">
                                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground mr-2"></span>
                                    Detected {alert.time}
                                </div>
                            </div>
                        </div>

                        <div className="w-full md:w-72 flex flex-col justify-center bg-accent/30 rounded-lg p-4 border border-border">
                            <span className="text-[11px] uppercase tracking-wider font-semibold text-indigo-400 mb-2 flex items-center gap-1.5">
                                <Cpu className="w-3 h-3" /> Smart Recommendation
                            </span>
                            <p className="text-sm font-medium leading-snug">{alert.recommendedAction}</p>
                            <button className="mt-4 flex items-center justify-center w-full gap-2 px-3 py-1.5 bg-background border border-border rounded-md text-sm font-medium hover:bg-foreground hover:text-background transition-colors group">
                                Take Action
                                <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
