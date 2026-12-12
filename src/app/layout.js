import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import CursorGlow from "@/components/ui/CursorGlow";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata = {
  title: "Roshan Reddy Basava | Aspiring Backend Engineer & Full Stack Developer",
  description:
    "Portfolio of Roshan Reddy Basava — Computer Science student at VIT-AP specializing in Java, Spring Boot, Backend System Design, Kubernetes, Jenkins CI/CD, and SQL & Database Management.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
