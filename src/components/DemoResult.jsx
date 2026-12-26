import React from "react";

// What the demos on the API page show: a scramble beside its picture. children go
// below the scramble.
const DemoResult = ({ name, scramble, image, failed, onImageError, children }) => (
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
            <div className="sa-demo-picture">
                {/* next/image can't optimize SVGs, and these come from the API. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={`${name} after the scramble ${scramble}`} onError={onImageError} />
            </div>
            <div className="sa-demo-text" aria-live="polite">
                <span className="sa-demo-puzzle">{name}</span>
                <p className="sa-demo-scramble">{scramble}</p>
                {children}
            </div>
        </div>
    </>
);

export default DemoResult;
