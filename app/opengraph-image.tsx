import { ImageResponse } from "next/og";

// Image metadata
export const alt = "Matchli - Find The Right One with Dedicated Dating Coaches";
export const size = {
width: 1200,
height: 630,
};
export const contentType = "image/png";

export default function Image() {
return new ImageResponse(
(
<div
style={{
height: "100%",
width: "100%",
display: "flex",
flexDirection: "column",
alignItems: "center",
justifyContent: "center",
// Smooth blue-to-pink brand gradient
background: "linear-gradient(135deg, #2563eb 0%, #8b5cf6 50%, #ec4899 100%)",
padding: "80px",
fontFamily: "sans-serif",
}}
>
{/* Subtle inner card for readability and depth */}
<div
style={{
display: "flex",
flexDirection: "column",
alignItems: "center",
justifyContent: "center",
backgroundColor: "rgba(255, 255, 255, 0.14)",
border: "2px solid rgba(255, 255, 255, 0.28)",
borderRadius: "36px",
padding: "60px 80px",
textAlign: "center",
width: "100%",
height: "100%",
}}
>
{/* Brand Wordmark */}
<div
style={{
display: "flex",
alignItems: "center",
fontSize: 92,
fontWeight: 800,
color: "#ffffff",
letterSpacing: "-0.03em",
marginBottom: "18px",
}}
>
Matchli
</div>

{/* Headline */}
<div
style={{
fontSize: 44,
fontWeight: 600,
color: "rgba(255, 255, 255, 0.96)",
marginBottom: "28px",
}}
>
Find The Right One
</div>

{/* Pill badge highlighting the core value prop */}
<div
style={{
display: "flex",
fontSize: 26,
fontWeight: 500,
color: "#ffffff",
backgroundColor: "rgba(0, 0, 0, 0.22)",
padding: "14px 32px",
borderRadius: "9999px",
}}
>
Guided Dating • Dedicated Real Coaches
</div>
</div>
</div>
),
{
...size,
}
);
}