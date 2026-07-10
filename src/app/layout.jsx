import SmoothScroll from "./smoothScroll";
import { Analytics } from "@vercel/analytics/next"

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>STREETWEAR - MUGDI</title>
        <link rel="icon" href="/Black.png" type="image/png" />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
