import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface EntityEditorModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    subtitle?: ReactNode;
    icon?: ReactNode;
    badge?: ReactNode;
    children: ReactNode;
    footer: ReactNode;
}

export function EntityEditorModal({ isOpen, onClose, title, subtitle, icon, badge, children, footer }: EntityEditorModalProps) {
    return (
        <Dialog.Root open={isOpen} onOpenChange={(o) => !o && onClose()}>
            <AnimatePresence>
                {isOpen && (
                    <Dialog.Portal forceMount>
                        <Dialog.Overlay asChild>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
                            />
                        </Dialog.Overlay>
                        <Dialog.Content asChild>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                                className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] md:w-[85vw] max-w-7xl h-[95vh] md:h-[85vh] bg-card border border-border shadow-2xl rounded-2xl z-50 flex flex-col overflow-hidden"
                            >
                                {/* Sticky Header */}
                                <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-card/80 backdrop-blur-md z-10 flex-shrink-0">
                                    <div className="flex items-center gap-4">
                                        {icon && (
                                            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500">
                                                {icon}
                                            </div>
                                        )}
                                        <div>
                                            <div className="flex items-center gap-3">
                                                <Dialog.Title className="text-xl font-bold tracking-tight">{title}</Dialog.Title>
                                                {badge}
                                            </div>
                                            {subtitle && <Dialog.Description className="text-sm text-muted-foreground mt-0.5">{subtitle}</Dialog.Description>}
                                        </div>
                                    </div>
                                    <Dialog.Close asChild>
                                        <button className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-accent focus:outline-none">
                                            <X className="w-5 h-5" />
                                        </button>
                                    </Dialog.Close>
                                </div>

                                {/* Scrollable Body */}
                                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-background/50">
                                    <div className="max-w-6xl mx-auto">
                                        {children}
                                    </div>
                                </div>

                                {/* Sticky Footer */}
                                <div className="border-t border-border px-6 py-4 bg-card/80 backdrop-blur-md flex justify-end gap-3 flex-shrink-0 z-10">
                                    {footer}
                                </div>
                            </motion.div>
                        </Dialog.Content>
                    </Dialog.Portal>
                )}
            </AnimatePresence>
        </Dialog.Root>
    );
}

export function ModalSection({ title, children, columns = 2 }: { title: string, children: ReactNode, columns?: 1 | 2 }) {
    return (
        <div className="bg-card border border-border rounded-xl overflow-hidden mb-6 shadow-sm">
            <div className="px-5 py-3 border-b border-border bg-accent/30">
                <h3 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">{title}</h3>
            </div>
            <div className={cn(
                "p-5 grid gap-6",
                columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
            )}>
                {children}
            </div>
        </div>
    );
}

export function FieldGroup({ label, children, required = false }: { label: string, children: ReactNode, required?: boolean }) {
    return (
        <div className="space-y-1.5 flex flex-col">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {label} {required && <span className="text-destructive">*</span>}
            </label>
            {children}
        </div>
    );
}

export const modalInputClass = "w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-colors placeholder:text-muted-foreground/50";
