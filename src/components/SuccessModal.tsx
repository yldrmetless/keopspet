"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-white p-6 text-center shadow-2xl ring-1 ring-gray-900/5"
                        >
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>

                            <div className="mx-auto mt-4 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                                <CheckCircle2 className="h-8 w-8 text-green-600" />
                            </div>

                            <h3 className="mb-2 text-xl font-bold text-[#0A0A0A]">
                                Randevunuz Alındı!
                            </h3>

                            <p className="mb-8 text-sm text-gray-500 leading-relaxed">
                                Randevu durumunuzu e-posta adresinizden kontrol edebilirsiniz.
                            </p>

                            <Button
                                onClick={onClose}
                                className="h-12 w-full rounded-2xl bg-[#0A0A0A] text-white hover:bg-black/90 font-medium transition-transform active:scale-95"
                            >
                                Tamam
                            </Button>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
