import React from "react";
import Link from "next/link";
import ApiMenu from "@/components/ApiMenu";
import CopyButton from "@/components/CopyButton";
import ScrambleDemo from "@/components/ScrambleDemo";
import SectionLink from "@/components/SectionLink";
import TrainerDemo from "@/components/TrainerDemo";
import {
    ALGORITHM_SETS,
    API_URL,
    COLORS_EXAMPLE,
    ERROR_EXAMPLE,
    ERRORS,
    FACES,
    JS_EXAMPLE,
    LIMITS,
    MENU,
    NOTATION,
    PUZZLE_ENDPOINTS,
    PUZZLES,
    PYTHON_EXAMPLE,
    RESPONSE_EXAMPLE,
    SOLVER_ENDPOINTS,
    TRAINER_ENDPOINTS,
} from "./reference";
import "../../styles/ScrambleApi.css";

const PAGE_URL = "https://cubecrafter.app/scramble-api";
const TITLE = "Rubik's Cube Scramble API";
const DESCRIPTION =
    "Free REST API for scrambles of every WCA event, scramble images, solutions, and PLL, OLL and F2L practice. JSON, SVG or PNG. No API key.";

export const metadata = {
    title: TITLE,
    description: DESCRIPTION,
    // A page's openGraph replaces the one in layout.js, so it has to be complete.
    // The image comes from opengraph-image.js.
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: "./",
        siteName: "Cube Crafter",
        locale: "en_US",
        type: "website",
    },
};

// Describes the API to search engines (https://schema.org/WebAPI).
const JSON_LD = {
    "@context": "https://schema.org",
    "@type": "WebAPI",
    name: "Cube Crafter API",
    description: DESCRIPTION,
    url: PAGE_URL,
    documentation: PAGE_URL,
    isAccessibleForFree: true,
    provider: {
        "@type": "Organization",
        name: "Cube Crafter",
        url: "https://cubecrafter.app",
    },
};

// tabIndex lets keyboard users scroll code that is wider than the box.
const Code = ({ label, children }) => (
    <pre className="sa-code" tabIndex={0} role="region" aria-label={label}>
        <code>{children}</code>
    </pre>
);

// Code with a copy button beside it, so the button never covers the code.
const CopyableCode = ({ label, children }) => (
    <div className="sa-copyable">
        <Code label={label}>{children}</Code>
        <CopyButton text={children} label={label} />
    </div>
);

const CodeList = ({ items }) =>
    items.map((item, index) => (
        <React.Fragment key={item}>
            {index > 0 && ", "}
            <code>{item}</code>
        </React.Fragment>
    ));

const Endpoint = ({ endpoint }) => (
    <article id={endpoint.id} className="sa-section sa-endpoint">
        <h3>{endpoint.title}</h3>
        <div className="sa-path">
            <span className="sa-method">GET</span> <code>{endpoint.path}</code>
        </div>
        <p>{endpoint.description}</p>
        {endpoint.params.length > 0 && (
            <dl className="sa-params">
                {endpoint.params.map((param) => (
                    <div key={param.name} className="sa-param">
                        <dt>
                            <code>{param.name}</code>{" "}
                            <span className="sa-param-note">{param.required ? "required" : "optional"}</span>
                        </dt>
                        <dd>{param.description}</dd>
                    </div>
                ))}
            </dl>
        )}
        <CopyableCode label={`Example request: ${endpoint.title}`}>{`curl "${API_URL}${endpoint.example}"`}</CopyableCode>
        {endpoint.response && <Code label={`Example response: ${endpoint.title}`}>{endpoint.response}</Code>}
    </article>
);

const ScrambleApi = () => {
    return (
        <div className="sa-container">
            <script
                type="application/ld+json"
                // "<" is escaped so the text can never close the script tag.
                dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
            />

            <ApiMenu groups={MENU} />

            {/* The ids of the sections are in MENU in reference.js, in the same order. */}
            <div className="sa-content">
                <header className="sa-header">
                    <h1 className="sa-title">Rubik&apos;s Cube Scramble API</h1>
                    <p className="sa-subtitle">
                        A free REST API that generates WCA scrambles, draws the scrambled puzzle, solves it and
                        helps you practice algorithms. For timers, websites, apps and bots. No API key and no
                        sign-up.
                    </p>
                    <div className="sa-base">
                        <span className="sa-base-label">Base URL</span>
                        <code>{API_URL}</code>
                    </div>
                </header>

                <section className="sa-group">
                    <h2>Getting started</h2>

                    <section id="quick-start" className="sa-section">
                        <h3>Quick start</h3>
                        <p>
                            Ask for a scramble with a plain <code>GET</code> request. This one is for a 3x3:
                        </p>
                        <CopyableCode label="Quick start request">{`curl "${API_URL}/v1/puzzles/333/scrambles"`}</CopyableCode>
                        <p>You get JSON back, with the scramble and links to its picture:</p>
                        <Code label="Quick start response">{RESPONSE_EXAMPLE}</Code>
                        <p>
                            Scrambles are made with{" "}
                            <a href="https://github.com/thewca/tnoodle-lib" target="_blank" rel="noopener noreferrer">TNoodle</a>,
                            the World Cube Association&apos;s own scramble library. You can call the API from a server or
                            straight from a web page: it accepts requests from any website (CORS).
                        </p>
                    </section>

                    <section id="puzzles" className="sa-section">
                        <h3>Supported events</h3>
                        <p>
                            Events are named by their WCA event ID. Capital letters work too. Every event has scrambles,
                            pictures and the solution check. Some also have a <SectionLink id="solve">solver</SectionLink>.
                        </p>
                        <table className="sa-table">
                            <thead>
                                <tr><th scope="col">ID</th><th scope="col">Event</th><th scope="col">Solver</th></tr>
                            </thead>
                            <tbody>
                                {PUZZLES.map((puzzle) => (
                                    <tr key={puzzle.id}>
                                        <td><code>{puzzle.id}</code></td>
                                        <td>{puzzle.name}</td>
                                        <td>{puzzle.solver ? "Yes" : "No"}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <ul>
                            <li>
                                <strong>You get the scrambles of the event,</strong> not just of its puzzle. Blindfolded
                                ones end in a random orientation, for example.
                            </li>
                            <li>
                                <strong>For Multi-Blind,</strong> each scramble is one cube of the attempt.
                            </li>
                            <li>
                                <strong>The Face Turning Octahedron</strong> is an official WCA event from January 2027.
                            </li>
                        </ul>
                    </section>
                </section>

                <section id="endpoints" className="sa-group">
                    <h2>Scrambles and pictures</h2>

                    <section id="try-it" className="sa-section">
                        <h3>Try the scramble generator</h3>
                        <p>
                            Pick an event and generate a scramble. Then solve it, or change the colors of the
                            stickers. Your browser calls the API directly.
                        </p>
                        <ScrambleDemo apiUrl={API_URL} puzzles={PUZZLES} />
                    </section>

                    {PUZZLE_ENDPOINTS.map((endpoint) => (
                        <Endpoint key={endpoint.id} endpoint={endpoint} />
                    ))}

                    <section id="images" className="sa-section">
                        <h3>Using pictures</h3>
                        <p>
                            Every scramble comes with two picture links. The picture is drawn when you open one, so it
                            costs nothing if you only need the text.
                        </p>
                        <ul>
                            <li><strong>SVG</strong> suits websites: it stays sharp at any size.</li>
                            <li><strong>PNG</strong> suits Discord bots and apps that can&apos;t show SVG. Add <code>&amp;width=500</code> to the link to choose the size.</li>
                            <li><strong>The links are relative.</strong> Put <code>{API_URL}</code> in front.</li>
                            <li>
                                <strong>Use the links as they are.</strong> If you build your own, percent-encode the whole
                                scramble. Megaminx scrambles contain <code>++</code> and line breaks, and a bare{" "}
                                <code>+</code> in a URL means a space.
                            </li>
                            <li><strong>Pictures can be cached for a year.</strong> The same link always gives the same picture. Scrambles are never cached.</li>
                        </ul>
                    </section>

                    <section id="colors" className="sa-section">
                        <h3>Sticker colors</h3>
                        <p>
                            Add <code>colors</code> to either picture link to draw a puzzle with other stickers. Write
                            each face, a colon and the color as 6 hex digits without <code>#</code>, with commas in
                            between:
                        </p>
                        <CopyableCode label="Sticker colors request">{`curl "${API_URL}${COLORS_EXAMPLE}"`}</CopyableCode>
                        <p>
                            The names are the <code>faces</code> in the <SectionLink id="list-events">list of events</SectionLink>.
                            Capital letters matter.
                        </p>
                        <table className="sa-table">
                            <thead>
                                <tr><th scope="col">Puzzle</th><th scope="col">Faces</th></tr>
                            </thead>
                            <tbody>
                                {FACES.map((row) => (
                                    <tr key={row.puzzles}>
                                        <td>{row.puzzles}</td>
                                        <td><CodeList items={row.names} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                </section>

                <section className="sa-group">
                    <h2>Solver</h2>

                    {SOLVER_ENDPOINTS.map((endpoint) => (
                        <Endpoint key={endpoint.id} endpoint={endpoint} />
                    ))}

                    <section id="notation" className="sa-section">
                        <h3>Move notation</h3>
                        <p>
                            People write more kinds of moves than scrambles contain, so <SectionLink id="solve">solve</SectionLink> and{" "}
                            <SectionLink id="check">check</SectionLink> take some extra ones for cubes. Pictures don&apos;t take
                            them all:
                        </p>
                        <table className="sa-table">
                            <thead>
                                <tr><th scope="col">Moves</th><th scope="col">Cubes</th><th scope="col">In pictures</th></tr>
                            </thead>
                            <tbody>
                                {NOTATION.map((row) => (
                                    <tr key={row.moves[0]}>
                                        <td><CodeList items={row.moves} /></td>
                                        <td>{row.cubes}</td>
                                        <td>{row.pictures}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <p>
                            On bigger cubes, write <code>Rw</code> or <code>3Rw</code>. <code>M</code> and{" "}
                            <code>r</code> are refused there, because they don&apos;t mean the same to everybody. Puzzles
                            that aren&apos;t cubes only take the notation of their own scrambles.
                        </p>
                    </section>
                </section>

                <section className="sa-group">
                    <h2>Trainer</h2>

                    <section id="try-trainer" className="sa-section">
                        <h3>Try the algorithm trainer</h3>
                        <p>
                            Get a scramble that leads straight to a PLL, OLL or F2L case, and practice that one
                            algorithm. The scrambles don&apos;t give the case away.
                        </p>
                        <TrainerDemo apiUrl={API_URL} sets={ALGORITHM_SETS} />
                    </section>

                    {TRAINER_ENDPOINTS.map((endpoint) => (
                        <Endpoint key={endpoint.id} endpoint={endpoint} />
                    ))}

                    <table className="sa-table">
                        <thead>
                            <tr><th scope="col">Set</th><th scope="col">Cases</th><th scope="col">Case IDs</th></tr>
                        </thead>
                        <tbody>
                            {ALGORITHM_SETS.map((set) => (
                                <tr key={set.id}>
                                    <td><code>{set.id}</code></td>
                                    <td>{set.cases.length}</td>
                                    <td>{set.caseIds}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <ul>
                        <li>
                            <strong>Scramble with the usual grip.</strong> The case ends up on the <code>U</code> face,
                            with the solved part at the bottom. An F2L pair belongs in the front right slot.
                        </li>
                        <li>
                            <strong>The rest is random:</strong> turns of the last layer, the PLL under an OLL case, and
                            the last layer above an F2L case.
                        </li>
                        <li>
                            <strong>OLL and F2L numbers</strong> are those of{" "}
                            <a href="https://speedcubedb.com/a/3x3" target="_blank" rel="noopener noreferrer">SpeedCubeDB</a>.
                            Some lists count a solved F2L pair as number 37, so their 38 to 42 are 37 to 41 here.
                        </li>
                    </ul>
                </section>

                <section className="sa-group">
                    <h2>Reference</h2>

                    <section id="examples" className="sa-section">
                        <h3>Code examples</h3>
                        <h4>JavaScript</h4>
                        <CopyableCode label="JavaScript example">{JS_EXAMPLE}</CopyableCode>
                        <h4>Python</h4>
                        <CopyableCode label="Python example">{PYTHON_EXAMPLE}</CopyableCode>
                    </section>

                    <section id="limits" className="sa-section">
                        <h3>Errors and limits</h3>
                        <p>
                            Errors are JSON (<code>application/problem+json</code>), and <code>detail</code> says what is wrong:
                        </p>
                        <Code label="Error response">{ERROR_EXAMPLE}</Code>
                        <table className="sa-table">
                            <thead>
                                <tr><th scope="col">Status</th><th scope="col">When</th></tr>
                            </thead>
                            <tbody>
                                {ERRORS.map((error) => (
                                    <tr key={error.status}>
                                        <td><code>{error.status}</code></td>
                                        <td>{error.when}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <table className="sa-table">
                            <thead>
                                <tr><th scope="col">Limit</th><th scope="col">Value</th></tr>
                            </thead>
                            <tbody>
                                {LIMITS.map((limit) => (
                                    <tr key={limit.name}>
                                        <td>{limit.name}</td>
                                        <td>{limit.value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <p>
                            In a web page, a 429 looks like a network error: <code>fetch</code> fails and you can&apos;t read
                            the status, because that answer has no CORS header. Wait a moment and try again.
                        </p>
                    </section>

                    <section id="more" className="sa-section">
                        <h3>More</h3>
                        <ul>
                            <li><a href={`${API_URL}/docs`} target="_blank" rel="noopener noreferrer">Interactive API reference (Swagger)</a></li>
                            <li><a href={`${API_URL}/v3/api-docs`} target="_blank" rel="noopener noreferrer">OpenAPI definition</a>, for generating a client</li>
                            <li><a href="https://github.com/timmy0402/cube-crafter-api" target="_blank" rel="noopener noreferrer">Source code on GitHub</a></li>
                            <li><a href="https://discord.gg/sq4Qa9vavc" target="_blank" rel="noopener noreferrer">Community server</a>, for questions and problems</li>
                            <li>Want scrambles in Discord without writing code? See the <Link href="/commands">bot&apos;s commands</Link>.</li>
                        </ul>
                    </section>
                </section>
            </div>
        </div>
    );
};

export default ScrambleApi;
