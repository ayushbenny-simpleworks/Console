import { useState } from 'react';
import { RefreshCw, Search, Download, RotateCcw, Plus, Activity, Server, AlertCircle, Building, FileCode } from 'lucide-react';
import type { MonitoringUrl } from '@/types/monitoring';
import { StatCard } from '@/components/monitoring/StatCard';
import { MonitoringTable } from '@/components/monitoring/MonitoringTable';
import { MonitoringEditorModal } from '@/components/monitoring/MonitoringEditorModal';

const mockPhpUrls: MonitoringUrl[] = [
    { id: 'php-001', url: 'https://app.php-legacy.com', region: 'eu-west-1', environment: 'Production', sslGroup: 'legacy-certs', probeType: 'HTTP', serverName: 'php-worker-1', serverIp: '10.2.0.10', responseTimeThreshold: '2000ms', customerGroup: 'Legacy', isActive: true },
    { id: 'php-002', url: 'https://api.php-v2.com', region: 'us-east-1', environment: 'Non-Production', sslGroup: 'v2-certs', probeType: 'TCP', serverName: 'php-worker-2', serverIp: '10.2.0.11', responseTimeThreshold: '1000ms', customerGroup: 'Admin', isActive: false },
];

export default function PhpUrls() {
    const [urls, setUrls] = useState<MonitoringUrl[]>(mockPhpUrls);
    const [search, setSearch] = useState('');

    // Modal state
    const [editorModalOpen, setEditorModalOpen] = useState(false);
    const [editingUrl, setEditingUrl] = useState<MonitoringUrl | null>(null);

    const filteredUrls = urls.filter(u =>
        u.url.toLowerCase().includes(search.toLowerCase()) ||
        u.serverName.toLowerCase().includes(search.toLowerCase()) ||
        u.region.toLowerCase().includes(search.toLowerCase())
    );

    const handleToggleActive = (id: string, active: boolean) => {
        setUrls(prev => prev.map(u => u.id === id ? { ...u, isActive: active } : u));
    };

    const handleDelete = (id: string) => {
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

    return (
        <div className="space-y-6 max-w-[1600px] mx-auto h-[calc(100vh-[120px])] flex flex-col">
            {/* Top Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">PHP URLs Manager</h1>
                    <p className="text-muted-foreground text-sm mt-1">Manage, monitor, and configure PHP-specific legacy and modern endpoints.</p>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-xs text-muted-foreground font-medium">Auto-sync: Enabled</span>
                    <button className="bg-accent/50 border border-border hover:bg-accent text-foreground font-medium px-4 py-2 rounded-md transition-colors flex items-center justify-center gap-2 text-sm shadow-sm">
                        <RefreshCw className="w-3.5 h-3.5" />
                        Sync Registry
                    </button>
                </div>
            </div>

            {/* Stats Cards Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 flex-shrink-0">
                <StatCard title="PHP URLs" value={urls.length.toString()} icon={<FileCode className="w-5 h-5" />} delay={0} />
                <StatCard title="Production" value={urls.filter(u => u.environment === 'Production').length.toString()} icon={<Activity className="w-5 h-5 text-emerald-500" />} delay={0.05} />
                <StatCard title="Non-Production" value={urls.filter(u => u.environment === 'Non-Production').length.toString()} icon={<AlertCircle className="w-5 h-5 text-blue-500" />} delay={0.1} />
                <StatCard title="PHP Servers" value={urls.length.toString()} icon={<Server className="w-5 h-5 text-indigo-500" />} delay={0.15} />
            </div>

            {/* Action Bar */}
            <div className="flex flex-col xl:flex-row gap-4 items-center justify-between flex-shrink-0">
                {/* Search */}
                <div className="relative w-full xl:w-72 bg-card border border-border rounded-lg shadow-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search PHP endpoints..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-transparent border-none pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-0 transition-colors"
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex w-full xl:w-auto items-center gap-2 flex-1 xl:flex-none justify-end">
                    <button className="hidden sm:flex items-center gap-2 px-3 py-2 text-sm font-medium border border-border rounded-lg bg-card hover:bg-accent text-muted-foreground hover:text-foreground transition-colors shadow-sm focus:outline-none">
                        <Download className="w-4 h-4" /> Export CSV
                    </button>

                    <button className="hidden sm:flex items-center gap-2 px-3 py-2 text-sm font-medium border border-border rounded-lg bg-card hover:bg-accent text-muted-foreground hover:text-foreground transition-colors shadow-sm focus:outline-none">
                        <RotateCcw className="w-4 h-4" /> Restore
                    </button>

                    <button onClick={openAddUrl} className="flex items-center gap-2 px-3 py-2 text-sm font-medium border border-indigo-600/20 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors shadow-sm focus:outline-none">
                        <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Add PHP URL</span>
                    </button>
                </div>
            </div>

            {/* Main Table */}
            <MonitoringTable
                urls={filteredUrls}
                onEdit={openEditUrl}
                onDelete={handleDelete}
                onToggleActive={handleToggleActive}
            />

            <MonitoringEditorModal
                isOpen={editorModalOpen}
                onClose={() => setEditorModalOpen(false)}
                url={editingUrl}
                onSave={handleSaveUrl}
            />
        </div>
    );
}
