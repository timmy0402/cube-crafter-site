"use client";
import React, { useRef, useState } from "react";

// What the demos on the API page show: a scramble beside its picture. children go
// below the scramble. failed is about the demo's own requests. A picture that
// doesn't load is handled here, because the browser requests it by itself.
const DemoResult = ({ name, scramble, image, failed, children }) => {
    const [brokenImage, setBrokenImage] = useState(null);
    const picture = useRef(null);

    // Shows the picture again, which makes the browser request it again. The button
    // goes away, so the focus moves to the box it was in.
    const retry = () => {
        setBrokenImage(null);
        picture.current.focus();
    };

    return (
        <>
            {/* The browser can't tell a 429 from an unreachable API (the 429 has no
                CORS header), so one message covers both. */}
            {failed && (
                <p className="sa-demo-error" role="alert">
                    That didn&apos;t work. You may have sent too many requests, or the API can&apos;t be
                    reached. Wait a few seconds and try again.
                </p>
            )}

            <div className="sa-demo-result">
                <div className="sa-demo-picture" tabIndex={-1} ref={picture}>
                    {brokenImage === image ? (
                        <div className="sa-demo-no-picture">
                            <p role="alert">The picture didn&apos;t load. Wait a few seconds and try again.</p>
                            <button type="button" onClick={retry}>Try again</button>
                        </div>
                    ) : (
                        // next/image can't optimize SVGs, and these come from the API.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={image}
                            alt={`${name} after the scramble ${scramble}`}
                            onLoad={() => setBrokenImage(null)}
                            onError={() => setBrokenImage(image)}
                        />
                    )}
                </div>
                <div className="sa-demo-text" aria-live="polite">
                    <span className="sa-demo-puzzle">{name}</span>
                    <p className="sa-demo-scramble">{scramble}</p>
                    {children}
                </div>
            </div>
        </>
    );
};

export default DemoResult;
