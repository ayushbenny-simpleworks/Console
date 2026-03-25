import { useState, useEffect } from 'react';
import { Server, ArrowRight } from 'lucide-react';
import type { ServerType } from '@/types/server';
import { EntityEditorModal, ModalSection, FieldGroup, modalInputClass } from '@/components/ui/EntityEditorModal';
import { StatusBadge } from '@/components/servers/StatusBadge';
import { toast } from '@/store/toast';

interface ServerEditorModalProps {
    isOpen: boolean;
    onClose: () => void;
    server: ServerType | null; // null means Add Mode
    onSave: (server: ServerType) => void;
}

export function ServerEditorModal({ isOpen, onClose, server, onSave }: ServerEditorModalProps) {
    const isEdit = !!server;
    const [formData, setFormData] = useState<Partial<ServerType>>({});

    useEffect(() => {
        if (server) {
            setFormData(server);
        } else {
            setFormData({
                name: '',
                type: 'Production',
                cloudProvider: 'AWS',
                status: 'running',
                region: 'us-east-1',
                privateIp: '',
                publicIp: '',
                lbAddress: '',
                port: 22,
                subnet: '',
                lbName: '',
                instanceType: 't3.medium',
                cpu: 2,
                memory: 4,
                rootDrive: '20GB SSD',
                otherDrive: '',
                firewallRules: 'default-sg',
                keyName: 'default-key',
                monitoringEnabled: true,
                backupPolicy: 'Daily',
                os: 'Ubuntu 22.04 LTS',
                softwareStack: { php: '', database: '', webServer: '' }
            });
        }
    }, [server, isOpen]);

    const handleSubmit = () => {
        if (!formData.name || !formData.privateIp) {
            toast.error('Validation Error', 'Server Name and Private IP are required.');
            return;
        }

        const savedServer: ServerType = {
            ...(formData as ServerType),
            id: isEdit ? server!.id : `srv-${Math.random().toString(36).substr(2, 9)}`
        };

        onSave(savedServer);
        toast.success(isEdit ? 'Server Updated' : 'Server Provisioned', `${savedServer.name} has been successfully saved.`);
        onClose();
    };

    return (
        <EntityEditorModal
            isOpen={isOpen}
            onClose={onClose}
            title={isEdit ? 'Edit Server Configuration' : 'Provision New Server'}
            subtitle={isEdit ? formData.name : 'Deploy a new instance into your cluster.'}
            icon={<Server className="w-6 h-6" />}
            badge={isEdit ? <StatusBadge status={formData.status || 'stopped'} /> : undefined}
            footer={
                <>
                    <button onClick={onClose} className="px-5 py-2.5 text-sm font-medium border border-border rounded-lg hover:bg-accent transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleSubmit} className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors flex items-center gap-2 shadow-sm">
                        {isEdit ? 'Save Changes' : 'Provision Server'} <ArrowRight className="w-4 h-4" />
                    </button>
                </>
            }
        >
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
                <div className="space-y-6">
                    <ModalSection title="Basic Information" columns={1}>
                        <div className="grid grid-cols-2 gap-4">
                            <FieldGroup label="Server Name" required>
                                <input className={modalInputClass} value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. prod-api-01" />
                            </FieldGroup>
                            <FieldGroup label="OS">
                                <input className={modalInputClass} value={formData.os || ''} onChange={e => setFormData({ ...formData, os: e.target.value })} />
                            </FieldGroup>
                        </div>
                        <div className="grid grid-cols-3 gap-4 border-t border-border pt-4 mt-4">
                            <FieldGroup label="Cloud Provider">
                                <select className={modalInputClass} value={formData.cloudProvider || 'AWS'} onChange={e => setFormData({ ...formData, cloudProvider: e.target.value as 'AWS' | 'GCP' })}>
                                    <option value="AWS">AWS</option>
                                    <option value="GCP">GCP</option>
                                </select>
                            </FieldGroup>
                            <FieldGroup label="Environment">
                                <select className={modalInputClass} value={formData.type || 'Production'} onChange={e => setFormData({ ...formData, type: e.target.value as any })}>
                                    <option value="Production">Production</option>
                                    <option value="Staging">Staging</option>
                                    <option value="Development">Development</option>
                                </select>
                            </FieldGroup>
                            <FieldGroup label="Region">
                                <input className={modalInputClass} value={formData.region || ''} onChange={e => setFormData({ ...formData, region: e.target.value })} />
                            </FieldGroup>
                        </div>
                    </ModalSection>

                    <ModalSection title="Infrastructure & Capacity">
                        <FieldGroup label="Instance Type">
                            <input className={modalInputClass} value={formData.instanceType || ''} onChange={e => setFormData({ ...formData, instanceType: e.target.value })} />
                        </FieldGroup>
                        <FieldGroup label="Root Drive Storage">
                            <input className={modalInputClass} value={formData.rootDrive || ''} onChange={e => setFormData({ ...formData, rootDrive: e.target.value })} />
                        </FieldGroup>
                        <FieldGroup label="CPU Allocation">
                            <input type="number" className={modalInputClass} value={formData.cpu || 0} onChange={e => setFormData({ ...formData, cpu: parseInt(e.target.value) })} />
                        </FieldGroup>
                        <FieldGroup label="RAM (GB)">
                            <input type="number" className={modalInputClass} value={formData.memory || 0} onChange={e => setFormData({ ...formData, memory: parseInt(e.target.value) })} />
                        </FieldGroup>
                        <div className="col-span-2">
                            <FieldGroup label="Secondary Drive">
                                <input className={modalInputClass} value={formData.otherDrive || ''} onChange={e => setFormData({ ...formData, otherDrive: e.target.value })} placeholder="e.g. 1TB NVMe Secondary" />
                            </FieldGroup>
                        </div>
                    </ModalSection>

                    <ModalSection title="Monitoring & Backup">
                        <FieldGroup label="Monitoring Array">
                            <select className={modalInputClass} value={formData.monitoringEnabled ? 'true' : 'false'} onChange={e => setFormData({ ...formData, monitoringEnabled: e.target.value === 'true' })}>
                                <option value="true">Enabled</option>
                                <option value="false">Disabled</option>
                            </select>
                        </FieldGroup>
                        <FieldGroup label="Backup Policy">
                            <input className={modalInputClass} value={formData.backupPolicy || ''} onChange={e => setFormData({ ...formData, backupPolicy: e.target.value })} />
                        </FieldGroup>
                    </ModalSection>

                </div>

                <div className="space-y-6">
                    <ModalSection title="Network Configuration">
                        <FieldGroup label="Private IP" required>
                            <input className={modalInputClass} value={formData.privateIp || ''} onChange={e => setFormData({ ...formData, privateIp: e.target.value })} placeholder="10.0.0.1" />
                        </FieldGroup>
                        <FieldGroup label="Public IP">
                            <input className={modalInputClass} value={formData.publicIp || ''} onChange={e => setFormData({ ...formData, publicIp: e.target.value })} placeholder="Optional" />
                        </FieldGroup>
                        {formData.cloudProvider === 'GCP' && (
                            <FieldGroup label="Load Balancer IP">
                                <input className={modalInputClass} value={formData.lbAddress || ''} onChange={e => setFormData({ ...formData, lbAddress: e.target.value })} />
                            </FieldGroup>
                        )}
                        <FieldGroup label="Load Balancer Name">
                            <input className={modalInputClass} value={formData.lbName || ''} onChange={e => setFormData({ ...formData, lbName: e.target.value })} />
                        </FieldGroup>
                        <FieldGroup label="Subnet Assignment">
                            <input className={modalInputClass} value={formData.subnet || ''} onChange={e => setFormData({ ...formData, subnet: e.target.value })} />
                        </FieldGroup>
                        <FieldGroup label="Target Port">
                            <input type="number" className={modalInputClass} value={formData.port || 0} onChange={e => setFormData({ ...formData, port: parseInt(e.target.value) })} />
                        </FieldGroup>
                    </ModalSection>

                    <ModalSection title="Security Operations">
                        <FieldGroup label="Security Group / Firewall Rules">
                            <input className={modalInputClass} value={formData.firewallRules || ''} onChange={e => setFormData({ ...formData, firewallRules: e.target.value })} />
                        </FieldGroup>
                        <FieldGroup label="SSH Key Name">
                            <input className={modalInputClass} value={formData.keyName || ''} onChange={e => setFormData({ ...formData, keyName: e.target.value })} />
                        </FieldGroup>
                    </ModalSection>

                    <ModalSection title="Software Stack">
                        <FieldGroup label="Web Server">
                            <input className={modalInputClass} value={formData.softwareStack?.webServer || ''} onChange={e => setFormData({ ...formData, softwareStack: { ...formData.softwareStack, webServer: e.target.value } })} />
                        </FieldGroup>
                        <FieldGroup label="Runtime (PHP / Node / etc)">
                            <input className={modalInputClass} value={formData.softwareStack?.php || ''} onChange={e => setFormData({ ...formData, softwareStack: { ...formData.softwareStack, php: e.target.value } })} />
                        </FieldGroup>
                        <div className="col-span-2">
                            <FieldGroup label="Database Engine">
                                <input className={modalInputClass} value={formData.softwareStack?.database || ''} onChange={e => setFormData({ ...formData, softwareStack: { ...formData.softwareStack, database: e.target.value } })} />
                            </FieldGroup>
                        </div>
                    </ModalSection>
                </div>
            </div>
        </EntityEditorModal>
    );
}
