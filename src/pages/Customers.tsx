import { Users, Search, Filter, Plus, Mail, Building, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

const customers = [
    { id: 1, name: 'Acme Corp', contact: 'sarah@acmecorp.com', seats: 245, plan: 'Enterprise', status: 'Active' },
    { id: 2, name: 'Globex Ltd', contact: 'john@globex.io', seats: 12, plan: 'Pro', status: 'Active' },
    { id: 3, name: 'Soylent Corp', contact: 'admin@soylent.com', seats: 890, plan: 'Enterprise', status: 'At Risk' },
    { id: 4, name: 'Initech', contact: 'peter@initech.com', seats: 45, plan: 'Pro', status: 'Active' },
    { id: 5, name: 'Umbrella Corp', contact: 'wesker@umbrella.com', seats: 12000, plan: 'Enterprise', status: 'Active' },
];

export default function Customers() {
    return (
        <div className="space-y-6 max-w-[1600px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
                    <p className="text-muted-foreground text-sm">Manage organizations and billing plans.</p>
                </div>
                <button className="bg-foreground text-background font-medium px-4 py-2 rounded-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Customer
                </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-card p-2 rounded-lg border border-border">
                <div className="relative w-full sm:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search organizations..."
                        className="w-full bg-transparent border border-border rounded-md pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
                    />
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium border border-border rounded-md hover:bg-accent hover:text-foreground text-muted-foreground transition-colors w-full sm:w-auto justify-center">
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {customers.map((org, i) => (
                    <motion.div
                        key={org.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-shadow group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500">
                                    <Building className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground group-hover:text-indigo-500 transition-colors">{org.name}</h3>
                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                                        <Mail className="w-3 h-3" /> {org.contact}
                                    </div>
                                </div>
                            </div>
                            <button className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-accent transition-colors">
                                <MoreVertical className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                            <div className="flex flex-col">
                                <span className="text-xs text-muted-foreground mb-1">Seats</span>
                                <span className="font-semibold text-sm">{org.seats}</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-xs text-muted-foreground mb-1">Plan</span>
                                <span className="font-semibold text-sm px-2 py-0.5 bg-accent rounded-full text-foreground">{org.plan}</span>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-xs text-muted-foreground mb-1">Status</span>
                                <span className={`font-semibold text-sm ${org.status === 'Active' ? 'text-emerald-500' : 'text-amber-500'}`}>{org.status}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
