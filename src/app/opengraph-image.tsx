import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #faf8f2 0%, #ece4d2 55%, #c2b791 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 360,
            height: 360,
            borderRadius: "50%",
            border: "1px solid rgba(124,129,99,0.5)",
            background: "#faf8f2",
            boxShadow: "0 30px 80px -20px rgba(51,53,42,0.35)",
          }}
        >
          <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
            <line x1="60" y1="30" x2="60" y2="90" stroke="#7c8163" strokeWidth="4" strokeLinecap="round" />
            <circle cx="60" cy="25" r="5" fill="#7c8163" />
            <path
              d="M60,44 C46,36 32,38 22,32 C30,44 36,52 60,54"
              stroke="#7c8163"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M60,44 C74,36 88,38 98,32 C90,44 84,52 60,54"
              stroke="#7c8163"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M60,56 C48,52 34,54 26,50 C33,60 40,66 60,66"
              stroke="#7c8163"
              strokeWidth="2.5"
              fill="none"
              opacity="0.7"
            />
            <path
              d="M60,56 C72,52 86,54 94,50 C87,60 80,66 60,66"
              stroke="#7c8163"
              strokeWidth="2.5"
              fill="none"
              opacity="0.7"
            />
          </svg>
          <div
            style={{
              marginTop: 24,
              fontSize: 40,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#1c1d16",
            }}
          >
            Odonata
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 15,
              letterSpacing: 4,
              color: "#7c8163",
            }}
          >
            estética facial y corporal
          </div>
        </div>
      </div>
    ),
    size
  );
}
