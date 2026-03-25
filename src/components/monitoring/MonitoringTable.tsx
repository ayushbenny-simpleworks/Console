import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreVertical, Edit2, Trash2, Globe, Server, ChevronDown, ChevronUp } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/utils';
import type { MonitoringUrl } from '@/types/monitoring';

interface MonitoringTableProps {
    urls: MonitoringUrl[];
    onEdit: (url: MonitoringUrl) => void;
    onDelete: (id: string) => void;
    onToggleActive?: (id: string, active: boolean) => void;
}

type SortField = 'url' | 'region' | 'environment' | 'sslGroup' | 'probeType' | 'serverName';
type SortOrder = 'asc' | 'desc';

export function MonitoringTable({ urls, onEdit, onDelete, onToggleActive }: MonitoringTableProps) {
    const [sortField, setSortField] = useState<SortField>('url');
    const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('asc');
        }
    };

    const sortedUrls = useMemo(() => {
        return [...urls].sort((a, b) => {
            const aVal = a[sortField] || '';
            const bVal = b[sortField] || '';
            let comparison = aVal.localeCompare(bVal);
            return sortOrder === 'asc' ? comparison : -comparison;
        });
    }, [urls, sortField, sortOrder]);

    const toggleAll = () => {
        if (selectedIds.size === urls.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(urls.map(u => u.id)));
        }
    };

    const toggleOne = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        const next = new Set(selectedIds);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setSelectedIds(next);
    };

    return (
        <div className="border border-border rounded-xl bg-card shadow-sm overflow-hidden flex flex-col max-h-[700px]">
            <div className="overflow-x-auto overflow-y-auto custom-scrollbar flex-1 relative">
                <table className="w-full text-sm text-left relative">
                    <thead className="text-xs text-muted-foreground bg-accent/30 border-b border-border sticky top-0 z-20 shadow-sm backdrop-blur-md">
                        <tr>
                            <th className="px-5 py-3 w-12 text-center">
                                <input
                                    type="checkbox"
                                    className="rounded border-border text-indigo-500 focus:ring-indigo-500/30 bg-background cursor-pointer"
                                    checked={urls.length > 0 && selectedIds.size === urls.length}
                                    onChange={toggleAll}
                                />
                            </th>
                            <SortableHeader label="URL" field="url" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Region" field="region" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Environment" field="environment" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="SSL Group" field="sslGroup" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Probe" field="probeType" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Server" field="serverName" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <th className="px-5 py-3 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        <AnimatePresence>
                            {sortedUrls.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-5 py-24 text-center text-muted-foreground">
                                        <div className="flex flex-col items-center justify-center space-y-3">
                                            <div className="w-12 h-12 rounded-full border border-dashed border-muted-foreground/30 flex items-center justify-center">
                                                <Globe className="w-5 h-5 opacity-50" />
                                            </div>
                                            <p>No monitoring URLs found.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                sortedUrls.map((item) => (
                                    <motion.tr
                                        key={item.id}
                                        layout="position"
                                        initial={{ opacity: 0, scaleY: 0.95 }}
                                        animate={{ opacity: 1, scaleY: 1 }}
                                        exit={{ opacity: 0, scaleY: 0.95 }}
                                        onClick={() => onEdit(item)}
                                        className={cn(
                                            "group hover:bg-accent/40 transition-colors cursor-pointer",
                                            selectedIds.has(item.id) && "bg-indigo-500/5 hover:bg-indigo-500/10"
                                        )}
                                    >
                                        <td className="px-5 py-3.5 text-center" onClick={(e) => e.stopPropagation()}>
                                            <input
                                                type="checkbox"
                                                className="rounded border-border text-indigo-500 focus:ring-indigo-500/30 bg-background cursor-pointer"
                                                checked={selectedIds.has(item.id)}
                                                onChange={(e) => toggleOne(e as any, item.id)}
                                            />
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="font-medium text-foreground group-hover:text-indigo-400 transition-colors">{item.url}</div>
                                            </div>
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap text-muted-foreground">
                                            {item.region}
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <span className={cn(
                                                "px-2 py-0.5 rounded text-[11px] font-medium border uppercase tracking-wider",
                                                item.environment === 'Production' ? "bg-indigo-500/10 text-indigo-500 border-indigo-500/20" :
                                                    item.environment === 'Non-Production' ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                                                        "bg-amber-500/10 text-amber-500 border-amber-500/20"
                                            )}>
                                                {item.environment}
                                            </span>
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap text-muted-foreground text-xs font-mono">
                                            {item.sslGroup}
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <span className="px-2 py-1 bg-accent rounded text-xs text-foreground font-mono">
                                                {item.probeType}
                                            </span>
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <Server className="w-3.5 h-3.5 text-muted-foreground" />
                                                <div className="flex flex-col">
                                                    <span className="text-foreground text-xs font-medium">{item.serverName}</span>
                                                    <span className="text-muted-foreground text-[10px] font-mono">{item.serverIp}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap text-right" onClick={(e) => e.stopPropagation()}>
                                            <div className="flex items-center justify-end gap-3">
                                                {onToggleActive && (
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); onToggleActive(item.id, !item.isActive); }}
                                                        className={cn(
                                                            "relative inline-flex h-4 w-7 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30",
                                                            item.isActive ? "bg-indigo-500" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                                                        )}
                                                    >
                                                        <span className={cn(
                                                            "pointer-events-none block h-3 w-3 rounded-full bg-background shadow-sm ring-0 transition-transform",
                                                            item.isActive ? "translate-x-3" : "translate-x-0"
                                                        )} />
                                                    </button>
                                                )}
                                                <DropdownMenu.Root>
                                                    <DropdownMenu.Trigger asChild>
                                                        <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-background border border-transparent hover:border-border rounded-md transition-colors focus:outline-none">
                                                            <MoreVertical className="w-4 h-4" />
                                                        </button>
                                                    </DropdownMenu.Trigger>
                                                    <DropdownMenu.Portal>
                                                        <DropdownMenu.Content align="end" className="w-48 bg-popover text-popover-foreground border border-border rounded-lg shadow-xl overflow-hidden p-1 z-50 animate-in fade-in zoom-in-95 data-[side=bottom]:slide-in-from-top-2">
                                                            <DropdownMenu.Item
                                                                className="flex items-center gap-2 px-2 py-1.5 text-sm rounded cursor-pointer hover:bg-accent focus:bg-accent focus:outline-none"
                                                                onClick={() => onEdit(item)}
                                                            >
                                                                <Edit2 className="w-4 h-4" /> Edit Configuration
                                                            </DropdownMenu.Item>
                                                            <DropdownMenu.Item
                                                                className="flex items-center gap-2 px-2 py-1.5 text-sm rounded cursor-pointer hover:bg-accent focus:bg-accent focus:outline-none text-destructive hover:text-destructive focus:text-destructive hover:bg-destructive/10 focus:bg-destructive/10"
                                                                onClick={() => onDelete(item.id)}
                                                            >
                                                                <Trash2 className="w-4 h-4" /> Delete URL
                                                            </DropdownMenu.Item>
                                                        </DropdownMenu.Content>
                                                    </DropdownMenu.Portal>
                                                </DropdownMenu.Root>
                                            </div>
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
