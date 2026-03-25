import { useState, useEffect } from 'react';
import { Globe, ArrowRight } from 'lucide-react';
import type { MonitoringUrl, EnvironmentType, ProbeType } from '@/types/monitoring';
import { EntityEditorModal, ModalSection, FieldGroup, modalInputClass } from '@/components/ui/EntityEditorModal';
import { cn } from '@/lib/utils';
import { toast } from '@/store/toast';

interface MonitoringEditorModalProps {
    isOpen: boolean;
    onClose: () => void;
    url: MonitoringUrl | null; // null means Add Mode
    onSave: (url: MonitoringUrl) => void;
}

export function MonitoringEditorModal({ isOpen, onClose, url, onSave }: MonitoringEditorModalProps) {
    const isEdit = !!url;
    const [formData, setFormData] = useState<Partial<MonitoringUrl>>({});

    useEffect(() => {
        if (url) {
            setFormData(url);
        } else {
            setFormData({
                url: '',
                region: 'global',
                sslGroup: 'default',
                environment: 'Production',
                serverName: '',
                serverIp: '',
                probeType: 'HTTP',
                responseTimeThreshold: '500ms',
                customerGroup: 'Internal'
            });
        }
    }, [url, isOpen]);

    const handleSubmit = () => {
        if (!formData.url) {
            toast.error('Validation Error', 'URL endpoint is required.');
            return;
        }

        const savedUrl: MonitoringUrl = {
            ...(formData as MonitoringUrl),
            id: isEdit ? url!.id : `mon-${Math.random().toString(36).substr(2, 9)}`
        };

        onSave(savedUrl);
        toast.success(isEdit ? 'Endpoint Updated' : 'Endpoint Added', `${savedUrl.url} has been successfully saved.`);
        onClose();
    };

    return (
        <EntityEditorModal
            isOpen={isOpen}
            onClose={onClose}
            title={isEdit ? 'Edit Monitoring Endpoint' : 'Add Monitoring Endpoint'}
            subtitle={isEdit ? formData.url : 'Configure a new URL probe and SLA thresholds.'}
            icon={<Globe className="w-6 h-6" />}
            footer={
                <>
                    <button onClick={onClose} className="px-5 py-2.5 text-sm font-medium border border-border rounded-lg hover:bg-accent transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleSubmit} className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors flex items-center gap-2 shadow-sm">
                        {isEdit ? 'Save Configuration' : 'Create Endpoint'} <ArrowRight className="w-4 h-4" />
                    </button>
                </>
            }
        >
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
                <div className="space-y-6">
                    <ModalSection title="URL Configuration" columns={1}>
                        <FieldGroup label="Endpoint URL" required>
                            <input className={modalInputClass} value={formData.url || ''} onChange={e => setFormData({ ...formData, url: e.target.value })} placeholder="https://api.example.com/health" />
                        </FieldGroup>
                        <div className="grid grid-cols-2 gap-4 mt-2">
                            <FieldGroup label="Monitoring Region">
                                <input className={modalInputClass} value={formData.region || ''} onChange={e => setFormData({ ...formData, region: e.target.value })} />
                            </FieldGroup>
                            <FieldGroup label="SSL Verification Group">
                                <input className={modalInputClass} value={formData.sslGroup || ''} onChange={e => setFormData({ ...formData, sslGroup: e.target.value })} />
                            </FieldGroup>
                        </div>
                    </ModalSection>

                    <ModalSection title="Environment Routing" columns={1}>
                        <div className="flex bg-accent/30 p-1.5 rounded-lg border border-border">
                            {(['Production', 'Non-Production', 'On-Premises'] as EnvironmentType[]).map((env) => (
                                <button
                                    key={env}
                                    onClick={() => setFormData({ ...formData, environment: env })}
                                    className={cn(
                                        "flex-1 py-2 text-sm font-medium rounded-md transition-all select-none",
                                        formData.environment === env
                                            ? env === 'Production' ? "bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 shadow-sm"
                                                : env === 'Non-Production' ? "bg-blue-500/10 text-blue-500 border border-blue-500/20 shadow-sm"
                                                    : "bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-sm"
                                            : "border border-transparent text-muted-foreground hover:text-foreground hover:bg-background/50"
                                    )}
                                >
                                    {env}
                                </button>
                            ))}
                        </div>
                    </ModalSection>

                    <ModalSection title="Advanced Settings">
                        <FieldGroup label="SLA Response Time Threshold">
                            <input className={modalInputClass} value={formData.responseTimeThreshold || ''} onChange={e => setFormData({ ...formData, responseTimeThreshold: e.target.value })} />
                        </FieldGroup>
                        <FieldGroup label="Customer Group Assignment">
                            <input className={modalInputClass} value={formData.customerGroup || ''} onChange={e => setFormData({ ...formData, customerGroup: e.target.value })} />
                        </FieldGroup>
                    </ModalSection>
                </div>

                <div className="space-y-6">
                    <ModalSection title="Target Server Mapping">
                        <FieldGroup label="Target Server Name">
                            <input className={modalInputClass} value={formData.serverName || ''} onChange={e => setFormData({ ...formData, serverName: e.target.value })} placeholder="e.g. auth-gateway-1" />
                        </FieldGroup>
                        <FieldGroup label="Target Server IP">
                            <input className={modalInputClass} value={formData.serverIp || ''} onChange={e => setFormData({ ...formData, serverIp: e.target.value })} placeholder="e.g. 10.0.0.5" />
                        </FieldGroup>
                    </ModalSection>

                    <ModalSection title="Probe Introspection Type" columns={1}>
                        <div className="grid grid-cols-2 gap-4">
                            {(['Auto-detect', 'HTTP', 'TCP', 'Auth'] as ProbeType[]).map((probe) => (
                                <label
                                    key={probe}
                                    onClick={() => setFormData({ ...formData, probeType: probe })}
                                    className={cn(
                                        "flex items-center gap-3 p-4 rounded-xl border cursor-pointer select-none transition-all",
                                        formData.probeType === probe
                                            ? "bg-indigo-500/5 border-indigo-500/30 ring-1 ring-indigo-500/20 shadow-sm"
                                            : "bg-card border-border hover:border-border/80 hover:bg-accent/30"
                                    )}
                                >
                                    <div className={cn(
                                        "w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors",
                                        formData.probeType === probe ? "border-indigo-500" : "border-muted-foreground"
                                    )}>
                                        {formData.probeType === probe && <div className="w-2 h-2 rounded-full bg-indigo-500" />}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className={cn("text-sm font-semibold", formData.probeType === probe ? "text-foreground" : "text-muted-foreground")}>{probe}</span>
                                        <span className="text-xs text-muted-foreground mt-0.5 leading-tight">
                                            {probe === 'Auto-detect' ? 'Smart sensing engine' : probe === 'HTTP' ? 'Standard web request' : probe === 'TCP' ? 'Deep port heartbeat' : 'Requires active credentials'}
                                        </span>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </ModalSection>
                </div>
            </div>
        </EntityEditorModal>
    );
}
