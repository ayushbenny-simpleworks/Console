import { motion, AnimatePresence } from 'framer-motion';
import { useToastStore } from '@/store/toast';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';

export default function Toaster() {
    const { toasts, removeToast } = useToastStore();

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none w-full max-w-sm">
            <AnimatePresence>
                {toasts.map((toast) => (
                    <motion.div
                        key={toast.id}
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 100, scale: 0.9 }}
                        layout
                        className="bg-card border border-border shadow-xl rounded-lg p-4 pointer-events-auto flex items-start gap-3 relative overflow-hidden"
                    >
                        {/* Decorator strip */}
                        <div className={`absolute left-0 top-0 bottom-0 w-1 ${toast.type === 'success' ? 'bg-emerald-500' :
                                toast.type === 'error' ? 'bg-destructive' : 'bg-blue-500'
                            }`} />

                        <div className="mt-0.5 flex-shrink-0">
                            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                            {toast.type === 'error' && <XCircle className="w-5 h-5 text-destructive" />}
                            {toast.type === 'info' && <Info className="w-5 h-5 text-blue-500" />}
                        </div>

                        <div className="flex-1 pr-6">
                            <h4 className="text-sm font-semibold">{toast.title}</h4>
                            {toast.description && (
                                <p className="text-sm text-muted-foreground mt-1">{toast.description}</p>
                            )}
                        </div>

                        <button
                            onClick={() => removeToast(toast.id)}
                            className="absolute right-2 top-2 p-1 text-muted-foreground hover:text-foreground rounded-md hover:bg-accent transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
