import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import PlausibleAnalytics from "@/components/analytics/PlausibleAnalytics";
import MotionProvider from "@/components/bento/MotionProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap"
});

const themeScript = `
  try {
    const savedTheme = window.localStorage.getItem("theme");
    const theme = savedTheme === "dark" ? "dark" : "light";
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
  } catch (error) {
    document.documentElement.dataset.theme = "light";
  }
`;

export const metadata = {
  title: "Amanpal Singh | Full-Stack, Android & Game Developer Portfolio",
  description:
    "Portfolio of Amanpal Singh, a full-stack, Android and game developer building web apps with React and Next.js, native Android apps in Kotlin, React Native apps, and multiplayer games with Phaser and Unity.",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "477x477" },
      { url: "/logo.png", type: "image/png", sizes: "477x477" }
    ],
    shortcut: "/icon.png",
    apple: [{ url: "/logo.png", type: "image/png", sizes: "477x477" }]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <PlausibleAnalytics />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
