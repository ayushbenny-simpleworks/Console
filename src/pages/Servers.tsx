import { useState } from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import type { ServerType } from '@/types/server';
import type { ServerStatus } from '@/components/servers/StatusBadge';
import { ServerTable } from '@/components/servers/ServerTable';
import { ServerTabs } from '@/components/servers/ServerTabs';
import type { TabValue } from '@/components/servers/ServerTabs';
import { ServerEditorModal } from '@/components/servers/ServerEditorModal';

const initialServers: ServerType[] = [
    {
        id: 'srv-001', name: 'api-gateway-us-east', status: 'running', type: 'Production', region: 'us-east-1', cloudProvider: 'AWS',
        instanceType: 't3.xlarge', cpu: 45, memory: 60, privateIp: '192.168.1.101', publicIp: '54.21.10.99', port: 443,
        subnet: 'subnet-0abc123', rootDrive: '100GB NVMe', firewallRules: 'sg-api-prod',
        keyName: 'prod-key-us', monitoringEnabled: true, backupPolicy: 'Daily (7 days retention)',
        os: 'Ubuntu 22.04 LTS', softwareStack: { webServer: 'Nginx 1.24' }
    },
    {
        id: 'srv-002', name: 'auth-service-eu', status: 'running', type: 'Production', region: 'eu-west-1', cloudProvider: 'AWS',
        instanceType: 't3.large', cpu: 22, memory: 35, privateIp: '192.168.2.14', port: 8080,
        subnet: 'subnet-0def456', rootDrive: '50GB SSD', firewallRules: 'sg-auth-prod',
        keyName: 'prod-key-eu', monitoringEnabled: true, backupPolicy: 'Daily (30 days retention)',
        os: 'Debian 12', softwareStack: { webServer: 'Node.js 20' }
    },
    {
        id: 'srv-003', name: 'db-replica-1', status: 'error', type: 'Production', region: 'us-east-1', cloudProvider: 'AWS',
        instanceType: 'r6g.2xlarge', cpu: 98, memory: 85, privateIp: '10.0.0.5', port: 5432,
        subnet: 'subnet-0abc123', rootDrive: '50GB SSD', otherDrive: '1TB Provisional IOPS', firewallRules: 'sg-db-prod',
        keyName: 'prod-key-us', monitoringEnabled: true, backupPolicy: 'Continuous (Point-in-time)',
        os: 'Amazon Linux 2023', softwareStack: { database: 'PostgreSQL 15.4' }
    },
    {
        id: 'srv-004', name: 'worker-node-alpha', status: 'stopped', type: 'Staging', region: 'ap-northeast-2', cloudProvider: 'AWS',
        instanceType: 'c6g.large', cpu: 0, memory: 0, privateIp: '172.16.0.4', port: 22,
        subnet: 'subnet-0ghi789', rootDrive: '20GB SSD', firewallRules: 'sg-worker-stage',
        keyName: 'stage-key-ap', monitoringEnabled: false, backupPolicy: 'None',
        os: 'Ubuntu 22.04 LTS', softwareStack: { webServer: 'Python 3.11' }
    },
    {
        id: 'srv-005', name: 'payment-processor', status: 'running', type: 'Production', region: 'us-west-2', cloudProvider: 'GCP',
        instanceType: 'c2-standard-4', cpu: 12, memory: 40, privateIp: '10.128.0.2', publicIp: '34.65.110.12', port: 8443, lbAddress: '34.65.200.100', lbName: 'ext-lb-payments',
        subnet: 'default', rootDrive: '50GB NVMe', firewallRules: 'fw-pay-prod',
        keyName: 'gcp-prod-key', monitoringEnabled: true, backupPolicy: 'Hourly (3 days retention)',
        os: 'Ubuntu 20.04 LTS', softwareStack: { webServer: 'Java 17 / Spring Boot' }
    },
    {
        id: 'srv-006', name: 'search-indexer', status: 'starting', type: 'Development', region: 'europe-west4-a', cloudProvider: 'GCP',
        instanceType: 'e2-medium', cpu: 80, memory: 55, privateIp: '10.164.0.3', port: 9200,
        subnet: 'default', rootDrive: '200GB SSD', firewallRules: 'fw-dev-internal',
        keyName: 'dev-key-eu', monitoringEnabled: false, backupPolicy: 'Weekly',
        os: 'Debian 12', softwareStack: { database: 'Elasticsearch 8.10' }
    },
];

export default function Servers() {
    const [servers, setServers] = useState<ServerType[]>(initialServers);
    const [search, setSearch] = useState('');
    const [activeTab, setActiveTab] = useState<TabValue>('aws-prod');
    const [editorModalOpen, setEditorModalOpen] = useState(false);
    const [editingServer, setEditingServer] = useState<ServerType | null>(null);

    const handleStatusChange = (id: string, newStatus: ServerStatus) => {
        setServers(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
    };

    const filteredServers = servers.filter(s => {
        // 1. Filter by Tab
        if (activeTab === 'aws-prod') {
            if (s.cloudProvider !== 'AWS' || s.type !== 'Production') return false;
        } else if (activeTab === 'aws-nonprod') {
            if (s.cloudProvider !== 'AWS' || s.type === 'Production') return false;
        } else if (activeTab === 'gcp-prod') {
            if (s.cloudProvider !== 'GCP' || s.type !== 'Production') return false;
        } else if (activeTab === 'gcp-nonprod') {
            if (s.cloudProvider !== 'GCP' || s.type === 'Production') return false;
        }

        // 2. Filter by Search Query
        if (search.trim()) {
            const q = search.toLowerCase();
            const matchesSearch = s.name.toLowerCase().includes(q) ||
                s.privateIp.includes(q) ||
                (s.publicIp && s.publicIp.includes(q));
            if (!matchesSearch) return false;
        }

        return true;
    });

    const handleSaveServer = (savedServer: ServerType) => {
        setServers(prev => {
            const existing = prev.find(s => s.id === savedServer.id);
            if (existing) {
                return prev.map(s => s.id === savedServer.id ? savedServer : s);
            }
            return [savedServer, ...prev];
        });
    };

    const openAddServer = () => {
        setEditingServer(null);
        setEditorModalOpen(true);
    };

    const openEditServer = (server: ServerType) => {
        setEditingServer(server);
        setEditorModalOpen(true);
    };

    return (
        <div className="space-y-6 max-w-[1600px] mx-auto h-[calc(100vh-[120px])] flex flex-col">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Servers Management</h1>
                    <p className="text-muted-foreground text-sm mt-1">Provision and govern infrastructure across clouds.</p>
                </div>
                <button
                    onClick={openAddServer}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-md transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                    <Plus className="w-4 h-4" />
                    Add Server
                </button>
            </div>

            {/* Tabs and Toolbar Row */}
            <div className="flex flex-col xl:flex-row gap-4 items-center justify-between flex-shrink-0">
                <div className="w-full xl:w-1/2">
                    <ServerTabs activeTab={activeTab} onTabChange={setActiveTab} />
                </div>

                <div className="flex w-full xl:w-auto items-center gap-3 bg-card p-1.5 rounded-lg border border-border flex-1 xl:flex-none">
                    <div className="relative w-full xl:w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search by name or IP..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-transparent border-none pl-9 pr-4 py-1.5 text-sm focus:outline-none focus:ring-0 transition-colors"
                        />
                    </div>
                    <div className="hidden sm:block w-px h-6 bg-border mx-1"></div>
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-foreground text-muted-foreground rounded-md transition-colors w-auto">
                        <Filter className="w-4 h-4" />
                        <span className="hidden sm:inline">Filter</span>
                    </button>
                </div>
            </div>

            {/* Reusable Server Table */}
            <ServerTable
                servers={filteredServers}
                onRowClick={openEditServer}
                onStatusChange={handleStatusChange}
            />

            <ServerEditorModal
                isOpen={editorModalOpen}
                onClose={() => setEditorModalOpen(false)}
                server={editingServer}
                onSave={handleSaveServer}
            />
        </div>
    );
}
