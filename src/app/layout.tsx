import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Providers from "@/components/Providers";
import SupportDock from "@/components/support/SupportDock";
export const metadata:Metadata={title:{default:"Smooth Innovation | Furniture & Electronics",template:"%s | Smooth Innovation"},description:"Premium furniture and dependable home electronics for modern Nigerian homes."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className="font-sans"><Providers><Header/><main>{children}</main><Footer/><SupportDock/></Providers></body></html>}
