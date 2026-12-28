import React from "react";
import Link from "next/link";
import {
    ScrambleReply,
    TimeReply,
    StopwatchReply,
    LeaderboardReply,
    SolutionReply,
    TrainReply,
} from "./DiscordReplies";
import "../styles/FeaturesGrid.css";

// 9-cell sticker patterns — 'Y' is yellow last-layer; '-' is any non-yellow
// side color (rendered as a muted neutral so the recognizable yellow shape
// reads at a glance).
const OLL_PATTERN = ['Y', '-', 'Y', '-', 'Y', '-', 'Y', '-', 'Y'];
const PLL_PATTERN = ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'];

// DualAlgPreview — two mini sticker faces side-by-side (OLL + PLL) with the
// command labels under each. Stand-in for an OLL/PLL screenshot until real
// mockups exist.
const DualAlgPreview = () => (
    <div className="alg-preview alg-preview-dual">
        <div className="alg-preview-pair">
            <div className="alg-preview-face">
                {OLL_PATTERN.map((c, i) => (
                    <span key={i} className="alg-preview-cell" data-color={c} />
                ))}
            </div>
            <span className="alg-preview-label">OLL · 57 cases</span>
        </div>
        <div className="alg-preview-pair">
            <div className="alg-preview-face">
                {PLL_PATTERN.map((c, i) => (
                    <span key={i} className="alg-preview-cell" data-color={c} />
                ))}
            </div>
            <span className="alg-preview-label">PLL · 21 cases</span>
        </div>
    </div>
);

// Each row shows a sample of the bot's real reply next to its description.
const ROW_FEATURES = [
    {
        id: "scramble",
        tag: "/scramble",
        title: "Official WCA scrambles",
        desc: "Generate scrambles for 2×2 through 7×7, Pyraminx, Megaminx, Skewb, Square-1, Clock and FTO, plus 3×3 one-handed and blindfolded — every face rendered inline so the cube state is right there in chat.",
        reply: <ScrambleReply />,
    },
    {
        id: "time",
        tag: "/time",
        title: "Keep track of your times",
        desc: "Log every solve to your personal record. Pull up your 15 latest solves with your current Ao5 and Ao12, right inside Discord — no spreadsheet required.",
        reply: <TimeReply />,
    },
    {
        id: "stopwatch",
        tag: "/stopwatch",
        title: "Built-in stopwatch",
        desc: "Start, stop, +2, DNF, save or delete — every action a button. Each confirmed solve auto-logs to your timer history with no extra commands.",
        reply: <StopwatchReply />,
    },
    {
        id: "daily",
        tag: "/leaderboard",
        title: "Daily competitions",
        desc: "A server-wide daily scramble. Everyone solves the same cube, climbs the same leaderboard. Compete with your community without leaving the chat.",
        reply: <LeaderboardReply />,
    },
    {
        id: "solve",
        tag: "/solve · /check",
        title: "Solve it, or check it",
        desc: "Stuck on a scramble? Get a computer's solution for a 2×2, 3×3, Pyraminx or Skewb. Or type in your own solution and find out whether it works, on every puzzle. Only you see the answer.",
        reply: <SolutionReply />,
    },
    {
        id: "train",
        tag: "/train",
        title: "Algorithm trainer",
        desc: "Practice all 21 PLL, 57 OLL and 41 F2L cases with scrambles that lead right to them. Pick one case to drill, or get random ones to work on recognition. The algorithm is one button away.",
        reply: <TrainReply />,
    },
];

const FeatureRow = ({ feature, flip }) => (
    <article className="fg-row" data-flip={flip ? "true" : undefined}>
        <div className="fg-row-media">
            <div className="fg-row-glow" aria-hidden="true" />
            <div className="fg-row-frame">{feature.reply}</div>
        </div>
        <div className="fg-row-content">
            <span className="fg-tag">{feature.tag}</span>
            <h3 className="fg-row-title">{feature.title}</h3>
            <p className="fg-row-desc">{feature.desc}</p>
        </div>
    </article>
);

const FeaturesGrid = () => {
    return (
        <section className="fg-section">
            <div className="fg-inner">
                <header className="fg-header">
                    <div>
                        <div className="fg-eyebrow">What it does</div>
                        <h2 className="fg-title">
                            Everything a cubing server needs
                        </h2>
                    </div>
                    <p className="fg-lede">
                        Just slash commands, no setup. The bot meets your community where it
                        already is.
                    </p>
                </header>

                <div className="fg-rows">
                    {ROW_FEATURES.map((f, i) => (
                        <FeatureRow key={f.id} feature={f} flip={i % 2 === 1} />
                    ))}
                </div>

                <div className="fg-bottom-row">
                    <article className="fg-card">
                        <div className="fg-card-media">
                            <DualAlgPreview />
                        </div>
                        <div className="fg-card-body">
                            <span className="fg-tag">/oll · /pll</span>
                            <h3 className="fg-card-title">
                                OLL & PLL reference
                            </h3>
                            <p className="fg-card-desc">
                                All 57 OLL and 21 PLL cases at your fingertips, with
                                notation ready to copy into your timer.
                            </p>
                        </div>
                    </article>
                    <article className="fg-card fg-card-cta">
                        <div className="fg-card-body fg-card-cta-body">
                            <span className="fg-tag">/invite</span>
                            <h3 className="fg-card-title">Free for any server</h3>
                            <p className="fg-card-desc">
                                One slash command to invite. No paywall, no rate limits,
                                no nonsense.
                            </p>
                            <div className="fg-card-cta-actions">
                                <a
                                    className="fg-card-cta-btn"
                                    href="https://discord.com/oauth2/authorize?client_id=1197268536918278236"
                                >
                                    Add to Discord →
                                </a>
                                <Link
                                    className="fg-card-cta-link"
                                    href="/commands"
                                >
                                    See all commands
                                </Link>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default FeaturesGrid;
