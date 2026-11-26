import { ImageResponse } from "next/og"

export const OG_SIZE = {
  width: 1200,
  height: 630,
}

export const OG_CONTENT_TYPE = "image/png"

export const OG_ALT =
  "VITAP Student app: attendance, timetable, marks and outings on your phone"

export function createOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#fffef0",
          color: "#000000",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "84px",
              height: "84px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#FFE500",
              border: "4px solid #000000",
              fontSize: "42px",
              fontWeight: 900,
            }}
          >
            V
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "36px", fontWeight: 900, letterSpacing: "-1px" }}>
              VITAP Student
            </div>
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#52525b" }}>
              Independent and open source
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "78px",
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-3px",
            }}
          >
            <span>Your VIT-AP day,</span>
            <span>in one place.</span>
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: "900px",
              fontSize: "28px",
              lineHeight: 1.35,
              color: "#3f3f46",
            }}
          >
            Attendance, timetable, marks, outings and assignments. Built on your
            own VTOP account.
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          {["Local first", "Free to use", "GPL-3.0"].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                border: "3px solid #000000",
                backgroundColor: "#ffffff",
                padding: "10px 18px",
                fontSize: "22px",
                fontWeight: 800,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  )
}
