import React from "react";
import Link from "next/link";
import CopyButton from "@/components/CopyButton";
import ScrambleDemo from "@/components/ScrambleDemo";
import "../../styles/ScrambleApi.css";

const API_URL = "https://api.cubecrafter.app";
const PAGE_URL = "https://cubecrafter.app/scramble-api";
const TITLE = "Rubik's Cube Scramble API";
const DESCRIPTION =
    "Free REST API for WCA scrambles and scramble images. 2x2 to 7x7, Megaminx, Pyraminx, Square-1, Skewb and Clock, as JSON, SVG or PNG. No API key.";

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

const SECTIONS = [
    { id: "quick-start", label: "Quick start" },
    { id: "try-it", label: "Try it" },
    { id: "endpoints", label: "Endpoints" },
    { id: "puzzles", label: "Puzzles" },
    { id: "images", label: "Images" },
    { id: "examples", label: "Code examples" },
    { id: "limits", label: "Errors and limits" },
];

// Everything below mirrors the cube-crafter-api repo (PuzzleController.kt,
// Puzzle.kt and deploy/lightsail/traefik/dynamic.yml). Update it by hand when
// the API changes.
const PUZZLES = [
    { id: "222", name: "2x2x2 Cube" },
    { id: "333", name: "3x3x3 Cube" },
    { id: "444", name: "4x4x4 Cube" },
    { id: "555", name: "5x5x5 Cube" },
    { id: "666", name: "6x6x6 Cube" },
    { id: "777", name: "7x7x7 Cube" },
    { id: "minx", name: "Megaminx" },
    { id: "pyram", name: "Pyraminx" },
    { id: "sq1", name: "Square-1" },
    { id: "skewb", name: "Skewb" },
    { id: "clock", name: "Clock" },
];

const PUZZLE_ID = {
    name: "id",
    required: true,
    description: "The puzzle's WCA event ID, such as 333 or minx.",
};
const SCRAMBLE = {
    name: "scramble",
    required: true,
    description: "The scramble to draw, percent-encoded. At most 1000 characters.",
};

const ENDPOINTS = [
    {
        path: "/v1/puzzles",
        title: "List the puzzles",
        description: "Returns every supported puzzle with its id and name.",
        params: [],
        example: "/v1/puzzles",
    },
    {
        path: "/v1/puzzles/{id}/scrambles",
        title: "Generate scrambles",
        description: "Returns new random scrambles, each with links to its picture as SVG and PNG.",
        params: [
            PUZZLE_ID,
            { name: "count", required: false, description: "How many scrambles, 1 to 25. The default is 1." },
        ],
        example: "/v1/puzzles/333/scrambles?count=5",
    },
    {
        path: "/v1/puzzles/{id}/image.svg",
        title: "Draw a scramble as SVG",
        description: "Returns a picture of the puzzle after the scramble. It works with your own scrambles too.",
        params: [PUZZLE_ID, SCRAMBLE],
        example: "/v1/puzzles/333/image.svg?scramble=R%20U2%20F%27",
    },
    {
        path: "/v1/puzzles/{id}/image.png",
        title: "Draw a scramble as PNG",
        description: "The same picture as a PNG, at the width you ask for.",
        params: [
            PUZZLE_ID,
            SCRAMBLE,
            { name: "width", required: false, description: "Width in pixels, 50 to 1000. The height follows from it." },
        ],
        example: "/v1/puzzles/333/image.png?scramble=R%20U2%20F%27&width=500",
    },
];

const ERRORS = [
    { status: "400", when: "count or width is out of range, or scramble is missing, too long or not valid for that puzzle." },
    { status: "404", when: "The puzzle ID isn't one of the supported ones." },
    { status: "429", when: "Too many requests. This one is plain text, not JSON. Wait for the seconds given in Retry-After." },
];

const LIMITS = [
    { name: "Scrambles per request", value: "25" },
    { name: "Requests per IP address", value: "60 a minute, in bursts of up to 30" },
    { name: "Requests at the same time", value: "4 per IP address" },
];

const RESPONSE_EXAMPLE = `{
  "puzzle": "333",
  "scrambles": [
    {
      "scramble": "R U2 F'",
      "images": {
        "svg": "/v1/puzzles/333/image.svg?scramble=R%20U2%20F%27",
        "png": "/v1/puzzles/333/image.png?scramble=R%20U2%20F%27"
      }
    }
  ]
}`;

const ERROR_EXAMPLE = `{
  "title": "Bad Request",
  "status": 400,
  "detail": "count must be between 1 and 25"
}`;

const JS_EXAMPLE = `const API = "${API_URL}";

const response = await fetch(\`\${API}/v1/puzzles/333/scrambles\`);
if (!response.ok) throw new Error(\`The API answered \${response.status}\`);

const { scrambles } = await response.json();
console.log(scrambles[0].scramble);
console.log(API + scrambles[0].images.svg);`;

const PYTHON_EXAMPLE = `import requests

API = "${API_URL}"

response = requests.get(f"{API}/v1/puzzles/333/scrambles", params={"count": 5})
response.raise_for_status()

for item in response.json()["scrambles"]:
    print(item["scramble"])
    print(API + item["images"]["png"] + "&width=500")`;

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

const Endpoint = ({ endpoint }) => (
    <article className="sa-endpoint">
        <h3 className="sa-endpoint-title">{endpoint.title}</h3>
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

            <header className="sa-header">
                <h1 className="sa-title">Rubik&apos;s Cube Scramble API</h1>
                <p className="sa-subtitle">
                    A free REST API that generates WCA scrambles and draws the scrambled puzzle, for
                    timers, websites, apps and bots. No API key and no sign-up.
                </p>
                <div className="sa-base">
                    <span className="sa-base-label">Base URL</span>
                    <code>{API_URL}</code>
                </div>
            </header>

            <nav className="sa-toc" aria-label="On this page">
                {SECTIONS.map((section) => (
                    <a key={section.id} href={`#${section.id}`}>{section.label}</a>
                ))}
            </nav>

            <section id="quick-start" className="sa-section">
                <h2>Quick start</h2>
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

            <section id="try-it" className="sa-section">
                <h2>Try the scramble generator</h2>
                <p>Pick a puzzle and generate a scramble. Your browser calls the API directly.</p>
                <ScrambleDemo apiUrl={API_URL} puzzles={PUZZLES} />
            </section>

            <section id="endpoints" className="sa-section">
                <h2>Endpoints</h2>
                {ENDPOINTS.map((endpoint) => (
                    <Endpoint key={endpoint.path} endpoint={endpoint} />
                ))}
            </section>

            <section id="puzzles" className="sa-section">
                <h2>Supported puzzles</h2>
                <p>Puzzles are named by their WCA event ID. Capital letters work too.</p>
                <table className="sa-table">
                    <thead>
                        <tr><th scope="col">ID</th><th scope="col">Puzzle</th></tr>
                    </thead>
                    <tbody>
                        {PUZZLES.map((puzzle) => (
                            <tr key={puzzle.id}>
                                <td><code>{puzzle.id}</code></td>
                                <td>{puzzle.name}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section id="images" className="sa-section">
                <h2>Scramble images</h2>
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

            <section id="examples" className="sa-section">
                <h2>Code examples</h2>
                <h3>JavaScript</h3>
                <CopyableCode label="JavaScript example">{JS_EXAMPLE}</CopyableCode>
                <h3>Python</h3>
                <CopyableCode label="Python example">{PYTHON_EXAMPLE}</CopyableCode>
            </section>

            <section id="limits" className="sa-section">
                <h2>Errors and limits</h2>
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

            <section className="sa-section">
                <h2>More</h2>
                <ul>
                    <li><a href={`${API_URL}/docs`} target="_blank" rel="noopener noreferrer">Interactive API reference (Swagger)</a></li>
                    <li><a href={`${API_URL}/v3/api-docs`} target="_blank" rel="noopener noreferrer">OpenAPI definition</a>, for generating a client</li>
                    <li><a href="https://github.com/timmy0402/cube-crafter-api" target="_blank" rel="noopener noreferrer">Source code on GitHub</a></li>
                    <li><a href="https://discord.gg/sq4Qa9vavc" target="_blank" rel="noopener noreferrer">Community server</a>, for questions and problems</li>
                    <li>Want scrambles in Discord without writing code? See the <Link href="/commands">bot&apos;s commands</Link>.</li>
                </ul>
            </section>
        </div>
    );
};

export default ScrambleApi;
