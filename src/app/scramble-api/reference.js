// What the /scramble-api page documents. Everything here mirrors the
// cube-crafter-api repo: PuzzleController.kt, Puzzle.kt, CubeNotation.kt,
// TrainerController.kt, AlgorithmSet.kt and deploy/lightsail/traefik/dynamic.yml.
// Update it by hand when the API changes.

export const API_URL = "https://api.cubecrafter.app";

// The menu on the left, in the order of the page. Each id is a section in page.js.
// People may have linked to them, so don't rename one without a reason.
export const MENU = [
    {
        label: "Getting started",
        items: [
            { id: "quick-start", label: "Quick start" },
            { id: "puzzles", label: "Supported events" },
        ],
    },
    {
        label: "Scrambles and pictures",
        items: [
            { id: "try-it", label: "Try it" },
            { id: "list-events", label: "List events" },
            { id: "generate-scrambles", label: "Generate scrambles" },
            { id: "image-svg", label: "SVG picture" },
            { id: "image-png", label: "PNG picture" },
            { id: "images", label: "Using pictures" },
            { id: "colors", label: "Sticker colors" },
        ],
    },
    {
        label: "Solver",
        items: [
            { id: "solve", label: "Solve a scramble" },
            { id: "check", label: "Check a solution" },
            { id: "notation", label: "Move notation" },
        ],
    },
    {
        label: "Trainer",
        items: [
            { id: "try-trainer", label: "Try it" },
            { id: "trainer-cases", label: "List cases" },
            { id: "trainer-scrambles", label: "Generate trainer scrambles" },
        ],
    },
    {
        label: "Reference",
        items: [
            { id: "examples", label: "Code examples" },
            { id: "limits", label: "Errors and limits" },
            { id: "more", label: "More" },
        ],
    },
];

// The faces the colors parameter takes, with the color each has without it. The
// API only returns the names. The colors are TNoodle's: getDefaultColorScheme in
// its puzzle classes, version 0.20.2.
const CUBE_COLORS = { U: "ffffff", R: "ff0000", F: "00ff00", D: "ffff00", L: "ff8000", B: "0000ff" };
const SQUARE_ONE_COLORS = { U: "ffff00", R: "00ff00", F: "ff0000", D: "ffffff", L: "0000ff", B: "ff8000" };
const SKEWB_COLORS = { U: "ffffff", R: "0000ff", F: "ff0000", D: "ffff00", L: "00ff00", B: "ff8000" };
const PYRAMINX_COLORS = { F: "00ff00", L: "ff0000", R: "0000ff", D: "ffff00" };
const MEGAMINX_COLORS = {
    U: "ffffff", R: "dd0000", F: "006600", L: "8a1aff", BL: "ffcc00", BR: "0000b3",
    D: "999999", DR: "ffffb3", DBR: "ff99ff", B: "71e600", DBL: "ff8433", DL: "88ddff",
};
const FTO_COLORS = {
    U: "ffffff", R: "ff0000", F: "00ff00", L: "7c029e",
    D: "ffff00", B: "0000ff", BL: "ff8000", BR: "808080",
};
const CLOCK_COLORS = {
    Front: "113366", FrontClock: "ccddee", FrontTopClock: "ffcc44",
    FrontHand: "113366", FrontHandBorder: "113366", FrontPin: "88aacc",
    Back: "ccddee", BackClock: "113366", BackTopClock: "cc6600",
    BackHand: "ccddee", BackHandBorder: "ccddee", BackPin: "446699",
};

// solver: whether /solution works for the event.
export const PUZZLES = [
    { id: "222", name: "2x2x2 Cube", colors: CUBE_COLORS, solver: true },
    { id: "333", name: "3x3x3 Cube", colors: CUBE_COLORS, solver: true },
    { id: "444", name: "4x4x4 Cube", colors: CUBE_COLORS, solver: false },
    { id: "555", name: "5x5x5 Cube", colors: CUBE_COLORS, solver: false },
    { id: "666", name: "6x6x6 Cube", colors: CUBE_COLORS, solver: false },
    { id: "777", name: "7x7x7 Cube", colors: CUBE_COLORS, solver: false },
    { id: "minx", name: "Megaminx", colors: MEGAMINX_COLORS, solver: false },
    { id: "pyram", name: "Pyraminx", colors: PYRAMINX_COLORS, solver: true },
    { id: "sq1", name: "Square-1", colors: SQUARE_ONE_COLORS, solver: false },
    { id: "skewb", name: "Skewb", colors: SKEWB_COLORS, solver: true },
    { id: "clock", name: "Clock", colors: CLOCK_COLORS, solver: false },
    { id: "333bf", name: "3x3x3 Blindfolded", colors: CUBE_COLORS, solver: true },
    { id: "333fm", name: "3x3x3 Fewest Moves", colors: CUBE_COLORS, solver: true },
    { id: "333oh", name: "3x3x3 One-Handed", colors: CUBE_COLORS, solver: true },
    { id: "444bf", name: "4x4x4 Blindfolded", colors: CUBE_COLORS, solver: false },
    { id: "555bf", name: "5x5x5 Blindfolded", colors: CUBE_COLORS, solver: false },
    { id: "333mbf", name: "3x3x3 Multi-Blind", colors: CUBE_COLORS, solver: true },
    { id: "fto", name: "Face Turning Octahedron", colors: FTO_COLORS, solver: false },
];

export const FACES = [
    { puzzles: "All cubes, Square-1, Skewb", names: Object.keys(CUBE_COLORS) },
    { puzzles: "Pyraminx", names: Object.keys(PYRAMINX_COLORS) },
    { puzzles: "Megaminx", names: Object.keys(MEGAMINX_COLORS) },
    { puzzles: "Face Turning Octahedron", names: Object.keys(FTO_COLORS) },
    { puzzles: "Clock", names: Object.keys(CLOCK_COLORS) },
];

const PLL_CASES = [
    "Aa", "Ab", "E", "F", "Ga", "Gb", "Gc", "Gd", "H", "Ja", "Jb",
    "Na", "Nb", "Ra", "Rb", "T", "Ua", "Ub", "V", "Y", "Z",
];

// OLL and F2L cases are named by their number, from 1.
const numberedCases = (set, count) =>
    Array.from({ length: count }, (_, index) => ({ id: `${index + 1}`, name: `${set} ${index + 1}` }));

export const ALGORITHM_SETS = [
    {
        id: "pll",
        name: "PLL",
        caseIds: "Aa to Z",
        cases: PLL_CASES.map((id) => ({ id, name: `${id} perm` })),
    },
    { id: "oll", name: "OLL", caseIds: "1 to 57", cases: numberedCases("OLL", 57) },
    { id: "f2l", name: "F2L", caseIds: "1 to 41", cases: numberedCases("F2L", 41) },
];

const PUZZLE_ID = {
    name: "id",
    required: true,
    description: "The WCA event ID, such as 333 or minx.",
};
const SET_ID = {
    name: "set",
    required: true,
    description: "The algorithm set: pll, oll or f2l.",
};
const SCRAMBLE = {
    name: "scramble",
    required: true,
    description: "The scramble, percent-encoded. At most 1000 characters.",
};
const COLORS = {
    name: "colors",
    required: false,
    description: "Sticker colors, such as U:ffffff,F:00ff00. Faces you leave out keep their usual color.",
};

export const PUZZLE_ENDPOINTS = [
    {
        id: "list-events",
        path: "/v1/puzzles",
        title: "List the events",
        description: "Returns every supported event with its ID, its name and the faces you can color in a picture.",
        params: [],
        example: "/v1/puzzles",
        response: `[
  {
    "id": "333",
    "name": "3x3x3 Cube",
    "faces": ["B", "D", "F", "L", "R", "U"]
  },
  …
]`,
    },
    {
        id: "generate-scrambles",
        path: "/v1/puzzles/{id}/scrambles",
        title: "Generate scrambles",
        description: "Returns new random scrambles, each with links to its picture as SVG and PNG. The quick start shows an answer.",
        params: [
            PUZZLE_ID,
            {
                name: "count",
                required: false,
                description: "How many scrambles, 1 to 25. The default is 1. For 333mbf, it is the number of cubes in the attempt.",
            },
        ],
        example: "/v1/puzzles/333/scrambles?count=5",
    },
    {
        id: "image-svg",
        path: "/v1/puzzles/{id}/image.svg",
        title: "Draw a scramble as SVG",
        description: "Returns a picture of the puzzle after the scramble. It works with your own scrambles too.",
        params: [PUZZLE_ID, SCRAMBLE, COLORS],
        example: "/v1/puzzles/333/image.svg?scramble=R%20U2%20F%27",
    },
    {
        id: "image-png",
        path: "/v1/puzzles/{id}/image.png",
        title: "Draw a scramble as PNG",
        description: "The same picture as a PNG, at the width you ask for.",
        params: [
            PUZZLE_ID,
            SCRAMBLE,
            { name: "width", required: false, description: "Width in pixels, 50 to 1000. The height follows from it." },
            COLORS,
        ],
        example: "/v1/puzzles/333/image.png?scramble=R%20U2%20F%27&width=500",
    },
];

export const SOLVER_ENDPOINTS = [
    {
        id: "solve",
        path: "/v1/puzzles/{id}/solution",
        title: "Solve a scramble",
        description:
            "Returns a short solution found by a computer. It isn't a human method, and not always the shortest solution there is. The same scramble may get another one next time.",
        params: [
            {
                ...PUZZLE_ID,
                description: `An event with a solver: ${PUZZLES.filter((puzzle) => puzzle.solver).map((puzzle) => puzzle.id).join(", ")}.`,
            },
            {
                ...SCRAMBLE,
                description:
                    "The scramble to solve, percent-encoded. At most 1000 characters. The solution starts from the puzzle as the scramble leaves it, so don't turn a blindfolded scramble back first.",
            },
        ],
        example: "/v1/puzzles/333/solution?scramble=R%20U2%20F%27",
        response: `{
  "puzzle": "333",
  "solution": "F U2 R'"
}`,
    },
    {
        id: "check",
        path: "/v1/puzzles/{id}/check",
        title: "Check a solution",
        description:
            "Tells you whether a solution solves a scramble. It works for every event, and it doesn't matter how the solved puzzle is held.",
        params: [
            PUZZLE_ID,
            SCRAMBLE,
            {
                name: "solution",
                required: true,
                description: "The moves done after the scramble, percent-encoded. At most 5000 characters.",
            },
        ],
        example: "/v1/puzzles/333/check?scramble=R%20U2%20F%27&solution=F%20U2%20R%27",
        response: `{
  "puzzle": "333",
  "solved": true
}`,
    },
];

export const TRAINER_ENDPOINTS = [
    {
        id: "trainer-cases",
        path: "/v1/trainer/{set}",
        title: "List the cases of a set",
        description: "Returns the ID and the name of every case in the set.",
        params: [SET_ID],
        example: "/v1/trainer/pll",
        response: `[
  { "id": "Aa", "name": "Aa perm" },
  { "id": "Ab", "name": "Ab perm" },
  …
]`,
    },
    {
        id: "trainer-scrambles",
        path: "/v1/trainer/{set}/scrambles",
        title: "Generate trainer scrambles",
        description: "Returns random 3x3 scrambles that lead to a case, each with its case and links to its picture.",
        params: [
            SET_ID,
            {
                name: "case",
                required: false,
                description: "The case's ID, such as T for the T perm. Without it, each scramble leads to a random case.",
            },
            { name: "count", required: false, description: "How many scrambles, 1 to 100. The default is 1." },
        ],
        example: "/v1/trainer/pll/scrambles?case=T&count=10",
        response: `{
  "set": "pll",
  "scrambles": [
    {
      "case": { "id": "T", "name": "T perm" },
      "scramble": "B' R2 F2 B2 L2 B' L2 D' L2 D F2 B2 R2 D' R2 D B2 U",
      "images": {
        "svg": "/v1/puzzles/333/image.svg?scramble=B%27%20R2%20F2…",
        "png": "/v1/puzzles/333/image.png?scramble=B%27%20R2%20F2…"
      }
    },
    …
  ]
}`,
    },
];

// Moves on cubes. cubes is where solution and check take them. Pictures leave the
// moves to TNoodle, which knows fewer.
export const NOTATION = [
    { moves: ["R", "U2", "F'", "Rw"], cubes: "All", pictures: "Yes" },
    { moves: ["3Rw"], cubes: "4x4x4 and bigger", pictures: "Yes" },
    { moves: ["x", "y", "z"], cubes: "All", pictures: "Yes, except on the 2x2x2" },
    { moves: ["R2'"], cubes: "All", pictures: "No" },
    { moves: ["M", "E", "S"], cubes: "3x3x3 only", pictures: "No" },
    { moves: ["r", "u", "f"], cubes: "3x3x3 only", pictures: "No" },
];

export const ERRORS = [
    {
        status: "400",
        when: "A parameter is missing, out of range or not valid: a count that is too high, a move the puzzle doesn't have, an unknown case or face, or an event without a solver.",
    },
    { status: "404", when: "The event ID or the algorithm set isn't one of the supported ones." },
    { status: "429", when: "Too many requests. This one is plain text, not JSON. Wait for the seconds given in Retry-After." },
];

export const LIMITS = [
    { name: "Scrambles per request", value: "25" },
    { name: "Trainer scrambles per request", value: "100" },
    { name: "Length of a scramble", value: "1000 characters" },
    { name: "Length of a solution to check", value: "5000 characters" },
    { name: "Requests per IP address", value: "60 a minute, in bursts of up to 30" },
    { name: "Requests at the same time", value: "4 per IP address" },
];

export const RESPONSE_EXAMPLE = `{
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

export const COLORS_EXAMPLE = "/v1/puzzles/333/image.svg?scramble=R%20U2%20F%27&colors=U:222222,F:ff69b4";

export const ERROR_EXAMPLE = `{
  "title": "Bad Request",
  "status": 400,
  "detail": "Not a valid 4x4x4 Cube solution: move 2, M, is unknown or can't be done there"
}`;

export const JS_EXAMPLE = `const API = "${API_URL}";

const response = await fetch(\`\${API}/v1/puzzles/333/scrambles\`);
if (!response.ok) throw new Error(\`The API answered \${response.status}\`);

const { scrambles } = await response.json();
console.log(scrambles[0].scramble);
console.log(API + scrambles[0].images.svg);`;

export const PYTHON_EXAMPLE = `import requests

API = "${API_URL}"

response = requests.get(f"{API}/v1/puzzles/333/scrambles", params={"count": 5})
response.raise_for_status()

for item in response.json()["scrambles"]:
    print(item["scramble"])
    print(API + item["images"]["png"] + "&width=500")`;
