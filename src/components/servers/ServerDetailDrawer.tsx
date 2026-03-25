import { X, Server, Network, Settings, Shield, HardDrive, Box, Power } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ServerType } from '@/types/server';
import { StatusBadge } from '@/components/servers/StatusBadge';
import { MetricBar } from '@/components/servers/MetricBar';

interface ServerDetailDrawerProps {
    server: ServerType | null;
    onClose: () => void;
}

export function ServerDetailDrawer({ server, onClose }: ServerDetailDrawerProps) {
    return (
        <AnimatePresence>
            {server && (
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
                        className="fixed inset-y-0 right-0 z-50 w-full max-w-[480px] bg-card border-l border-border shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-5 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500">
                                    <Server className="w-5 h-5" />
                                </div>
                                <div>
                                    <h2 className="font-semibold text-lg">{server.name}</h2>
                                    <div className="flex items-center gap-2 mt-0.5 text-sm text-muted-foreground">
                                        <span>{server.id}</span>
                                        <span className="w-1 h-1 rounded-full bg-border"></span>
                                        <span>{server.region}</span>
                                        <span className="w-1 h-1 rounded-full bg-border"></span>
                                        <span>{server.cloudProvider}</span>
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
                        <div className="flex-1 overflow-y-auto p-5 pb-20 space-y-8 custom-scrollbar">
                            <Section title="Basic Info" icon={Server}>
                                <Row label="Name" value={server.name} />
                                <Row label="Type" value={server.type} />
                                <Row label="Status" value={<StatusBadge status={server.status} />} />
                                <Row label="OS" value={server.os} />
                            </Section>

                            <Section title="Network" icon={Network}>
                                <Row label="Public IP" value={server.publicIp ? <code className="text-xs bg-muted px-1.5 py-0.5 rounded border border-border">{server.publicIp}</code> : <span className="opacity-50">-</span>} />
                                <Row label="Private IP" value={<code className="text-xs bg-muted px-1.5 py-0.5 rounded border border-border">{server.privateIp}</code>} />
                                <Row label="Port" value={server.port} />
                                <Row label="Subnet" value={server.subnet} />
                                {server.cloudProvider === 'GCP' && (
                                    <>
                                        <Row label="LB Address" value={server.lbAddress || <span className="opacity-50">-</span>} />
                                        <Row label="LB Name" value={server.lbName || <span className="opacity-50">-</span>} />
                                    </>
                                )}
                            </Section>

                            <Section title="Configuration" icon={Settings}>
                                <Row label="Instance Type" value={server.instanceType} />
                                <Row label="CPU" value={<div className="w-32"><MetricBar label="" value={server.cpu || 0} /></div>} />
                                <Row label="RAM" value={<div className="w-32"><MetricBar label="" value={server.memory || 0} color="blue" /></div>} />
                                <Row label="Root Drive" value={server.rootDrive} />
                                <Row label="Other Drive" value={server.otherDrive || <span className="opacity-50">-</span>} />
                            </Section>

                            <Section title="Security" icon={Shield}>
                                <Row label="Firewall Rules" value={server.firewallRules} />
                                <Row label="Key Name" value={server.keyName} />
                            </Section>

                            <Section title="Backup & Monitoring" icon={HardDrive}>
                                <Row label="Monitoring" value={server.monitoringEnabled ? <span className="text-emerald-500">Enabled</span> : <span className="text-destructive">Disabled</span>} />
                                <Row label="Backup Policy" value={server.backupPolicy} />
                            </Section>

                            <Section title="Software Stack" icon={Box}>
                                <Row label="OS" value={server.os} />
                                <Row label="PHP" value={server.softwareStack?.php || <span className="opacity-50">-</span>} />
                                <Row label="Database" value={server.softwareStack?.database || <span className="opacity-50">-</span>} />
                                <Row label="Web Server" value={server.softwareStack?.webServer || <span className="opacity-50">-</span>} />
                            </Section>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

function Section({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) {
    return (
        <div className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-muted-foreground border-b border-border pb-2 uppercase">
                <Icon className="w-4 h-4" /> {title}
            </h3>
            <div className="space-y-4 pt-1">
                {children}
            </div>
        </div>
    );
}

function Row({ label, value }: { label: string, value: React.ReactNode }) {
    if (value === undefined || value === null) return null;
    return (
        <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">{label}</span>
            <span className="font-medium text-right text-foreground">{value}</span>
        </div>
    );
}
