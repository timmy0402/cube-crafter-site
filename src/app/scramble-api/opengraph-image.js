import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The card shown when a link to /scramble-api is shared. Next draws it once, at
// build time. next/og can't read CSS variables, so the colors repeat the light
// palette in globals.css.
export const alt = "Rubik's Cube Scramble API by Cube Crafter";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
    const cube = await readFile(join(process.cwd(), "public/images/scramble-api-sample.svg"), "base64");

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: 72,
                    background: "#f0f4ff",
                    color: "#23214c",
                }}
            >
                <div style={{ display: "flex", flexDirection: "column", width: 540 }}>
                    <div style={{ fontSize: 30, color: "#342f9b" }}>Cube Crafter</div>
                    <div style={{ fontSize: 76, lineHeight: 1.1, marginTop: 16 }}>Rubik&apos;s Cube Scramble API</div>
                    <div style={{ fontSize: 30, marginTop: 28 }}>Scrambles, images, a solver and</div>
                    <div style={{ fontSize: 30, marginTop: 6 }}>an algorithm trainer. Free, no key.</div>
                    <div style={{ fontSize: 28, marginTop: 28, color: "#342f9b" }}>api.cubecrafter.app</div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`data:image/svg+xml;base64,${cube}`} alt="" width={480} height={362} />
            </div>
        ),
        size,
    );
}
