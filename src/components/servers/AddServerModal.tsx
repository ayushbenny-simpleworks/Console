import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Server } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ServerType } from '@/types/server';
import { toast } from '@/store/toast';

interface AddServerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (server: ServerType) => void;
}

const inputClassName = "w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50 transition-colors placeholder:text-muted-foreground/50";
const labelClassName = "block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5";

export function AddServerModal({ isOpen, onClose, onAdd }: AddServerModalProps) {
    const [formData, setFormData] = useState<Partial<ServerType>>({
        name: '',
        type: 'Production',
        cloudProvider: 'AWS',
        publicIp: '',
        privateIp: '',
        lbAddress: '',
        instanceType: 't3.medium',
        os: 'Ubuntu 22.04 LTS',
        cpu: 2,
        memory: 4,
        status: 'running',
        region: 'us-east-1',
        port: 22,
        subnet: 'subnet-default',
        rootDrive: '20GB SSD',
        firewallRules: 'default-sg',
        keyName: 'default-key',
        monitoringEnabled: true,
        backupPolicy: 'Daily',
        softwareStack: {}
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name) newErrors.name = 'Server Name is required';
        if (!formData.privateIp) newErrors.privateIp = 'Private IP is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        const newServer: ServerType = {
            ...(formData as ServerType),
            id: `srv-${Math.random().toString(36).substr(2, 9)}`,
        };

        onAdd(newServer);
        toast.success('Server Provisioned', `${newServer.name} has been added successfully.`);
        onClose();
    };

    return (
        <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <AnimatePresence>
                {isOpen && (
                    <Dialog.Portal forceMount>
                        <Dialog.Overlay asChild>
                            <motion.div
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
                            />
                        </Dialog.Overlay>
                        <Dialog.Content asChild>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-card border border-border shadow-2xl rounded-xl z-50 flex flex-col max-h-[90vh]"
                            >
                                <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                                    <Dialog.Title className="text-lg font-semibold flex items-center gap-2">
                                        <Server className="w-5 h-5 text-muted-foreground" /> Add New Server
                                    </Dialog.Title>
                                    <Dialog.Close asChild>
                                        <button className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded hover:bg-accent ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                                            <X className="w-5 h-5" />
                                        </button>
                                    </Dialog.Close>
                                </div>

                                <div className="p-6 overflow-y-auto custom-scrollbar">
                                    <form id="add-server-form" onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="col-span-2">
                                                <label className={labelClassName}>Server Name *</label>
                                                <input
                                                    type="text"
                                                    placeholder="e.g. web-node-01"
                                                    className={cn(inputClassName, errors.name && "border-destructive focus:ring-destructive/50")}
                                                    value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                />
                                                {errors.name && <span className="text-xs text-destructive mt-1 block">{errors.name}</span>}
                                            </div>

                                            <div>
                                                <label className={labelClassName}>Cloud Provider</label>
                                                <select className={inputClassName} value={formData.cloudProvider} onChange={e => setFormData({ ...formData, cloudProvider: e.target.value as 'AWS' | 'GCP' })}>
                                                    <option value="AWS">AWS</option>
                                                    <option value="GCP">Google Cloud (GCP)</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className={labelClassName}>Environment</label>
                                                <select className={inputClassName} value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value as any })}>
                                                    <option value="Production">Production</option>
                                                    <option value="Staging">Staging</option>
                                                    <option value="Development">Development</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className={labelClassName}>Private IP *</label>
                                                <input type="text" placeholder="10.0.0.1" className={cn(inputClassName, errors.privateIp && "border-destructive")} value={formData.privateIp} onChange={e => setFormData({ ...formData, privateIp: e.target.value })} />
                                            </div>

                                            <div>
                                                <label className={labelClassName}>Public IP</label>
                                                <input type="text" placeholder="Optional" className={inputClassName} value={formData.publicIp || ''} onChange={e => setFormData({ ...formData, publicIp: e.target.value })} />
                                            </div>

                                            {formData.cloudProvider === 'GCP' && (
                                                <div className="col-span-2">
                                                    <label className={labelClassName}>Load Balancer IP</label>
                                                    <input type="text" placeholder="GCP External HTTP(S) LB IP" className={inputClassName} value={formData.lbAddress || ''} onChange={e => setFormData({ ...formData, lbAddress: e.target.value })} />
                                                </div>
                                            )}

                                            <div>
                                                <label className={labelClassName}>Instance Type</label>
                                                <input type="text" placeholder="t3.medium / e2-medium" className={inputClassName} value={formData.instanceType} onChange={e => setFormData({ ...formData, instanceType: e.target.value })} />
                                            </div>

                                            <div>
                                                <label className={labelClassName}>OS Image</label>
                                                <input type="text" placeholder="Ubuntu 22.04" className={inputClassName} value={formData.os} onChange={e => setFormData({ ...formData, os: e.target.value })} />
                                            </div>
                                        </div>
                                    </form>
                                </div>

                                <div className="border-t border-border p-4 bg-muted/20 flex justify-end gap-3 rounded-b-xl">
                                    <Dialog.Close asChild>
                                        <button type="button" className="px-4 py-2 text-sm font-medium border border-border rounded-md hover:bg-accent transition-colors">
                                            Cancel
                                        </button>
                                    </Dialog.Close>
                                    <button type="submit" form="add-server-form" className="px-4 py-2 text-sm font-medium bg-foreground text-background rounded-md hover:opacity-90 transition-opacity">
                                        Provision Server
                                    </button>
                                </div>
                            </motion.div>
                        </Dialog.Content>
                    </Dialog.Portal>
                )}
            </AnimatePresence>
        </Dialog.Root>
    );
}
