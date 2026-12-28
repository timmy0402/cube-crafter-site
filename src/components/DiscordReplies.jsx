import React from "react";
import Image from "next/image";
import "../styles/DiscordReplies.css";

// Sample bot replies, drawn in HTML so they stay sharp and follow the theme.
// The titles, wording, accent colors and buttons copy the bot's own code
// (app/endpoints/embed, and timer.go and train.go in app/endpoints/component, in
// cube-crafter-golang). Update them here when they change there.

const SAMPLE_USER = "S1lightly";

// Where each face goes in the picture of a cube.
const NET = [
    { face: "U", col: 1, row: 0 },
    { face: "L", col: 0, row: 1 },
    { face: "F", col: 1, row: 1 },
    { face: "R", col: 2, row: 1 },
    { face: "B", col: 3, row: 1 },
    { face: "D", col: 1, row: 2 },
];

// The cube after SCRAMBLE, one letter per sticker, each face read left to right
// and top to bottom. Change the two together, or the picture will be wrong.
const SCRAMBLE = "B2 U2 F2 D L2 F2 R2 U2 R2 L D' B2 D B L' F' R' U F";
const SCRAMBLED_CUBE = {
    U: "ryyrwrowb",
    L: "gbgrooogr",
    F: "wgwygybwg",
    R: "rworrbryo",
    B: "bbwwbggbw",
    D: "yoyoygboy",
};
// Solves SCRAMBLE: change it with the scramble. It comes from the API's
// /solution, and its /check can tell whether another one is right.
const SOLUTION = "R U' F' B2 R2 B D' L B L' R2 F2 D B2 U' R2 U L2 D' F2 L2";

// A /train scramble that leads to the T perm, and the cube after it. Change these
// together too.
const TRAIN_SCRAMBLE = "B' R2 F2 B2 L2 B' L2 D' L2 D F2 B2 R2 D' R2 D B2 U";
const TRAIN_CUBE = {
    U: "wwwwwwwww",
    L: "roroooooo",
    F: "bbogggggg",
    R: "grbrrrrrr",
    B: "oggbbbbbb",
    D: "yyyyyyyyy",
};

// Newest first, as /time lists them.
const SOLVES = [
    { id: 4183, time: "11.84s" },
    { id: 4180, time: "13.27s" },
    { id: 4176, time: "12.65s" },
    { id: 4171, time: "14.92s (+2)" },
    { id: 4169, time: "12.08s" },
    { id: 4152, time: "13.51s" },
    { id: 4149, time: "12.90s" },
    { id: 4147, time: "15.36s (DNF)" },
    { id: 4144, time: "11.97s" },
    { id: 4131, time: "13.74s" },
    { id: 4128, time: "12.43s" },
    { id: 4126, time: "13.06s" },
    { id: 4119, time: "14.20s" },
    { id: 4117, time: "12.71s" },
    { id: 4112, time: "13.88s" },
];
// Worked out from SOLVES by the WCA rules: update them with the list.
const AO5 = "12.67s";
const AO12 = "13.05s";

const STANDINGS = [
    { name: "tobi", time: "9.71s" },
    { name: SAMPLE_USER, time: "11.84s" },
    { name: "petra.w", time: "13.20s" },
    { name: "cubing_leo", time: "15.48s (+2)" },
    { name: "ananya", time: "18.02s" },
    { name: "slowsolver", time: "31.55s" },
];

const TIMER_READY = [
    { label: "Start", style: "success" },
    { label: "Stop", style: "secondary" },
    { label: "Cancel", style: "danger" },
];
const TIMER_REVIEW = [
    { label: "Confirm", style: "success" },
    { label: "+2", style: "secondary" },
    { label: "DNF", style: "danger" },
    { label: "Delete", style: "danger" },
];
const TRAIN_BUTTONS = [
    { label: "Show algorithm", style: "secondary" },
    { label: "Next", style: "primary" },
];

// Reply is one message from the bot. It is a picture of a reply, not a working
// one: screen readers get label, and the buttons are plain text, so nothing in
// it can be focused. isPrivate is for replies only the user of the command sees.
const Reply = ({ command, label, color, title, footer, buttons, isPrivate, children }) => (
    <div className="dr-reply" role="img" aria-label={label}>
        <Image
            className="dr-avatar"
            src="/images/logo.webp"
            alt=""
            width={40}
            height={40}
        />
        <div className="dr-body">
            <div className="dr-used">
                {SAMPLE_USER} used <span className="dr-command">{command}</span>
            </div>
            <div className="dr-author">
                Cube Crafter <span className="dr-app">APP</span>
            </div>
            <div className="dr-embed" data-color={color}>
                <div className="dr-title">{title}</div>
                {children}
                {footer && <div className="dr-footer">{footer}</div>}
            </div>
            {buttons && (
                <div className="dr-buttons">
                    {buttons.map((b) => (
                        <span key={b.label} className="dr-button" data-style={b.style}>
                            {b.label}
                        </span>
                    ))}
                </div>
            )}
            {isPrivate && <div className="dr-private">Only you can see this</div>}
        </div>
    </div>
);

const Field = ({ name, children }) => (
    <div className="dr-field">
        <div className="dr-field-name">{name}</div>
        {children}
    </div>
);

const CubeNet = ({ cube }) => (
    <svg className="dr-net" viewBox="0 0 129 97" aria-hidden="true">
        {NET.map(({ face, col, row }) => (
            <g key={face} transform={`translate(${col * 32.5 + 0.25} ${row * 32.5 + 0.5})`}>
                <rect className="dr-net-frame" width="31" height="31" rx="1.5" />
                {[...cube[face]].map((c, i) => (
                    <rect
                        key={i}
                        className="dr-net-sticker"
                        data-color={c}
                        x={1.5 + (i % 3) * 9.5}
                        y={1.5 + Math.floor(i / 3) * 9.5}
                        width="9"
                        height="9"
                        rx="1"
                    />
                ))}
            </g>
        ))}
    </svg>
);

export const ScrambleReply = () => (
    <Reply
        command="/scramble"
        label="Example reply to /scramble: a 3x3 scramble, a picture of the scrambled cube, and Start, Stop and Cancel buttons."
        color="azure"
        title="Your 3x3 Scramble"
        buttons={TIMER_READY}
    >
        <div className="dr-text">{SCRAMBLE}</div>
        <CubeNet cube={SCRAMBLED_CUBE} />
    </Reply>
);

export const SolutionReply = () => (
    <Reply
        command="/solve"
        label="Example reply to /solve: a 3x3 scramble and the moves that solve it. Only the person who used the command sees it."
        color="azure"
        title="Your 3x3 Solution"
        footer="Found by a computer, not a human method."
        isPrivate
    >
        <div className="dr-text">
            <strong>Scramble</strong>
            <div>{SCRAMBLE}</div>
        </div>
        <div className="dr-text">
            <strong>Solution</strong> ({SOLUTION.split(" ").length} moves)
            <div>{SOLUTION}</div>
        </div>
    </Reply>
);

export const TrainReply = () => (
    <Reply
        command="/train"
        label="Example reply to /train: a 3x3 scramble that leads to the T perm, a picture of the scrambled cube, and Show algorithm and Next buttons."
        color="green"
        title="Your PLL T Scramble"
        footer="Don't turn the cube over after scrambling: the case is on top."
        buttons={TRAIN_BUTTONS}
    >
        <div className="dr-text">{TRAIN_SCRAMBLE}</div>
        <CubeNet cube={TRAIN_CUBE} />
    </Reply>
);

export const TimeReply = () => (
    <Reply
        command="/time"
        label={`Example reply to /time: a list of recent 3x3 solves with their IDs, an Ao5 of ${AO5} and an Ao12 of ${AO12}.`}
        color="blue"
        title={`${SAMPLE_USER}'s 3x3 Solve Times`}
    >
        <div className="dr-text">
            Showing your 15 most recent solves for <strong>3x3</strong>.
        </div>
        <div className="dr-fields">
            <Field name="ID">
                {SOLVES.map((s) => (
                    <div key={s.id}>{s.id}</div>
                ))}
            </Field>
            <Field name="Time">
                {SOLVES.map((s) => (
                    <div key={s.id}>{s.time}</div>
                ))}
            </Field>
            <Field name="Stats">
                <div>
                    <strong>Ao5:</strong> {AO5}
                </div>
                <div>
                    <strong>Ao12:</strong> {AO12}
                </div>
            </Field>
        </div>
    </Reply>
);

export const StopwatchReply = () => (
    <Reply
        command="/stopwatch"
        label="Example of /stopwatch after a solve: a time of 11.84 seconds, with Confirm, +2, DNF and Delete buttons."
        color="orange"
        title="Review Result"
        buttons={TIMER_REVIEW}
    >
        <div className="dr-text">
            Time: <strong>{SOLVES[0].time}</strong>
        </div>
        <div className="dr-text">Confirm to save, or adjust status.</div>
    </Reply>
);

export const LeaderboardReply = () => (
    <Reply
        command="/leaderboard"
        label="Example reply to /leaderboard: six members of a server ranked by their time in today's daily challenge."
        color="blue"
        title="Cube Club's Daily Leaderboard"
    >
        <div className="dr-text">Today&apos;s solve time leaderboard of the server</div>
        <div className="dr-fields">
            <Field name="Name">
                {STANDINGS.map((s) => (
                    <div key={s.name}>{s.name}</div>
                ))}
            </Field>
            <Field name="Time">
                {STANDINGS.map((s) => (
                    <div key={s.name}>{s.time}</div>
                ))}
            </Field>
        </div>
    </Reply>
);
