import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Denis Turbin | UI/AI Designer - Interfaces That Convert",
  description: "UI/AI Designer from Yerevan crafting interfaces that convert and inspire. Specializing in Framer, web and mobile design. Available for projects and collaborations.",
  icons: {
    icon: [
      { url: "https://framerusercontent.com/images/R9EaIYvnhTDG9gDD93pl7YtNnM.png" }
    ],
    apple: [
      { url: "https://framerusercontent.com/images/R9EaIYvnhTDG9gDD93pl7YtNnM.png" }
    ]
  },
  openGraph: {
    type: "website",
    title: "Denis Turbin | UI/AI Designer - Interfaces That Convert",
    description: "UI/AI Designer from Yerevan crafting interfaces that convert and inspire. Specializing in Framer, web and mobile design. Available for projects and collaborations.",
    images: [
      { url: "https://framerusercontent.com/images/sA8u12sUfVGs22v7xmAUmtflEU.png" }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Denis Turbin | UI/AI Designer - Interfaces That Convert",
    description: "UI/AI Designer from Yerevan crafting interfaces that convert and inspire. Specializing in Framer, web and mobile design. Available for projects and collaborations.",
    images: ["https://framerusercontent.com/images/sA8u12sUfVGs22v7xmAUmtflEU.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-black text-foreground selection:bg-accent-yellow selection:text-black">
        {children}
      </body>
    </html>
  );
}
