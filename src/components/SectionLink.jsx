"use client";
import React from "react";

// A link to a section of the page it is on. The two usual ways both have a catch:
// - Next ignores the history entries of a plain <a>, so Back from another page would
//   only change the address.
// - next/link may ask the server for the page that is already open, and only jumps
//   once it answers.
// Next adds its state to entries made with pushState, so Back works with those.
const SectionLink = ({ id, onFollow, children, ...props }) => {
    const follow = (event) => {
        // The browser opens a new tab or window by itself.
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();

        if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
        const section = document.getElementById(id);
        section.scrollIntoView();
        // As after a plain link, Tab goes on from the section.
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
        onFollow?.();
    };

    return (
        <a href={`#${id}`} onClick={follow} {...props}>
            {children}
        </a>
    );
};

export default SectionLink;
