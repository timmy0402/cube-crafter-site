"use client";
import React, { useState } from "react";
import DemoResult from "./DemoResult";

// Shown until the visitor generates a scramble, so that opening the page doesn't
// call the API. The picture is the API's own SVG for this scramble: change the
// two together.
const SAMPLE = {
    setId: "pll",
    caseId: "T",
    name: "T perm",
    scramble: "B' R2 F2 B2 L2 B' L2 D' L2 D F2 B2 R2 D' R2 D B2 U",
    image: "/images/trainer-api-sample.svg",
};

const TrainerDemo = ({ apiUrl, sets }) => {
    const [setId, setSetId] = useState(SAMPLE.setId);
    // Empty for a random case.
    const [caseId, setCaseId] = useState(SAMPLE.caseId);
    const [result, setResult] = useState(SAMPLE);
    const [loading, setLoading] = useState(false);
    const [failed, setFailed] = useState(false);

    const { cases } = sets.find((set) => set.id === setId);
    const requestUrl = `${apiUrl}/v1/trainer/${setId}/scrambles${caseId && `?case=${caseId}`}`;

    const chooseSet = (event) => {
        setSetId(event.target.value);
        setCaseId("");
    };

    const generate = async (event) => {
        event.preventDefault();
        if (loading) return;
        setLoading(true);
        setFailed(false);
        try {
            const response = await fetch(requestUrl);
            if (!response.ok) throw new Error(`The API answered ${response.status}`);
            const { scrambles } = await response.json();
            setResult({
                name: scrambles[0].case.name,
                scramble: scrambles[0].scramble,
                image: apiUrl + scrambles[0].images.svg,
            });
        } catch (err) {
            console.error("Failed to generate a trainer scramble", err);
            setFailed(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="sa-demo">
            <form className="sa-demo-form" onSubmit={generate}>
                <label htmlFor="sa-trainer-set">Set</label>
                <select id="sa-trainer-set" value={setId} onChange={chooseSet}>
                    {sets.map((set) => (
                        <option key={set.id} value={set.id}>{set.name}</option>
                    ))}
                </select>
                <label htmlFor="sa-trainer-case">Case</label>
                <select
                    id="sa-trainer-case"
                    value={caseId}
                    onChange={(event) => setCaseId(event.target.value)}
                >
                    <option value="">Random case</option>
                    {cases.map((item) => (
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
                name={result.name}
                scramble={result.scramble}
                image={result.image}
                failed={failed}
                onImageError={() => setFailed(true)}
            />
        </div>
    );
};

export default TrainerDemo;
