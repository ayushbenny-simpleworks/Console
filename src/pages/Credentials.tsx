import { Key, Plus, Eye, Copy, RefreshCw, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const credentials = [
    { id: 1, name: 'AWS Production Access', key: 'AKIAIOSFODNN7EXAMPLE', lastUsed: '2 hours ago', createdBy: 'Alex Developer' },
    { id: 2, name: 'Stripe API Key', key: 'sk_live_51H...EXAMPLE', lastUsed: '5 mins ago', createdBy: 'Billing Service' },
    { id: 3, name: 'SendGrid Webhook secret', key: 'SG.example...secret', lastUsed: '1 day ago', createdBy: 'Alex Developer' },
];

export default function Credentials() {
    return (
        <div className="space-y-6 max-w-[1200px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Credentials Vault</h1>
                    <p className="text-muted-foreground text-sm">Securely manage API keys, secrets, and certificates.</p>
                </div>
                <button className="bg-foreground text-background font-medium px-4 py-2 rounded-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4" />
                    Generate New Key
                </button>
            </div>

            <div className="border border-border bg-card rounded-xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground bg-accent/30 border-b border-border">
                            <tr>
                                <th className="px-5 py-3 font-medium">Name</th>
                                <th className="px-5 py-3 font-medium">Secret Key</th>
                                <th className="px-5 py-3 font-medium">Last Used</th>
                                <th className="px-5 py-3 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {credentials.map((cred, i) => (
                                <motion.tr
                                    key={cred.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group hover:bg-accent/30 transition-colors"
                                >
                                    <td className="px-5 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded border border-border flex items-center justify-center bg-background text-muted-foreground group-hover:text-foreground transition-colors">
                                                <Key className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="font-medium text-foreground">{cred.name}</div>
                                                <div className="text-xs text-muted-foreground mt-0.5">Created by {cred.createdBy}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            <code className="bg-background border border-border px-2 py-1 rounded text-muted-foreground font-mono text-xs tracking-wider">
                                                ••••••••••••••••••••••
                                            </code>
                                            <button className="text-muted-foreground hover:text-foreground p-1 rounded transition-colors tooltip-trigger" title="Reveal">
                                                <Eye className="w-3.5 h-3.5" />
                                            </button>
                                            <button className="text-muted-foreground hover:text-foreground p-1 rounded transition-colors tooltip-trigger" title="Copy">
                                                <Copy className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 whitespace-nowrap text-muted-foreground text-sm">
                                        {cred.lastUsed}
                                    </td>
                                    <td className="px-5 py-4 whitespace-nowrap text-right">
                                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-1.5 text-blue-500 hover:bg-blue-500/10 rounded transition-colors" title="Rotate Key">
                                                <RefreshCw className="w-4 h-4" />
                                            </button>
                                            <button className="p-1.5 text-destructive hover:bg-destructive/10 rounded transition-colors" title="Revoke">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
