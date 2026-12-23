"use client";
import React, { useState } from "react";

// Shown until the visitor generates a scramble, so that opening the page doesn't
// call the API. The picture is the API's own SVG for this scramble: change the
// two together.
const SAMPLE = {
    puzzle: { id: "333", name: "3x3x3 Cube" },
    scramble: "F2 R2 B R2 B' R2 D2 U' L' D2 U F2 D' F2 L D' R' D2",
    image: "/images/scramble-api-sample.svg",
};

const ScrambleDemo = ({ apiUrl, puzzles }) => {
    const [puzzleId, setPuzzleId] = useState(SAMPLE.puzzle.id);
    const [result, setResult] = useState(SAMPLE);
    const [loading, setLoading] = useState(false);
    const [failed, setFailed] = useState(false);

    const requestUrl = `${apiUrl}/v1/puzzles/${puzzleId}/scrambles`;

    const generate = async (event) => {
        event.preventDefault();
        setLoading(true);
        setFailed(false);
        try {
            const response = await fetch(requestUrl);
            if (!response.ok) throw new Error(`The API answered ${response.status}`);
            const { scrambles } = await response.json();
            setResult({
                puzzle: puzzles.find((puzzle) => puzzle.id === puzzleId),
                scramble: scrambles[0].scramble,
                image: apiUrl + scrambles[0].images.svg,
            });
        } catch (err) {
            console.error("Failed to generate a scramble", err);
            setFailed(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="sa-demo">
            <form className="sa-demo-form" onSubmit={generate}>
                <label htmlFor="sa-demo-puzzle">Puzzle</label>
                <select
                    id="sa-demo-puzzle"
                    value={puzzleId}
                    onChange={(event) => setPuzzleId(event.target.value)}
                >
                    {puzzles.map((puzzle) => (
                        <option key={puzzle.id} value={puzzle.id}>{puzzle.name}</option>
                    ))}
                </select>
                <button type="submit" disabled={loading}>
                    {loading ? "Generating…" : "Generate scramble"}
                </button>
            </form>

            <div className="sa-demo-request">
                <span className="sa-method">GET</span> <code>{requestUrl}</code>
            </div>

            {/* The browser can't tell a 429 from an unreachable API (the 429 has no
                CORS header), so one message covers both. */}
            {failed && (
                <p className="sa-demo-error" role="alert">
                    No scramble this time. You may have sent too many requests, or the API can&apos;t be
                    reached. Wait a few seconds and try again.
                </p>
            )}

            <div className="sa-demo-result">
                <div className="sa-demo-picture">
                    {/* next/image can't optimize SVGs, and these come from the API. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={result.image}
                        alt={`${result.puzzle.name} after the scramble ${result.scramble}`}
                    />
                </div>
                <div className="sa-demo-text" aria-live="polite">
                    <span className="sa-demo-puzzle">{result.puzzle.name}</span>
                    <p className="sa-demo-scramble">{result.scramble}</p>
                </div>
            </div>
        </div>
    );
};

export default ScrambleDemo;
