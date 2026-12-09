import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

// Share cards (1200 × 630), drawn in the site's type and colours.
// With ?title= it draws an article's card; with no title, the site's own card.

export const config = { runtime: "edge" };

const INK = "#14162a";
const MUTED = "#5d6177";
const LINE = "#e2e4ed";

const fonts = Promise.all([
  fetch(
    new URL("../../assets/fonts/InstrumentSans-Regular.ttf", import.meta.url),
  ).then((res) => res.arrayBuffer()),
  fetch(
    new URL("../../assets/fonts/InstrumentSans-Bold.ttf", import.meta.url),
  ).then((res) => res.arrayBuffer()),
]);

const clip = (text: string, max: number) =>
  text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text;

const formatDate = (iso: string | null) => {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/London",
  });
};

export default async function handler(req: NextRequest) {
  const { searchParams, origin } = new URL(req.url);
  const title = searchParams.get("title");
  const date = formatDate(searchParams.get("date"));
  const [regular, bold] = await fonts;

  const options = {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Instrument Sans", data: regular, weight: 400 as const },
      { name: "Instrument Sans", data: bold, weight: 700 as const },
    ],
    headers: {
      "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable",
    },
  };

  if (!title) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            background: "#ffffff",
            fontFamily: "Instrument Sans",
            color: INK,
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "0 0 0 88px",
            }}
          >
            <div
              style={{
                fontSize: 92,
                fontWeight: 700,
                letterSpacing: "-0.045em",
                lineHeight: 1,
              }}
            >
              Chris Hutchinson
            </div>
            <div style={{ marginTop: 28, fontSize: 36, color: MUTED }}>
              Engineer and product builder.
            </div>
          </div>
          <div
            style={{
              position: "relative",
              display: "flex",
              width: 380,
              marginTop: 72,
              marginRight: 88,
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              overflow: "hidden",
            }}
          >
            <img
              src={`${origin}/photography/DSCF5996.jpeg`}
              width={380}
              height={570}
              style={{ objectFit: "cover" }}
              alt=""
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 260,
                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0), #ffffff)",
              }}
            />
          </div>
        </div>
      ),
      options,
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 88px",
          background: "#ffffff",
          fontFamily: "Instrument Sans",
          color: INK,
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          Chris Hutchinson
        </div>
        <div
          style={{
            fontSize: title.length > 60 ? 60 : 72,
            fontWeight: 700,
            letterSpacing: "-0.035em",
            lineHeight: 1.1,
          }}
        >
          {clip(title, 110)}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 28,
            borderTop: `2px solid ${LINE}`,
            fontSize: 26,
            color: MUTED,
          }}
        >
          <div>{date ?? ""}</div>
          <div>chrishutchinson.me</div>
        </div>
      </div>
    ),
    options,
  );
}
