import { Poppins } from "next/font/google";
import "./globals.css";

// app/layout.tsx or app/page.tsx
import Navber from "@/Layouts/Components/Navbar/Navbar";
import Footer from "@/Layouts/Components/Footer/Footer";

export const metadata = {
  title: {
    default: "ChatVai – Secure AI Chat, Safety Tools & Smart Conversations",
    template: "%s | ChatVai",
  },

  description:
    "ChatVai is a secure AI-powered chat platform offering smart conversations, advanced security features, and helpful safety tools for a better messaging experience.",

  keywords: [
    "ChatVai",
    "AI chat app",
    "secure messaging",
    "AI conversations",
    "chat safety tools",
    "privacy focused chat",
    "Next.js chat app",
  ],

  authors: [{ name: "Team Rayhan" }],
  creator: "Rayhan",
  publisher: "Rayhan",

  metadataBase: new URL("https://chatvai.vercel.app"),

  openGraph: {
    title: "ChatVai – Secure AI Chat Platform",
    description:
      "Experience secure, smart, and AI-powered conversations with ChatVai. Built with modern safety tools and privacy-first design.",
    url: "https://chatvai.vercel.app",
    siteName: "ChatVai",
    images: [
      {
        url: "/logos/chat-logo.png",
        width: 1200,
        height: 630,
        alt: "ChatVai AI Chat Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "ChatVai – Secure AI Chat Platform",
    description:
      "Smart AI chat with built-in security, safety tools, and privacy-first design.",
    images: ["/og-image.png"],
    creator: "@chatvai",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "https://chatvai.vercel.app",
  },
};

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <main className="min-h-[calc(100vh-375px)]">{children}</main>
      </body>
    </html>
  );
}
