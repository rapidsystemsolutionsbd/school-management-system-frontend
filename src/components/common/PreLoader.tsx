
"use client";

import { Loader2 } from "lucide-react";

interface PreLoaderProps {
    message?: string;
}

export function PreLoader({
    message = "Loading, please wait...",
}: PreLoaderProps) {
    return (
        <div className="fixed inset-0 z-9999 flex min-h-screen items-center justify-center bg-[#f8fafc]">
            <div className="flex flex-col items-center gap-5">
                {/* Loader */}
                <div className="relative flex h-16 w-16 items-center justify-center">
                    <div className="absolute inset-0 animate-spin rounded-full border-4 border-[#e2e8f0] border-t-[#2563eb]" />

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563eb] text-white shadow-lg shadow-blue-500/20">
                        <Loader2 className="h-5 w-5 animate-spin" />
                    </div>
                </div>

                {/* Brand */}
                <div className="text-center">
                    <h2 className="text-lg font-bold tracking-tight text-[#0f172a]">
                        School ERP
                    </h2>

                    <p className="mt-1 text-sm text-[#64748b]">
                        {message}
                    </p>
                </div>

                {/* Loading indicator */}
                <div className="h-1 w-36 overflow-hidden rounded-full bg-[#e2e8f0]">
                    <div className="h-full w-1/2 animate-[loading_1.5s_ease-in-out_infinite] rounded-full bg-[#2563eb]" />
                </div>
            </div>

            <style jsx>{`
                @keyframes loading {
                    0% {
                        transform: translateX(-100%);
                    }
                    100% {
                        transform: translateX(200%);
                    }
                }
            `}</style>
        </div>
    );
}
