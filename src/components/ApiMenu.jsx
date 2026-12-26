"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import SectionLink from "./SectionLink";

// A section counts as the one being read once its top is this close to the top of
// the screen. A link leaves it about 140px down (scroll-padding-top in
// globals.css), or 190px on small screens, where the menu bar is there too.
const READING_LINE = 220;

// The section being read. The last ones can be too short to reach the reading line,
// so at the end of the page it is the one linked to, or else the last.
const findCurrent = (ids) => {
    const top = (id) => document.getElementById(id).getBoundingClientRect().top;

    const { scrollHeight } = document.documentElement;
    if (window.scrollY + window.innerHeight >= scrollHeight - 2) {
        const linked = window.location.hash.slice(1);
        const isOnScreen = ids.includes(linked) && top(linked) >= 0 && top(linked) < window.innerHeight;
        return isOnScreen ? linked : ids.at(-1);
    }
    return ids.findLast((id) => top(id) <= READING_LINE) ?? ids[0];
};

// The menu of the API page: a column on the left, and on small screens a bar that
// opens the same list. Highlights the section being read.
const ApiMenu = ({ groups }) => {
    const [currentId, setCurrentId] = useState(groups[0].items[0].id);
    const [isOpen, setIsOpen] = useState(false);
    const menu = useRef(null);
    const list = useRef(null);
    const toggle = useRef(null);

    const currentGroup = groups.find((group) => group.items.some((item) => item.id === currentId));
    const currentItem = currentGroup.items.find((item) => item.id === currentId);

    // A layout effect, because it stops as soon as the sections are gone. A normal one
    // still gets the scroll event of the next page, and finds no sections.
    useLayoutEffect(() => {
        const ids = groups.flatMap((group) => group.items.map((item) => item.id));
        let frame = null;
        const update = () => {
            frame ??= requestAnimationFrame(() => {
                frame = null;
                setCurrentId(findCurrent(ids));
            });
        };

        update();
        const events = ["scroll", "resize", "hashchange"];
        events.forEach((event) => window.addEventListener(event, update, { passive: true }));
        return () => {
            cancelAnimationFrame(frame);
            events.forEach((event) => window.removeEventListener(event, update));
        };
    }, [groups]);

    // Keeps the highlighted link in view when the list is taller than the screen.
    // scrollIntoView would move the page too.
    useEffect(() => {
        const box = list.current.getBoundingClientRect();
        const link = list.current.querySelector("[aria-current]").getBoundingClientRect();
        if (link.top < box.top) {
            list.current.scrollTop -= box.top - link.top + 12;
        } else if (link.bottom > box.bottom) {
            list.current.scrollTop += link.bottom - box.bottom + 12;
        }
    }, [currentId, isOpen]);

    useEffect(() => {
        if (!isOpen) return undefined;

        const closeOutside = (event) => {
            if (!menu.current.contains(event.target)) setIsOpen(false);
        };
        const closeOnEscape = (event) => {
            if (event.key !== "Escape") return;
            setIsOpen(false);
            toggle.current.focus();
        };
        document.addEventListener("pointerdown", closeOutside);
        document.addEventListener("focusin", closeOutside);
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.removeEventListener("pointerdown", closeOutside);
            document.removeEventListener("focusin", closeOutside);
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [isOpen]);

    // Sets the highlight too: at the end of the page a link may not scroll, and
    // SectionLink changes the address without a hashchange event.
    const follow = (id) => {
        setIsOpen(false);
        setCurrentId(id);
    };

    return (
        <nav className="sa-menu" aria-label="API documentation" ref={menu}>
            <button
                type="button"
                className="sa-menu-toggle"
                aria-expanded={isOpen}
                aria-controls="sa-menu-list"
                onClick={() => setIsOpen(!isOpen)}
                ref={toggle}
            >
                <span className="sa-menu-place">
                    <span className="sa-menu-place-group">{currentGroup.label}</span> {currentItem.label}
                </span>
                <span className="sa-menu-arrow" aria-hidden="true" />
            </button>

            <div id="sa-menu-list" className={`sa-menu-list ${isOpen ? "open" : ""}`} ref={list}>
                {groups.map((group) => (
                    <div key={group.label} className="sa-menu-group">
                        <p className="sa-menu-label">{group.label}</p>
                        <ul aria-label={group.label}>
                            {group.items.map((item) => (
                                <li key={item.id}>
                                    <SectionLink
                                        id={item.id}
                                        aria-current={item.id === currentId ? "location" : undefined}
                                        onFollow={() => follow(item.id)}
                                    >
                                        {item.label}
                                    </SectionLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </nav>
    );
};

export default ApiMenu;
