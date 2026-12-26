"use client";
import React, { useEffect, useState } from "react";
import CopyButton from "./CopyButton";
import DemoResult from "./DemoResult";

// Shown until the visitor generates a scramble, so that opening the page doesn't
// call the API. The picture is the API's own SVG for this scramble: change the
// two together.
const SAMPLE = {
    puzzleId: "333",
    scramble: "F2 R2 B R2 B' R2 D2 U' L' D2 U F2 D' F2 L D' R' D2",
    image: "/images/scramble-api-sample.svg",
};

// Dragging in a color picker reports every color on the way. The picture waits
// until it rests, or a few drags would use up the API's limit.
const COLOR_DELAY_MS = 400;

const getJson = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`The API answered ${response.status}`);
    return response.json();
};

const ScrambleDemo = ({ apiUrl, puzzles }) => {
    const [puzzleId, setPuzzleId] = useState(SAMPLE.puzzleId);
    // solving, solution and solveFailed belong to one scramble, so they are part of the result.
    const [result, setResult] = useState(SAMPLE);
    const [loading, setLoading] = useState(false);
    const [failed, setFailed] = useState(false);
    // Only the colors the visitor changed, by face. They stay for the next scramble.
    const [pickedColors, setPickedColors] = useState({});
    const [drawnColors, setDrawnColors] = useState({});

    const requestUrl = `${apiUrl}/v1/puzzles/${puzzleId}/scrambles`;

    // The puzzle in the picture, which isn't always the one selected above it.
    const puzzle = puzzles.find((item) => item.id === result.puzzleId);
    // encodeURIComponent leaves ' as it is. The API's own links don't, and neither
    // should an address that people copy into a shell.
    const scrambleQuery = `scramble=${encodeURIComponent(result.scramble).replaceAll("'", "%27")}`;
    const solutionUrl = `${apiUrl}/v1/puzzles/${puzzle.id}/solution?${scrambleQuery}`;

    // Puzzles have different faces, so a color may not apply to this one.
    const colors = Object.keys(puzzle.colors)
        .filter((face) => face in drawnColors)
        .map((face) => `${face}:${drawnColors[face]}`)
        .join(",");
    const pictureUrl = `${apiUrl}/v1/puzzles/${puzzle.id}/image.svg?${scrambleQuery}${colors && `&colors=${colors}`}`;

    useEffect(() => {
        const timer = setTimeout(() => setDrawnColors(pickedColors), COLOR_DELAY_MS);
        return () => clearTimeout(timer);
    }, [pickedColors]);

    // Everything the visitor does next takes the error message away.
    const clearErrors = () => {
        setFailed(false);
        setResult((current) => ({ ...current, solveFailed: false }));
    };

    const generate = async (event) => {
        event.preventDefault();
        if (loading) return;
        setLoading(true);
        clearErrors();
        try {
            const { scrambles } = await getJson(requestUrl);
            setResult({
                puzzleId,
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

    const solve = async () => {
        if (result.solving) return;
        // Changes nothing if there is another scramble by the time the answer comes.
        const update = (change) =>
            setResult((current) => (current.image === result.image ? { ...current, ...change } : current));

        clearErrors();
        update({ solving: true });
        try {
            const { solution } = await getJson(solutionUrl);
            update({ solving: false, solution });
        } catch (err) {
            console.error("Failed to solve the scramble", err);
            update({ solving: false, solveFailed: true });
        }
    };

    const pickColor = (face, value) => {
        clearErrors();
        setPickedColors((current) => ({ ...current, [face]: value.slice(1) }));
    };

    const resetColors = () => {
        clearErrors();
        setPickedColors({});
        setDrawnColors({});
    };

    return (
        <div className="sa-demo">
            <form className="sa-demo-form" onSubmit={generate}>
                <label htmlFor="sa-demo-puzzle">Event</label>
                <select
                    id="sa-demo-puzzle"
                    value={puzzleId}
                    onChange={(event) => setPuzzleId(event.target.value)}
                >
                    {puzzles.map((item) => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                </select>
                {/* Not disabled while it loads: keyboard users would lose their place. */}
                <button type="submit" aria-disabled={loading}>
                    {loading ? "Generating…" : "Generate scramble"}
                </button>
            </form>

            <div className="sa-demo-request">
                <span className="sa-method">GET</span> <code>{requestUrl}</code>
            </div>

            <DemoResult
                name={puzzle.name}
                scramble={result.scramble}
                image={colors ? pictureUrl : result.image}
                failed={failed || result.solveFailed}
            >
                {puzzle.solver && (
                    <button type="button" className="sa-demo-solve" onClick={solve} aria-disabled={Boolean(result.solving)}>
                        {result.solving ? "Solving…" : "Solve it"}
                    </button>
                )}
                {result.solution !== undefined && (
                    <div className="sa-demo-solution">
                        <span className="sa-demo-puzzle">Solution</span>
                        <p className="sa-demo-scramble">{result.solution}</p>
                        <div className="sa-demo-request">
                            <span className="sa-method">GET</span> <code>{solutionUrl}</code>
                        </div>
                    </div>
                )}
            </DemoResult>

            <details className="sa-demo-colors">
                <summary>Sticker colors</summary>
                <div className="sa-demo-faces">
                    {Object.entries(puzzle.colors).map(([face, usualColor]) => (
                        <label key={face}>
                            <input
                                type="color"
                                value={`#${pickedColors[face] ?? usualColor}`}
                                onChange={(event) => pickColor(face, event.target.value)}
                            />
                            <code>{face}</code>
                        </label>
                    ))}
                </div>
                <div className="sa-copyable">
                    <pre className="sa-code" tabIndex={0} role="region" aria-label="Address of the picture">
                        <code>{pictureUrl}</code>
                    </pre>
                    <CopyButton text={pictureUrl} label="Address of the picture" />
                </div>
                <button type="button" className="sa-demo-reset" onClick={resetColors}>Reset colors</button>
            </details>
        </div>
    );
};

export default ScrambleDemo;
