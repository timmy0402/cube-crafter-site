"use client";
import React, { useEffect, useRef, useState } from "react";

const TEXT = { idle: "Copy", copied: "Copied", failed: "Failed" };

// navigator.clipboard is missing on plain http and can be refused, for example by
// an app's built-in browser. Copying from a selected text field still works there.
const copyText = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
    } catch {
        const focused = document.activeElement;
        const field = document.createElement("textarea");
        field.value = text;
        field.readOnly = true; // keeps a phone's keyboard closed
        field.style.position = "fixed"; // keeps the page from scrolling to it
        field.style.opacity = "0";
        document.body.append(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        focused?.focus();
        if (!copied) throw new Error("The browser refused to copy");
    }
};

// Copies text to the clipboard and says for two seconds whether it worked.
// label tells screen reader users which block the button belongs to.
const CopyButton = ({ text, label }) => {
    const [status, setStatus] = useState("idle");
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = async () => {
        try {
            await copyText(text);
            setStatus("copied");
        } catch (err) {
            console.error("Failed to copy", err);
            setStatus("failed");
        }
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setStatus("idle"), 2000);
    };

    return (
        <button
            type="button"
            className="sa-copy"
            onClick={copy}
            aria-label={status === "idle" ? `Copy: ${label}` : TEXT[status]}
        >
            {TEXT[status]}
        </button>
    );
};

export default CopyButton;
