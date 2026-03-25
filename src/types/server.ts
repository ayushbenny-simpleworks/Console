import type { ServerStatus } from '@/components/servers/StatusBadge';

export interface ServerType {
    id: string;
    name: string;
    os: string;
    status: ServerStatus;
    type: 'Production' | 'Staging' | 'Development';
    cloudProvider: 'AWS' | 'GCP';
    region: string;
    instanceType: string;
    cpu: number;
    memory: number;
    privateIp: string;
    publicIp?: string;
    port: number;
    subnet: string;
    lbAddress?: string;
    lbName?: string;
    rootDrive: string;
    otherDrive?: string;
    firewallRules: string;
    keyName: string;
    monitoringEnabled: boolean;
    backupPolicy: string;
    softwareStack: {
        php?: string;
        database?: string;
        webServer?: string;
    };
}
