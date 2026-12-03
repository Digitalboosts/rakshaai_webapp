"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { useToast } from "@/components/ui/Toast";

interface CopySectionButtonProps {
    /** Pre-built plain text to copy. Must be a plain value (not a function) so
     * this component can be dropped into Server Component trees, where a
     * function prop can't cross the server/client boundary. */
    text: string;
    /** Shown in the success toast, e.g. "Extracted Details". */
    label: string;
    /** Visible button text. Defaults to "Copy" for the per-section buttons. */
    buttonText?: string;
    className?: string;
}

export default function CopySectionButton({ text, label, buttonText = "Copy", className = "" }: CopySectionButtonProps) {
    const [copied, setCopied] = useState(false);
    const { addToast } = useToast();

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            addToast("success", `${label} copied to clipboard`, 2500);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            addToast("error", "Failed to copy. Please try again.", 2500);
        }
    };

    return (
        <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy ${label}`}
            className={`inline-flex flex-shrink-0 items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-2.5 py-1.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:border-indigo-300 hover:text-indigo-600 dark:hover:border-indigo-700 dark:hover:text-indigo-400 transition-colors ${className}`}
        >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : buttonText}
        </button>
    );
}
