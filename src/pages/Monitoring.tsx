import { useState } from 'react';
import { RefreshCw, Search, Download, RotateCcw, Plus, Activity, Server, AlertCircle, Building, Globe } from 'lucide-react';
import type { MonitoringUrl } from '@/types/monitoring';
import { StatCard } from '@/components/monitoring/StatCard';
import { MonitoringTable } from '@/components/monitoring/MonitoringTable';
import { MonitoringEditorModal } from '@/components/monitoring/MonitoringEditorModal';
import { CustomerGroupsTable } from '@/components/customers/CustomerGroupsTable';
import { CustomerGroupEditorModal } from '@/components/customers/CustomerGroupEditorModal';
import type { CustomerGroup } from '@/types/customerGroup';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const initialUrls: MonitoringUrl[] = [
    { id: 'mon-001', url: 'https://api.acme.com/v1/health', region: 'us-east-1', environment: 'Production', sslGroup: 'acme-wildcard', probeType: 'HTTP', serverName: 'api-gateway', serverIp: '192.168.1.10', responseTimeThreshold: '500ms', customerGroup: 'Acme Corp' },
    { id: 'mon-002', url: 'https://auth.internal.net', region: 'eu-west-1', environment: 'Non-Production', sslGroup: 'internal-ca', probeType: 'TCP', serverName: 'auth-server-stage', serverIp: '10.0.0.5', responseTimeThreshold: '200ms', customerGroup: 'Internal' },
    { id: 'mon-003', url: 'https://payments.secure.app', region: 'us-west-2', environment: 'Production', sslGroup: 'EV-certs-prod', probeType: 'Auto-detect', serverName: 'payment-lb', serverIp: '34.55.100.2', responseTimeThreshold: '1000ms', customerGroup: 'Finance' },
    { id: 'mon-004', url: '10.50.2.1:9092', region: 'on-prem-dc1', environment: 'On-Premises', sslGroup: 'None', probeType: 'TCP', serverName: 'kafka-broker-1', serverIp: '10.50.2.1', responseTimeThreshold: '100ms', customerGroup: 'Data Team' },
];

const initialCustomers: CustomerGroup[] = [
    {
        id: 'cg-001',
        customer: 'ABANS',
        workingHours: '9:00 AM - 7:00 PM',
        region: 'Mumbai',
        status: 'Active',
        teamHead: 'Prabhakar Kolanu',
        technicalArchitect: 'Pratik Tambekar',
        scrumMaster: 'Rohit Ratnaparkhi',
        developer1: 'Umesh',
        developer2: '',
        ba: 'Sachin',
        infraSupport1: 'Dhiraj',
        infraSupport2: 'Abhish',
        apiVersion: 'Mautic 4.4.9',
        v3: '',
        os: 'CentOS 7',
        php: '7.4',
        database: '5.7',
        webServer: '2.4',
        nodeJs: '14.21.3',
        urls: [
            'https://abanspreprodportal.simplecrmondemand.com',
            'https://abanspreprodcrm.simplecrmondemand.com',
            'https://abansmarketing.simplecrmondemand.com'
        ]
    }
];

export default function Monitoring() {
    const [urls, setUrls] = useState<MonitoringUrl[]>(initialUrls);
    const [customers, setCustomers] = useState<CustomerGroup[]>(initialCustomers);
    const [search, setSearch] = useState('');
    const [activeTab, setActiveTab] = useState<'urls' | 'customers'>('urls');
    const [editorModalOpen, setEditorModalOpen] = useState(false);
    const [editingUrl, setEditingUrl] = useState<MonitoringUrl | null>(null);

    const [customerEditorOpen, setCustomerEditorOpen] = useState(false);
    const [editingCustomer, setEditingCustomer] = useState<CustomerGroup | null>(null);

    const filteredUrls = urls.filter(u =>
        u.url.toLowerCase().includes(search.toLowerCase()) ||
        u.serverName.toLowerCase().includes(search.toLowerCase()) ||
        u.region.toLowerCase().includes(search.toLowerCase())
    );

    const filteredCustomers = customers.filter(c =>
        c.customer.toLowerCase().includes(search.toLowerCase()) ||
        c.teamHead.toLowerCase().includes(search.toLowerCase())
    );

    const handleDeleteUrl = (id: string) => {
        setUrls(prev => prev.filter(u => u.id !== id));
    };

    const handleSaveUrl = (savedUrl: MonitoringUrl) => {
        setUrls(prev => {
            const existing = prev.find(u => u.id === savedUrl.id);
            if (existing) {
                return prev.map(u => u.id === savedUrl.id ? savedUrl : u);
            }
            return [savedUrl, ...prev];
        });
    };

    const openAddUrl = () => {
        setEditingUrl(null);
        setEditorModalOpen(true);
    };

    const openEditUrl = (url: MonitoringUrl) => {
        setEditingUrl(url);
        setEditorModalOpen(true);
    };

    const handleDeleteCustomer = (id: string) => {
        setCustomers(prev => prev.filter(c => c.id !== id));
    };

    const handleSaveCustomer = (savedCustomer: CustomerGroup) => {
        setCustomers(prev => {
            const existing = prev.find(c => c.id === savedCustomer.id);
            if (existing) {
                return prev.map(c => c.id === savedCustomer.id ? savedCustomer : c);
            }
            return [savedCustomer, ...prev];
        });
    };

    const openAddCustomer = () => {
        setEditingCustomer(null);
        setCustomerEditorOpen(true);
    };

    const openEditCustomer = (group: CustomerGroup) => {
        setEditingCustomer(group);
        setCustomerEditorOpen(true);
    };

    return (
        <div className="space-y-6 max-w-[1600px] mx-auto h-[calc(100vh-[120px])] flex flex-col">
            {/* Top Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Monitoring Inventory</h1>
                    <p className="text-muted-foreground text-sm mt-1">Manage global endpoint monitoring, SSL health, and deep probes.</p>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-xs text-muted-foreground font-medium">Last Sync: 2m ago</span>
                    <button className="bg-accent/50 border border-border hover:bg-accent text-foreground font-medium px-4 py-2 rounded-md transition-colors flex items-center justify-center gap-2 text-sm shadow-sm">
                        <RefreshCw className="w-3.5 h-3.5" />
                        Sync to Grafana
                    </button>
                </div>
            </div>

            {/* Stats Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 flex-shrink-0">
                <StatCard title="Total URLs" value="1,245" icon={<Globe className="w-5 h-5" />} delay={0} />
                <StatCard title="Production" value="890" icon={<Activity className="w-5 h-5 text-emerald-500" />} delay={0.05} />
                <StatCard title="Non-Production" value="312" icon={<AlertCircle className="w-5 h-5 text-blue-500" />} delay={0.1} />
                <StatCard title="On-Premises" value="43" icon={<Building className="w-5 h-5 text-amber-500" />} delay={0.15} />
                <StatCard title="Total Servers" value="156" icon={<Server className="w-5 h-5 text-indigo-500" />} delay={0.2} />
            </div>

            {/* Action Bar & Tabs */}
            <div className="flex flex-col xl:flex-row gap-4 items-center justify-between flex-shrink-0">

                {/* Tabs */}
                <div className="flex items-center gap-1 p-1 bg-accent/50 rounded-lg w-full xl:w-auto border border-border">
                    {(['urls', 'customers'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={cn(
                                'relative px-5 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors flex-1 xl:flex-none text-center',
                                activeTab === tab ? 'text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                            )}
                        >
                            {activeTab === tab && (
                                <motion.div
                                    layoutId="monitoring-tab"
                                    className="absolute inset-0 bg-background border border-border shadow-sm rounded-md"
                                    initial={false}
                                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10 capitalize">{tab === 'urls' ? 'URLs' : 'Customer Groups'}</span>
                        </button>
                    ))}
                </div>

                {/* Action Bar */}
                <div className="flex w-full xl:w-auto items-center gap-2 flex-1 xl:flex-none">
                    <div className="relative w-full xl:w-64 bg-card border border-border rounded-lg shadow-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search by URL, server..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-transparent border-none pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-0 transition-colors"
                        />
                    </div>

                    <button className="hidden sm:flex items-center gap-2 px-3 py-2 text-sm font-medium border border-border rounded-lg bg-card hover:bg-accent text-muted-foreground hover:text-foreground transition-colors shadow-sm focus:outline-none">
                        <Download className="w-4 h-4" /> Export CSV
                    </button>

                    <button className="hidden sm:flex items-center gap-2 px-3 py-2 text-sm font-medium border border-border rounded-lg bg-card hover:bg-accent text-muted-foreground hover:text-foreground transition-colors shadow-sm focus:outline-none">
                        <RotateCcw className="w-4 h-4" /> Restore
                    </button>

                    {activeTab === 'urls' ? (
                        <button onClick={openAddUrl} className="flex items-center gap-2 px-3 py-2 text-sm font-medium border border-indigo-600/20 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors shadow-sm focus:outline-none">
                            <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Add URL</span>
                        </button>
                    ) : (
                        <button onClick={openAddCustomer} className="flex items-center gap-2 px-3 py-2 text-sm font-medium border border-indigo-600/20 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors shadow-sm focus:outline-none">
                            <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Add Customer Group</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Main Table */}
            {activeTab === 'urls' ? (
                <MonitoringTable
                    urls={filteredUrls}
                    onEdit={openEditUrl}
                    onDelete={handleDeleteUrl}
                />
            ) : (
                <CustomerGroupsTable
                    customers={filteredCustomers}
                    onEdit={openEditCustomer}
                    onDelete={handleDeleteCustomer}
                />
            )}

            <MonitoringEditorModal
                isOpen={editorModalOpen}
                onClose={() => setEditorModalOpen(false)}
                url={editingUrl}
                onSave={handleSaveUrl}
            />

            <CustomerGroupEditorModal
                isOpen={customerEditorOpen}
                onClose={() => setCustomerEditorOpen(false)}
                group={editingCustomer}
                onSave={handleSaveCustomer}
            />
        </div>
    );
}
