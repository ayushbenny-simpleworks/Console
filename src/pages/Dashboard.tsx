import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    AlertTriangle,
    AlertCircle,
    AlertOctagon,
    Server,
    Globe,
    FileCode,
    Users,
    Activity,
    Terminal,
    RefreshCw,
    Plus,
    ArrowRight,
    MapPin,
    Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Dashboard() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-[1600px] mx-auto space-y-6 pb-12"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Command Center</h1>
                    <p className="text-muted-foreground text-sm">Operational insights, active alerts, and quick actions.</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="flex items-center gap-2 text-xs font-medium text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-md">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        System Monitoring Active
                    </span>
                </div>
            </div>

            {/* 1. Alerts Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-5 hover:bg-destructive/10 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-semibold text-destructive uppercase tracking-wider mb-1">Critical Alerts</p>
                            <h2 className="text-4xl font-bold text-destructive">12</h2>
                        </div>
                        <div className="p-3 bg-card rounded-xl border border-destructive/20 shadow-sm group-hover:scale-110 transition-transform">
                            <AlertOctagon className="w-6 h-6 text-destructive" />
                        </div>
                    </div>
                </div>

                <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-5 hover:bg-amber-500/10 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-semibold text-amber-500 uppercase tracking-wider mb-1">High Priority</p>
                            <h2 className="text-4xl font-bold text-amber-500">24</h2>
                        </div>
                        <div className="p-3 bg-card rounded-xl border border-amber-500/20 shadow-sm group-hover:scale-110 transition-transform">
                            <AlertTriangle className="w-6 h-6 text-amber-500" />
                        </div>
                    </div>
                </div>

                <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-5 hover:bg-blue-500/10 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-semibold text-blue-500 uppercase tracking-wider mb-1">Warnings</p>
                            <h2 className="text-4xl font-bold text-blue-500">56</h2>
                        </div>
                        <div className="p-3 bg-card rounded-xl border border-blue-500/20 shadow-sm group-hover:scale-110 transition-transform">
                            <AlertCircle className="w-6 h-6 text-blue-500" />
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. System Health Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <HealthCard
                    title="Servers"
                    icon={Server}
                    total={1248}
                    healthy={1200}
                    healthyLabel="Running"
                    issueLabel="Stopped/Error"
                    color="indigo"
                />
                <HealthCard
                    title="Monitoring URLs"
                    icon={Globe}
                    total={462}
                    healthy={450}
                    healthyLabel="Healthy"
                    issueLabel="Failing"
                    color="emerald"
                />
                <HealthCard
                    title="PHP URLs"
                    icon={FileCode}
                    total={215}
                    healthy={200}
                    healthyLabel="Active"
                    issueLabel="Disabled"
                    color="blue"
                />
                <HealthCard
                    title="Customer Groups"
                    icon={Users}
                    total={85}
                    healthy={78}
                    healthyLabel="No Issues"
                    issueLabel="Impacted"
                    color="amber"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* 3. Top Issues Panel */}
                    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-border bg-accent/30 flex justify-between items-center">
                            <h2 className="text-sm font-semibold flex items-center gap-2">
                                <Activity className="w-4 h-4 text-destructive" /> Top Issues
                            </h2>
                            <button className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">
                                View all <ArrowRight className="w-3 h-3" />
                            </button>
                        </div>
                        <div className="divide-y divide-border">
                            <IssueRow name="aws-prod-worker-04" type="Server" issue="CPU pinned at 99% for 15m" severity="Critical" time="2m ago" />
                            <IssueRow name="https://api.php-v2.com" type="PHP URL" issue="HTTP 502 Bad Gateway" severity="Critical" time="5m ago" />
                            <IssueRow name="gcp-db-cluster-main" type="Server" issue="Memory usage > 90%" severity="High" time="12m ago" />
                            <IssueRow name="https://abanspreprodportal.com" type="URL" issue="Response time > 2000ms" severity="Warning" time="18m ago" />
                        </div>
                    </div>

                    {/* 4. Customer Impact Overview */}
                    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-border bg-accent/30 flex justify-between items-center">
                            <h2 className="text-sm font-semibold flex items-center gap-2">
                                <Users className="w-4 h-4 text-amber-500" /> Customer Impact
                            </h2>
                        </div>
                        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-accent/40 rounded-lg p-4 border border-border">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-semibold text-foreground">ABANS</h3>
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-destructive/10 text-destructive border border-destructive/20 uppercase tracking-wide">Impacted</span>
                                </div>
                                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-3">
                                    <Globe className="w-4 h-4" /> 2 URLs failing
                                </p>
                                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                                    <Clock className="w-4 h-4" /> Ongoing for 15m
                                </p>
                            </div>
                            <div className="bg-accent/40 rounded-lg p-4 border border-border">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-semibold text-foreground">GlobalTech</h3>
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase tracking-wide">Degraded</span>
                                </div>
                                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-3">
                                    <Globe className="w-4 h-4" /> 1 PHP URL timeouts
                                </p>
                                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                                    <Clock className="w-4 h-4" /> Ongoing for 42m
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* 6. Quick Actions Panel */}
                    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden p-5">
                        <h2 className="text-sm font-semibold mb-4 text-muted-foreground">Quick Actions</h2>
                        <div className="grid grid-cols-2 gap-3">
                            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-border bg-accent/30 hover:bg-accent hover:border-muted-foreground/50 transition-all focus:outline-none">
                                <Plus className="w-5 h-5 text-indigo-400" />
                                <span className="text-xs font-medium">Add Server</span>
                            </button>
                            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-border bg-accent/30 hover:bg-accent hover:border-muted-foreground/50 transition-all focus:outline-none">
                                <Globe className="w-5 h-5 text-emerald-400" />
                                <span className="text-xs font-medium">Add URL</span>
                            </button>
                            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-border bg-accent/30 hover:bg-accent hover:border-muted-foreground/50 transition-all focus:outline-none">
                                <RefreshCw className="w-5 h-5 text-amber-400" />
                                <span className="text-xs font-medium text-center">Sync Grafana</span>
                            </button>
                            <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-destructive/20 bg-destructive/5 hover:bg-destructive/10 hover:border-destructive/40 transition-all focus:outline-none group">
                                <Terminal className="w-5 h-5 text-destructive group-hover:scale-110 transition-transform" />
                                <span className="text-xs font-medium text-destructive">Restart Node</span>
                            </button>
                        </div>
                    </div>

                    {/* 5. Recent Activity Timeline */}
                    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-border bg-accent/30">
                            <h2 className="text-sm font-semibold text-muted-foreground">Recent Activity</h2>
                        </div>
                        <div className="p-5 space-y-5">
                            <ActivityItem type="action" message="Admin restarted aws-prod-worker-04" time="10 mins ago" />
                            <ActivityItem type="success" message="Grafana dashboards synced successfully" time="24 mins ago" />
                            <ActivityItem type="change" message="Customer ABANS added to Monitoring" time="1 hr ago" />
                            <ActivityItem type="warning" message="sa-east-1 region flagged degraded" time="2 hrs ago" />
                            <ActivityItem type="change" message="Added 3 new PHP URLs for staging" time="3 hrs ago" />
                        </div>
                    </div>
                </div>
            </div>

            {/* 7. Lightweight Region Overview */}
            <h2 className="text-sm font-semibold text-muted-foreground pt-4">Regional Status</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                <RegionCard region="us-east-1" status="healthy" ping="12ms" />
                <RegionCard region="eu-west-1" status="healthy" ping="84ms" />
                <RegionCard region="ap-northeast-1" status="healthy" ping="115ms" />
                <RegionCard region="ap-southeast-2" status="warning" ping="210ms" />
                <RegionCard region="sa-east-1" status="critical" ping="180ms" />
            </div>
        </motion.div>
    );
}

function HealthCard({ title, icon: Icon, total, healthy, healthyLabel, issueLabel, color }: any) {
    const issueCount = total - healthy;
    const progress = (healthy / total) * 100;

    return (
        <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
                <Icon className={`w-4 h-4 text-${color}-500`} />
            </div>
            <div className="flex items-end gap-2 mb-3">
                <span className="text-2xl font-bold">{total}</span>
                <span className="text-xs text-muted-foreground pb-1 block">Total</span>
            </div>
            <div className="w-full h-2 bg-accent rounded-full overflow-hidden mb-2">
                <div
                    className={`h-full bg-${color}-500 rounded-full`}
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
            <div className="flex justify-between text-xs font-medium pt-1 border-t border-border mt-3">
                <span className="text-muted-foreground"><span className="text-foreground">{healthy}</span> {healthyLabel}</span>
                <span className={issueCount > 0 ? "text-amber-500" : "text-muted-foreground"}><span className={issueCount > 0 ? "text-amber-500 font-bold" : "text-foreground"}>{issueCount}</span> {issueLabel}</span>
            </div>
        </div>
    );
}

function IssueRow({ name, type, issue, severity, time }: any) {
    return (
        <div className="p-4 hover:bg-accent/30 transition-colors flex items-center justify-between group">
            <div className="flex items-start gap-4">
                <div className={cn(
                    "p-2 rounded-lg mt-0.5",
                    severity === 'Critical' ? "bg-destructive/10 text-destructive" :
                        severity === 'High' ? "bg-amber-500/10 text-amber-500" : "bg-blue-500/10 text-blue-500"
                )}>
                    {type === 'Server' ? <Server className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
                </div>
                <div>
                    <h4 className="font-semibold text-sm text-foreground group-hover:text-indigo-400 transition-colors">{name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{issue}</p>
                </div>
            </div>
            <div className="flex flex-col items-end gap-2">
                <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-bold border",
                    severity === 'Critical' ? "bg-destructive/10 text-destructive border-destructive/20" :
                        severity === 'High' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" : "bg-blue-500/10 text-blue-500 border-blue-500/20"
                )}>{severity}</span>
                <span className="text-[11px] text-muted-foreground">{time}</span>
            </div>
        </div>
    );
}

function ActivityItem({ type, message, time }: any) {
    return (
        <div className="flex gap-3 relative">
            <div className="flex flex-col items-center">
                <div className={cn(
                    "w-2 h-2 rounded-full mt-1.5 ring-4 ring-card",
                    type === 'action' ? "bg-indigo-500" :
                        type === 'success' ? "bg-emerald-500" :
                            type === 'warning' ? "bg-amber-500" : "bg-blue-500"
                )}></div>
                <div className="w-[1px] h-full bg-border mt-2 -mb-6"></div>
            </div>
            <div className="pb-1">
                <p className="text-sm font-medium text-foreground">{message}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{time}</p>
            </div>
        </div>
    );
}

function RegionCard({ region, status, ping }: any) {
    return (
        <div className={cn(
            "p-3 rounded-lg border bg-card flex flex-col gap-2 relative overflow-hidden",
            status === 'critical' ? "border-destructive/30 shadow-[0_0_15px_-3px_rgba(239,68,68,0.1)]" :
                status === 'warning' ? "border-amber-500/30 shadow-[0_0_15px_-3px_rgba(245,158,11,0.1)]" : "border-border"
        )}>
            {status !== 'healthy' && (
                <div className={cn(
                    "absolute top-0 left-0 w-full h-1",
                    status === 'critical' ? "bg-destructive" : "bg-amber-500"
                )}></div>
            )}

            <div className="flex justify-between items-start">
                <h4 className="font-semibold text-sm">{region}</h4>
                <div className="flex items-center gap-1">
                    <span className={cn(
                        "w-2 h-2 rounded-full",
                        status === 'healthy' ? "bg-emerald-500" :
                            status === 'warning' ? "bg-amber-500" : "bg-destructive"
                    )}></span>
                </div>
            </div>

            <div className="flex justify-between items-center mt-2">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5" /> Data Center
                </div>
                <span className="text-xs font-mono">{ping}</span>
            </div>
        </div>
    );
}
