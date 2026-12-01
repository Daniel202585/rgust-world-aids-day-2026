import type {Metadata} from "next"; import "./globals.css";
export const metadata:Metadata={title:"World AIDS Day 2026 | RGUST",description:"Know. Prevent. Support. Interactive World AIDS Day activities from the RGUST Department of Guidance & Counselling."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}