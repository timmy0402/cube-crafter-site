import React from "react";
import Link from "next/link";
import "../styles/NotFound.css";

export const metadata = {
    title: "Page not found",
    description: "There's no page at this address on the Cube Crafter site.",
    // Without this, the page would inherit "index, follow" from the root layout.
    robots: {
        index: false,
    },
};

const NotFound = () => {
    return (
        <div className="nf-container">
            <h1 className="nf-title">Page not found</h1>
            <p className="nf-text">
                Looks like a wrong turn: there&apos;s no page at this address.
            </p>
            <div className="nf-buttons">
                <Link href="/" className="nf-btn nf-btn-primary">Back to the homepage</Link>
                <Link href="/commands" className="nf-btn nf-btn-secondary">See the commands</Link>
            </div>
        </div>
    );
};

export default NotFound;
