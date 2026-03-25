import { X, Globe, Settings, Server, Activity, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { MonitoringUrl, EnvironmentType, ProbeType } from '@/types/monitoring';

interface MonitoringDrawerProps {
    url: MonitoringUrl | null;
    onClose: () => void;
}

export function MonitoringDrawer({ url, onClose }: MonitoringDrawerProps) {
    return (
        <AnimatePresence>
            {url && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 z-50 w-full max-w-[500px] bg-card border-l border-border shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-5 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500">
                                    <Globe className="w-5 h-5" />
                                </div>
                                <div>
                                    <h2 className="font-semibold text-lg">{url.url}</h2>
                                    <div className="flex items-center gap-2 mt-0.5 text-sm text-muted-foreground">
                                        <span>{url.id}</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 -mr-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-full transition-colors focus:outline-none"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-5 pb-24 space-y-8 custom-scrollbar">
                            <Section title="URL Configuration" icon={Globe}>
                                <InputGroup label="Endpoint URL" value={url.url} />
                                <div className="grid grid-cols-2 gap-4">
                                    <InputGroup label="Region" value={url.region} />
                                    <InputGroup label="SSL Group" value={url.sslGroup} />
                                </div>
                            </Section>

                            <Section title="Environment" icon={Settings}>
                                <div className="flex bg-accent/30 p-1 rounded-lg">
                                    {(['Production', 'Non-Production', 'On-Premises'] as EnvironmentType[]).map((env) => (
                                        <button
                                            key={env}
                                            className={cn(
                                                "flex-1 py-1.5 text-xs font-medium rounded-md transition-colors border select-none",
                                                url.environment === env
                                                    ? env === 'Production' ? "bg-indigo-500/10 text-indigo-500 border-indigo-500/20 shadow-sm"
                                                        : env === 'Non-Production' ? "bg-blue-500/10 text-blue-500 border-blue-500/20 shadow-sm"
                                                            : "bg-amber-500/10 text-amber-500 border-amber-500/20 shadow-sm"
                                                    : "border-transparent text-muted-foreground hover:text-foreground hover:bg-background/50"
                                            )}
                                        >
                                            {env}
                                        </button>
                                    ))}
                                </div>
                            </Section>

                            <Section title="Server Info" icon={Server}>
                                <div className="grid grid-cols-2 gap-4">
                                    <InputGroup label="Server Name" value={url.serverName} />
                                    <InputGroup label="Server IP" value={url.serverIp} />
                                </div>
                            </Section>

                            <Section title="Probe Type" icon={Activity}>
                                <div className="grid grid-cols-2 gap-3">
                                    {(['Auto-detect', 'HTTP', 'TCP', 'Auth'] as ProbeType[]).map((probe) => (
                                        <label
                                            key={probe}
                                            className={cn(
                                                "flex items-center gap-3 p-3 rounded-xl border cursor-not-allowed select-none transition-colors",
                                                url.probeType === probe
                                                    ? "bg-accent/50 border-indigo-500/30 ring-1 ring-indigo-500/20"
                                                    : "bg-card border-border opacity-60 grayscale"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-4 h-4 rounded-full border flex items-center justify-center",
                                                url.probeType === probe ? "border-indigo-500" : "border-muted-foreground"
                                            )}>
                                                {url.probeType === probe && <div className="w-2 h-2 rounded-full bg-indigo-500" />}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className={cn("text-sm font-medium", url.probeType === probe ? "text-foreground" : "text-muted-foreground")}>{probe}</span>
                                                <span className="text-[10px] text-muted-foreground mt-0.5 leading-tight">
                                                    {probe === 'Auto-detect' ? 'Smart sensing' : probe === 'HTTP' ? 'Standard web request' : probe === 'TCP' ? 'Port heartbeat' : 'Requires credentials'}
                                                </span>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </Section>

                            <Section title="Advanced Settings" icon={Settings}>
                                <div className="grid grid-cols-2 gap-4">
                                    <InputGroup label="Response Threshold" value={url.responseTimeThreshold} />
                                    <InputGroup label="Customer Group" value={url.customerGroup} />
                                </div>
                            </Section>
                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-border bg-card/80 backdrop-blur-md sticky bottom-0 flex gap-3">
                            <button onClick={onClose} className="flex-1 py-2 px-4 border border-border rounded-md hover:bg-accent transition-colors text-sm font-medium">
                                Cancel
                            </button>
                            <button onClick={onClose} className="flex-1 py-2 px-4 border border-indigo-600/20 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors text-sm font-medium flex items-center justify-center gap-2">
                                Save Changes <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

function Section({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) {
    return (
        <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground border-b border-border pb-2 uppercase">
                <Icon className="w-4 h-4" /> {title}
            </h3>
            <div>
                {children}
            </div>
        </div>
    );
}

function InputGroup({ label, value }: { label: string, value: string }) {
    return (
        <div className="space-y-1.5 mb-4 last:mb-0">
            <label className="text-xs font-medium text-muted-foreground">{label}</label>
            <div className="px-3 py-2 bg-background border border-border rounded-md text-sm font-medium text-foreground opacity-80 cursor-not-allowed">
                {value}
            </div>
        </div>
    );
}
