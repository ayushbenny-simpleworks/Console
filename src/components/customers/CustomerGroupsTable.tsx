import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreVertical, Edit2, Trash2, Users, ChevronDown, ChevronUp, Link as LinkIcon } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/utils';
import type { CustomerGroup } from '@/types/customerGroup';

interface CustomerGroupsTableProps {
    customers: CustomerGroup[];
    onEdit: (group: CustomerGroup) => void;
    onDelete: (id: string) => void;
}

type SortField = 'customer' | 'workingHours' | 'region' | 'status' | 'teamHead';
type SortOrder = 'asc' | 'desc';

export function CustomerGroupsTable({ customers, onEdit, onDelete }: CustomerGroupsTableProps) {
    const [sortField, setSortField] = useState<SortField>('customer');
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

    const sortedCustomers = useMemo(() => {
        return [...customers].sort((a, b) => {
            const aVal = a[sortField] || '';
            const bVal = b[sortField] || '';
            let comparison = aVal.localeCompare(bVal);
            return sortOrder === 'asc' ? comparison : -comparison;
        });
    }, [customers, sortField, sortOrder]);

    const toggleAll = () => {
        if (selectedIds.size === customers.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(customers.map(c => c.id)));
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
                                    checked={customers.length > 0 && selectedIds.size === customers.length}
                                    onChange={toggleAll}
                                />
                            </th>
                            <th className="px-5 py-3 font-medium w-16 text-center">Sr. No</th>
                            <SortableHeader label="Customer" field="customer" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Working Hours" field="workingHours" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Region" field="region" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Status" field="status" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <SortableHeader label="Team Head" field="teamHead" currentField={sortField} currentOrder={sortOrder} onSort={handleSort} />
                            <th className="px-5 py-3 font-medium whitespace-nowrap">URLs Count</th>
                            <th className="px-5 py-3 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        <AnimatePresence>
                            {sortedCustomers.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="px-5 py-24 text-center text-muted-foreground">
                                        <div className="flex flex-col items-center justify-center space-y-3">
                                            <div className="w-12 h-12 rounded-full border border-dashed border-muted-foreground/30 flex items-center justify-center">
                                                <Users className="w-5 h-5 opacity-50" />
                                            </div>
                                            <p>No customer groups found.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                sortedCustomers.map((item, index) => (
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

                                        <td className="px-5 py-3.5 text-center text-muted-foreground font-mono text-xs">
                                            {index + 1}
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <div className="font-semibold text-foreground group-hover:text-indigo-400 transition-colors">{item.customer}</div>
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap text-muted-foreground text-xs">
                                            {item.workingHours}
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap text-muted-foreground">
                                            {item.region}
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <span className={cn(
                                                "px-2 py-0.5 rounded text-[11px] font-medium border uppercase tracking-wider",
                                                item.status === 'Active' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                                                    item.status === 'Inactive' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                                                        "bg-amber-500/10 text-amber-500 border-amber-500/20"
                                            )}>
                                                {item.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <div className="flex flex-col">
                                                <span className="text-foreground text-sm font-medium">{item.teamHead || '-'}</span>
                                                <span className="text-muted-foreground text-[10px] tracking-wide uppercase mt-0.5">{item.technicalArchitect || 'No Architect'}</span>
                                            </div>
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap">
                                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-accent/60 rounded-full w-fit border border-border">
                                                <LinkIcon className="w-3.5 h-3.5 text-indigo-500" />
                                                <span className="text-xs font-semibold text-foreground">{item.urls.length} URLs</span>
                                            </div>
                                        </td>

                                        <td className="px-5 py-3.5 whitespace-nowrap text-right" onClick={(e) => e.stopPropagation()}>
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
                                                            <Edit2 className="w-4 h-4" /> Edit Group
                                                        </DropdownMenu.Item>
                                                        <DropdownMenu.Item
                                                            className="flex items-center gap-2 px-2 py-1.5 text-sm rounded cursor-pointer hover:bg-accent focus:bg-accent focus:outline-none text-destructive hover:text-destructive focus:text-destructive hover:bg-destructive/10 focus:bg-destructive/10"
                                                            onClick={() => onDelete(item.id)}
                                                        >
                                                            <Trash2 className="w-4 h-4" /> Delete Group
                                                        </DropdownMenu.Item>
                                                    </DropdownMenu.Content>
                                                </DropdownMenu.Portal>
                                            </DropdownMenu.Root>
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
