import { ImageResponse } from "next/og";
export const runtime = "edge";
export function GET() {
 return new ImageResponse(
  (<div style={{ width: "1200px", height: "630px", display: "flex", alignItems: "center", background: "#0C2D4D", color: "white", fontFamily: "sans-serif" }}>
   <svg width="380" height="380" viewBox="0 0 380 380"><path d="M40 80 L110 320 L190 180 L270 320 L340 80" fill="none" stroke="#ffffff" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round"/><circle cx="190" cy="55" r="20" fill="#14B8A6"/></svg>
   <div style={{ display: "flex", flexDirection: "column" }}><div style={{ fontSize: 92, fontWeight: 700 }}>WaitSupport</div><div style={{ fontSize: 44, color: "#99F6E4" }}>Support First</div></div>
  </div>),
  { width: 1200, height: 630 }
 );
}
