
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://prachi-sable.vercel.app"),

  title: {
    default: "Prachi Sable | SOC Analyst & Cybersecurity Enthusiast",
    template: "%s | Prachi Sable",
  },

  description:
    "Prachi Sable is a Software Engineer transitioning into Cybersecurity, focused on SOC operations, security monitoring, log analysis, network investigation and threat detection.",

  applicationName: "Prachi Sable Portfolio",

  keywords: [
    "Prachi Sable",
    "Prachi Sable portfolio",
    "SOC Analyst",
    "Junior SOC Analyst",
    "Cybersecurity Analyst",
    "Security Operations Center",
    "SIEM",
    "Log Analysis",
    "Wireshark",
    "Python Security Projects",
    "Network Security",
    "Threat Detection",
    "Cybersecurity Projects",
    "Software Engineer",
  ],

  authors: [{ name: "Prachi Sable" }],
  creator: "Prachi Sable",
  publisher: "Prachi Sable",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://prachi-sable.vercel.app",
    siteName: "Prachi Sable Portfolio",
    title: "Prachi Sable | SOC Analyst & Cybersecurity Enthusiast",
    description:
      "Explore Prachi Sable's cybersecurity projects, technical skills and professional journey toward Security Operations and SOC Analysis.",
    images: [
      {
        url: "/prachi.jpeg",
        width: 1200,
        height: 630,
        alt: "Prachi Sable - Cybersecurity Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Prachi Sable | SOC Analyst & Cybersecurity Enthusiast",
    description:
      "Cybersecurity portfolio featuring security projects, log analysis and network investigation.",
    images: ["/prachi.jpeg"],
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
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090b10",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
