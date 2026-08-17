import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5f1e6",
          borderRadius: "50%",
          border: "1px solid #7c8163",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 120 120" fill="none">
          <line x1="60" y1="30" x2="60" y2="90" stroke="#7c8163" strokeWidth="5" strokeLinecap="round" />
          <circle cx="60" cy="25" r="6" fill="#7c8163" />
          <path
            d="M60,44 C46,36 32,38 22,32 C30,44 36,52 60,54"
            stroke="#7c8163"
            strokeWidth="3.5"
            fill="none"
          />
          <path
            d="M60,44 C74,36 88,38 98,32 C90,44 84,52 60,54"
            stroke="#7c8163"
            strokeWidth="3.5"
            fill="none"
          />
        </svg>
      </div>
    ),
    size
  );
}
