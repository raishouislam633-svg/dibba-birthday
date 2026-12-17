import type { Metadata } from "next";
import "@fontsource/great-vibes/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/noto-serif-bengali/400.css";
import "./globals.css";
export const metadata: Metadata = {
 title: "For Dibba · A little universe", description: "A birthday experience made just for you.", robots: {index:false,follow:false}
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
 return <html lang="en"><body>{children}</body></html>;
}
