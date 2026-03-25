import { useState, useEffect } from 'react';
import { Users, ArrowRight } from 'lucide-react';
import type { CustomerGroup } from '@/types/customerGroup';
import { EntityEditorModal, ModalSection, FieldGroup, modalInputClass } from '@/components/ui/EntityEditorModal';
import { cn } from '@/lib/utils';
import { toast } from '@/store/toast';

interface CustomerGroupEditorModalProps {
    isOpen: boolean;
    onClose: () => void;
    group: CustomerGroup | null;
    onSave: (group: CustomerGroup) => void;
}

export function CustomerGroupEditorModal({ isOpen, onClose, group, onSave }: CustomerGroupEditorModalProps) {
    const isEdit = !!group;
    const [formData, setFormData] = useState<Partial<CustomerGroup>>({});

    useEffect(() => {
        if (group) {
            setFormData(group);
        } else {
            setFormData({
                customer: '',
                workingHours: '9:00 AM - 7:00 PM',
                region: 'Global',
                status: 'Active',
                teamHead: '',
                technicalArchitect: '',
                scrumMaster: '',
                developer1: '',
                developer2: '',
                ba: '',
                infraSupport1: '',
                infraSupport2: '',
                apiVersion: '',
                v3: '',
                os: '',
                php: '',
                database: '',
                webServer: '',
                nodeJs: '',
                urls: []
            });
        }
    }, [group, isOpen]);

    const handleSubmit = () => {
        if (!formData.customer) {
            toast.error('Validation Error', 'Customer Name is required.');
            return;
        }

        const savedGroup: CustomerGroup = {
            ...(formData as CustomerGroup),
            id: isEdit ? group!.id : `cg-${Math.random().toString(36).substr(2, 9)}`
        };

        onSave(savedGroup);
        toast.success(isEdit ? 'Group Updated' : 'Group Added', `${savedGroup.customer} has been successfully saved.`);
        onClose();
    };

    return (
        <EntityEditorModal
            isOpen={isOpen}
            onClose={onClose}
            title={isEdit ? 'Edit Customer Group' : 'Add Customer Group'}
            subtitle={isEdit ? formData.customer : 'Configure a new organizational project entity.'}
            icon={<Users className="w-6 h-6" />}
            footer={
                <>
                    <button onClick={onClose} className="px-5 py-2.5 text-sm font-medium border border-border rounded-lg hover:bg-accent transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleSubmit} className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors flex items-center gap-2 shadow-sm">
                        {isEdit ? 'Save Changes' : 'Create Group'} <ArrowRight className="w-4 h-4" />
                    </button>
                </>
            }
        >
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
                <div className="space-y-6">
                    <ModalSection title="Basic Information" columns={1}>
                        <div className="grid grid-cols-2 gap-4">
                            <FieldGroup label="Customer" required>
                                <input className={modalInputClass} value={formData.customer || ''} onChange={e => setFormData({ ...formData, customer: e.target.value })} placeholder="e.g. ABANS" />
                            </FieldGroup>
                            <FieldGroup label="Region">
                                <input className={modalInputClass} value={formData.region || ''} onChange={e => setFormData({ ...formData, region: e.target.value })} placeholder="e.g. Mumbai" />
                            </FieldGroup>
                            <FieldGroup label="Client Working Hours in IST">
                                <input className={modalInputClass} value={formData.workingHours || ''} onChange={e => setFormData({ ...formData, workingHours: e.target.value })} />
                            </FieldGroup>
                            <FieldGroup label="Status">
                                <select className={modalInputClass} value={formData.status || 'Active'} onChange={e => setFormData({ ...formData, status: e.target.value as any })}>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Pending">Pending</option>
                                </select>
                            </FieldGroup>
                        </div>
                    </ModalSection>

                    <ModalSection title="Team & Ownership">
                        <FieldGroup label="Team Head">
                            <input className={modalInputClass} value={formData.teamHead || ''} onChange={e => setFormData({ ...formData, teamHead: e.target.value })} />
                        </FieldGroup>
                        <FieldGroup label="Technical Architect">
                            <input className={modalInputClass} value={formData.technicalArchitect || ''} onChange={e => setFormData({ ...formData, technicalArchitect: e.target.value })} />
                        </FieldGroup>
                        <FieldGroup label="Scrum Master / Project Lead">
                            <input className={modalInputClass} value={formData.scrumMaster || ''} onChange={e => setFormData({ ...formData, scrumMaster: e.target.value })} />
                        </FieldGroup>
                        <FieldGroup label="BA / CXS">
                            <input className={modalInputClass} value={formData.ba || ''} onChange={e => setFormData({ ...formData, ba: e.target.value })} />
                        </FieldGroup>
                        <div className="grid grid-cols-2 gap-4 col-span-1 md:col-span-2 border-t border-border pt-4 mt-2">
                            <FieldGroup label="Developer - 1">
                                <input className={modalInputClass} value={formData.developer1 || ''} onChange={e => setFormData({ ...formData, developer1: e.target.value })} />
                            </FieldGroup>
                            <FieldGroup label="Developer - 2">
                                <input className={modalInputClass} value={formData.developer2 || ''} onChange={e => setFormData({ ...formData, developer2: e.target.value })} />
                            </FieldGroup>
                            <FieldGroup label="Infra Support - 1">
                                <input className={modalInputClass} value={formData.infraSupport1 || ''} onChange={e => setFormData({ ...formData, infraSupport1: e.target.value })} />
                            </FieldGroup>
                            <FieldGroup label="Infra Support - 2">
                                <input className={modalInputClass} value={formData.infraSupport2 || ''} onChange={e => setFormData({ ...formData, infraSupport2: e.target.value })} />
                            </FieldGroup>
                        </div>
                    </ModalSection>
                </div>

                <div className="space-y-6">
                    <ModalSection title="Technical Stack">
                        <FieldGroup label="API Version">
                            <input className={modalInputClass} value={formData.apiVersion || ''} onChange={e => setFormData({ ...formData, apiVersion: e.target.value })} placeholder="e.g. Mautic 4.4.9" />
                        </FieldGroup>
                        <FieldGroup label="V3">
                            <input className={modalInputClass} value={formData.v3 || ''} onChange={e => setFormData({ ...formData, v3: e.target.value })} />
                        </FieldGroup>
                        <FieldGroup label="OS">
                            <input className={modalInputClass} value={formData.os || ''} onChange={e => setFormData({ ...formData, os: e.target.value })} placeholder="e.g. CentOS 7" />
                        </FieldGroup>
                        <FieldGroup label="PHP">
                            <input className={modalInputClass} value={formData.php || ''} onChange={e => setFormData({ ...formData, php: e.target.value })} placeholder="e.g. 7.4" />
                        </FieldGroup>
                        <FieldGroup label="MySQL / MSSQL / MongoDB">
                            <input className={modalInputClass} value={formData.database || ''} onChange={e => setFormData({ ...formData, database: e.target.value })} placeholder="e.g. 5.7" />
                        </FieldGroup>
                        <FieldGroup label="Apache / Nginx">
                            <input className={modalInputClass} value={formData.webServer || ''} onChange={e => setFormData({ ...formData, webServer: e.target.value })} placeholder="e.g. 2.4" />
                        </FieldGroup>
                        <FieldGroup label="NodeJS">
                            <input className={modalInputClass} value={formData.nodeJs || ''} onChange={e => setFormData({ ...formData, nodeJs: e.target.value })} placeholder="e.g. 14.21.3" />
                        </FieldGroup>
                    </ModalSection>

                    <ModalSection title="URLs Configuration" columns={1}>
                        <FieldGroup label={`Customer Endpoints (${formData.urls?.length || 0})`}>
                            <textarea
                                className={cn(modalInputClass, "min-h-[160px] resize-y font-mono whitespace-nowrap overflow-x-auto leading-relaxed")}
                                value={formData.urls?.join('\n') || ''}
                                onChange={e => setFormData({ ...formData, urls: e.target.value.split('\n').filter(u => u.trim() !== '') })}
                                placeholder={"https://example.com/site-1\nhttps://example.com/site-2"}
                            />
                            <p className="text-[11px] text-muted-foreground mt-2 px-1">
                                Enter one URL per line. Blank lines are automatically removed.
                            </p>
                        </FieldGroup>
                    </ModalSection>
                </div>
            </div>
        </EntityEditorModal>
    );
}
