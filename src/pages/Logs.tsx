import { useState } from 'react';
import { Terminal, Search, Filter, Play, Pause, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const mockLogs = [
    { id: 1, timestamp: '2026-03-23T10:30:15Z', service: 'api-gateway', level: 'info', message: 'Request processed successfully', ip: '192.168.1.10' },
    { id: 2, timestamp: '2026-03-23T10:30:18Z', service: 'auth-service', level: 'error', message: 'Failed login attempt from unseen IP', ip: '45.22.19.100' },
    { id: 3, timestamp: '2026-03-23T10:30:22Z', service: 'db-replica', level: 'warn', message: 'High memory usage detected', ip: '10.0.0.5' },
    { id: 4, timestamp: '2026-03-23T10:30:25Z', service: 'payment-processor', level: 'info', message: 'Transaction #9283 successful', ip: '192.168.4.22' },
    { id: 5, timestamp: '2026-03-23T10:30:30Z', service: 'worker-node', level: 'debug', message: 'Garbage collection cycle completed', ip: '172.16.0.4' },
];

export default function Logs() {
    const [filter, setFilter] = useState('');
    const [isPaused, setIsPaused] = useState(false);

    return (
        <div className="space-y-6 max-w-[1600px] mx-auto h-[calc(100vh-8rem)] flex flex-col">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">System Logs</h1>
                    <p className="text-muted-foreground text-sm">Real-time aggregate log stream.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setIsPaused(!isPaused)}
                        className="flex items-center gap-2 px-3 py-1.5 border border-border rounded-md text-sm font-medium hover:bg-accent transition-colors"
                    >
                        {isPaused ? <Play className="w-4 h-4 text-emerald-500" /> : <Pause className="w-4 h-4 text-amber-500" />}
                        {isPaused ? 'Resume Stream' : 'Pause Stream'}
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 border border-border rounded-md text-sm font-medium hover:bg-accent transition-colors">
                        <Download className="w-4 h-4" /> Export
                    </button>
                </div>
            </div>

            <div className="flex-1 bg-[#09090b] border border-border rounded-xl flex flex-col overflow-hidden shadow-sm font-mono text-sm relative">
                <div className="flex items-center gap-3 p-3 border-b border-[#27272a] bg-[#18181b] shrink-0">
                    <Terminal className="w-4 h-4 text-muted-foreground" />
                    <div className="flex items-center gap-2 flex-1">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Filter logs by service, message..."
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="w-full bg-[#09090b] border border-[#27272a] rounded px-8 py-1 focus:outline-none focus:border-indigo-500 text-[#fafafa] placeholder:text-[#a1a1aa]"
                            />
                        </div>
                        <button className="p-1 hover:bg-[#27272a] rounded border border-[#27272a] text-[#a1a1aa] transition-colors"><Filter className="w-3.5 h-3.5" /></button>
                    </div>
                </div>

                <div className="flex-1 overflow-auto p-4 space-y-2 text-[#a1a1aa]">
                    {mockLogs.map((log) => (
                        <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-start gap-4 hover:bg-[#27272a]/50 px-2 py-1 rounded transition-colors group"
                        >
                            <span className="shrink-0 text-[#71717a]">{log.timestamp.split('T')[1].replace('Z', '')}</span>
                            <span className={`shrink-0 w-12 font-semibold uppercase ${log.level === 'error' ? 'text-red-400' :
                                    log.level === 'warn' ? 'text-amber-400' :
                                        log.level === 'info' ? 'text-blue-400' : 'text-emerald-400'
                                }`}>{log.level}</span>
                            <span className="shrink-0 w-36 text-[#d4d4d8] truncate" title={log.service}>[{log.service}]</span>
                            <span className="flex-1 text-[#fafafa]">{log.message}</span>
                            <span className="shrink-0 text-[#71717a] opacity-0 group-hover:opacity-100 transition-opacity">{log.ip}</span>
                        </motion.div>
                    ))}
                    <div className="animate-pulse flex items-center gap-2 text-[#71717a] px-2 pt-4">
                        <span className="w-2 h-4 bg-[#6366f1]"></span> Waiting for new logs...
                    </div>
                </div>
            </div>
        </div>
    );
}
