"use client";

import { useRef } from "react";
import { useReactToPrint } from "react-to-print";

export function ResumePreview() {
    const previewRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        content: () => previewRef.current,
        documentTitle: "My_Resume",
    } as any);

    return (
        <div className="sticky top-24 space-y-6 flex flex-col h-[calc(100vh-8rem)]">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Live Preview</h2>
                <button
                    onClick={() => handlePrint()}
                    className="px-5 py-2 bg-primary text-primary-foreground font-bold rounded-full text-sm hover:opacity-90 active:scale-95 transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                >
                    Download PDF
                </button>
            </div>

            <div className="flex-1 border border-border/20 rounded-3xl glass shadow-inner overflow-hidden flex items-center justify-center p-8 relative z-10">
                {/* The element to be printed */}
                <div
                    ref={previewRef}
                    className="w-full h-full max-w-[800px] aspect-[1/1.414] bg-white text-black rounded shadow-md border border-neutral-200 p-8 flex flex-col"
                    style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
                >
                    <h1 className="text-4xl font-extrabold mb-2 text-center text-neutral-900 border-b-2 border-neutral-900 pb-2">YOUR NAME</h1>
                    <p className="text-center text-sm font-semibold text-neutral-600 mb-6">email@example.com | github.com/username | (555) 555-5555</p>

                    <div className="space-y-4 flex-1 opacity-50">
                        <div className="h-4 bg-neutral-200 rounded w-1/4"></div>
                        <div className="h-2 bg-neutral-200 rounded w-full"></div>
                        <div className="h-2 bg-neutral-200 rounded w-5/6"></div>

                        <div className="h-4 bg-neutral-200 rounded w-1/4 mt-8"></div>
                        <div className="h-10 bg-neutral-200 rounded w-full"></div>
                        <div className="h-10 bg-neutral-200 rounded w-full"></div>
                    </div>
                    <p className="text-center text-xs text-neutral-400 mt-4 italic print:hidden">PDF Preview generated via browser print API</p>
                </div>
            </div>
        </div>
    );
}
