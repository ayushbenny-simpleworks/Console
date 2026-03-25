import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, MoreVertical, Play, Square, RotateCw, ChevronDown, ChevronUp } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/utils';
import type { ServerType } from '@/types/server';
import type { ServerStatus } from '@/components/servers/StatusBadge';
import { StatusDropdown } from './StatusDropdown';

interface ServerTableProps {
    servers: ServerType[];
    onRowClick: (server: ServerType) => void;
    onStatusChange: (serverId: string, status: ServerStatus) => void;
}

type SortField = 'name' | 'status' | 'type' | 'publicIp' | 'privateIp';
type SortOrder = 'asc' | 'desc';

export function ServerTable({ servers, onRowClick, onStatusChange }: ServerTableProps) {
    const [sortField, setSortField] = useState<SortField>('name');
    const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('asc');
        }
    };

    const sortedServers = useMemo(() => {
        return [...servers].sort((a, b) => {
            const aVal = a[sortField] || '';
            const bVal = b[sortField] || '';

            let comparison = 0;
            if (typeof aVal === 'string' && typeof bVal === 'string') {
                comparison = aVal.localeCompare(bVal);
            }
            return sortOrder === 'asc' ? comparison : -comparison;
        });
    }, [servers, sortField, sortOrder]);

    return (
        <div className="border border-border rounded-xl bg-card shadow-sm overflow-hidden flex flex-col max-h-[700px]">
            <div className="overflow-x-auto overflow-y-auto custom-scrollbar flex-1 relative">
                <table className="w-full text-sm text-left relative">
                    <thead className="text-xs text-muted-foreground bg-accent/30 border-b border-border sticky top-0 z-20 shadow-sm backdrop-blur-md">
                        <tr>
                            <th className="px-5 py-3 font-medium w-12 text-center">Sr.</th>
                            <SortableHeader label="Server Name" field="name" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Status" field="status" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Type" field="type" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Public IP" field="publicIp" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Private IP" field="privateIp" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <th className="px-5 py-3 font-medium">LB IP</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        <AnimatePresence>
                            {sortedServers.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-5 py-24 text-center text-muted-foreground">
                                        <div className="flex flex-col items-center justify-center space-y-3">
                                            <div className="w-12 h-12 rounded-full border border-dashed border-muted-foreground/30 flex items-center justify-center">
                                                <Server className="w-5 h-5 opacity-50" />
                                            </div>
                                            <p>No servers found for this environment.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                sortedServers.map((server, idx) => (
                                    <motion.tr
                                        key={server.id}
                                        layout="position"
                                        initial={{ opacity: 0, scaleY: 0.95 }}
                                        animate={{ opacity: 1, scaleY: 1 }}
                                        exit={{ opacity: 0, scaleY: 0.95 }}
                                        onClick={() => onRowClick(server)}
                                        className="group hover:bg-accent/40 transition-colors cursor-pointer"
                                    >
                                        <td className="px-5 py-3.5 text-center text-muted-foreground text-xs font-mono">{idx + 1}</td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-7 h-7 rounded-md border border-border flex items-center justify-center bg-background text-muted-foreground shadow-sm">
                                                    <Server className="w-3.5 h-3.5" />
                                                </div>
                                                <div className="font-semibold text-foreground group-hover:text-indigo-400 transition-colors">{server.name}</div>
                                            </div>
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <StatusDropdown
                                                status={server.status}
                                                serverName={server.name}
                                                onStatusChange={(status) => onStatusChange(server.id, status)}
                                            />
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <span className={cn(
                                                "px-2 py-0.5 rounded text-[11px] font-medium border uppercase tracking-wider",
                                                server.type === 'Production' ? "bg-indigo-500/10 text-indigo-500 border-indigo-500/20" :
                                                    server.type === 'Staging' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                                                        "bg-muted text-muted-foreground border-border"
                                            )}>
                                                {server.type}
                                            </span>
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap font-mono text-muted-foreground text-xs">
                                            {server.publicIp || <span className="opacity-50">-</span>}
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap font-mono font-medium text-xs text-foreground/80 group-hover:text-foreground transition-colors">
                                            {server.privateIp}
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap font-mono text-muted-foreground text-xs">
                                            {server.cloudProvider === 'AWS' ? <span className="opacity-50">N/A</span> : (server.lbAddress || <span className="opacity-50">-</span>)}
                                        </td>

                                    </motion.tr>
                                ))
                            )}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function SortableHeader({ label, field, currentField, currentOrder, onSort }: {
    label: string; field: SortField; currentField: SortField; currentOrder: SortOrder; onSort: (field: SortField) => void
}) {
    return (
        <th
            className="px-5 py-3 font-medium cursor-pointer hover:text-foreground transition-colors group select-none whitespace-nowrap"
            onClick={() => onSort(field)}
        >
            <div className="flex items-center gap-1">
                {label}
                <span className={cn(
                    "transition-opacity ml-1",
                    currentField === field ? "opacity-100 text-foreground" : "opacity-0 group-hover:opacity-50"
                )}>
                    {currentField === field && currentOrder === 'desc' ?
                        <ChevronDown className="w-3.5 h-3.5" /> :
                        <ChevronUp className="w-3.5 h-3.5" />
                    }
                </span>
            </div>
        </th>
    );
}
