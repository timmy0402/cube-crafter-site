import React from "react";
import "../../styles/Commands.css";

export const metadata = {
    title: "Commands",
    description: "Complete Cube Crafter command reference: /scramble, /stopwatch, /time, /solve, /check, /train, /daily, and more Discord bot commands.",
};

// The puzzles the bot supports, in the order its commands offer them. Mirrors infos
// in app/domain/puzzle/puzzle.go in cube-crafter-golang.
const PUZZLES = [
    "2x2", "3x3", "4x4", "5x5", "6x6", "7x7",
    "Pyraminx", "Square-1", "Megaminx", "Skewb", "Clock", "FTO",
    "3x3 one-handed", "3x3 blindfolded",
];

// The usages name each option as Discord shows it: see app/endpoints/command in
// cube-crafter-golang.
const commands = [
    {
        name: "/scramble",
        description: "Generates a random official WCA scramble and visual representation for the specified puzzle.",
        usage: "/scramble puzzle: 3x3"
    },
    {
        name: "/sessions",
        description: "Generates multiple scrambles of the same cube, 2x2 to 7x7. Up to 10 at a time, fewer for 5x5 and bigger.",
        usage: "/sessions puzzle: 3x3 count: 10"
    },
    {
        name: "/solve",
        description: "Finds a solution for a 2x2, 3x3, Pyraminx or Skewb scramble. A computer finds it, so it isn't a human method. Only you see the answer.",
        usage: "/solve puzzle: 3x3 scramble: R U2 F'"
    },
    {
        name: "/check",
        description: "Tells you whether your solution solves a scramble, for every puzzle. Only you see the answer.",
        usage: "/check puzzle: 3x3 scramble: R U2 F' solution: F U2 R'"
    },
    {
        name: "/stopwatch",
        description: "Launches an interactive stopwatch to record your solves directly in Discord. Automatically logs results. A solve can take up to 14 minutes.",
        usage: "/stopwatch arg: 3x3"
    },
    {
        name: "/time",
        description: "Displays your 15 most recent solves and calculates current averages (Ao5, Ao12) for a puzzle.",
        usage: "/time puzzle: 3x3"
    },
    {
        name: "/delete_time",
        description: "Removes a specific solve from your history using its unique TimeID (found in /time output).",
        usage: "/delete_time timeid: 12345"
    },
    {
        name: "/adjust_time",
        description: "Adjust a specific solve from your history by adding +2 or marking it DNF.",
        usage: "/adjust_time timeid: 123 operation: +2/DNF"
    },
    {
        name: "/oll",
        description: "View OLL (Orientation of the Last Layer) algorithms with visual guides. Supports filtering by group.",
        usage: "/oll arg: Dot"
    },
    {
        name: "/pll",
        description: "View PLL (Permutation of the Last Layer) algorithms with visual guides. Supports filtering by group.",
        usage: "/pll arg: Edges Only"
    },
    {
        name: "/train",
        description: "Practice PLL, OLL or F2L cases with 3x3 scrambles that lead to them. Name a case, or leave it out for random ones. A button shows the algorithm.",
        usage: "/train set: PLL case: T"
    },
    {
        name: "/personal_bests",
        description: "Show your personal records, including best single time and best averages for a specific puzzle.",
        usage: "/personal_bests puzzle: 3x3"
    },
    {
        name: "/daily",
        description: "Start your daily challenge! Generates today's official scramble for you to solve and submit.",
        usage: "/daily"
    },
    {
        name: "/reminder",
        description: "Daily reminder on your DM at any timezone you like",
        usage: "/reminder set/show/disable"
    },
    {
        name: "/leaderboard",
        description: "View the current server leaderboard for today's daily challenge.",
        usage: "/leaderboard"
    },
    {
        name: "/invite",
        description: "Generates an invite link to add Cube Crafter to your own Discord server.",
        usage: "/invite"
    },
    {
        name: "/help",
        description: "Provides a list of all available commands with descriptions and usage examples.",
        usage: "/help"
    }
];

const Commands = () => {
    return (
        <div className="commands-container">
            <div className="commands-header">
                <h1 className="commands-title">Commands Reference</h1>
                <p className="commands-subtitle">Master every feature of Cube Crafter</p>
            </div>

            <section className="commands-puzzles">
                <h2 className="commands-puzzles-title">Supported puzzles</h2>
                <ul className="commands-puzzles-list">
                    {PUZZLES.map((puzzle) => (
                        <li key={puzzle} className="commands-puzzle">{puzzle}</li>
                    ))}
                </ul>
                <p className="commands-puzzles-note">
                    /scramble, /stopwatch, /time, /personal_bests and /check work with all of them,
                    /sessions with 2x2 to 7x7, and /solve with 2x2, 3x3, Pyraminx and Skewb. One-handed
                    and blindfolded solves have their own times and personal bests. FTO is the Face
                    Turning Octahedron.
                </p>
            </section>

            <div className="commands-grid">
                {commands.map((cmd, index) => (
                    <div key={index} className="command-card">
                        <div className="command-name">{cmd.name}</div>
                        <p className="command-description">{cmd.description}</p>
                        <div className="command-usage">
                            <span className="usage-label">Example Usage</span>
                            <div className="usage-code">{cmd.usage}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Commands;
