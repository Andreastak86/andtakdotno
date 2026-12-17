import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";

// Overskrifter: varm serif med karakter
const fraunces = Fraunces({
    variable: "--font-fraunces",
    subsets: ["latin"],
    axes: ["opsz", "SOFT"],
});

// Brødtekst: klar og nøktern
const plexSans = IBM_Plex_Sans({
    variable: "--font-plex-sans",
    subsets: ["latin"],
});

// Små tekniske detaljer: seksjonsnumre, årstall, teknologier
const plexMono = IBM_Plex_Mono({
    variable: "--font-plex-mono",
    subsets: ["latin"],
    weight: ["400", "500"],
});

const siteTitle = "Andreas Takvam | IT-drift, digitalisering og systemutvikling";
const siteDescription =
    "Andreas Takvam – IT-drift, systemadministrasjon, digitalisering og systemutvikling i Bergen. Se arbeidserfaring, kompetanse og praktiske teknologiprosjekter.";

export const metadata: Metadata = {
    metadataBase: new URL("https://andreastak.no"),
    title: {
        default: siteTitle,
        template: "%s | Andreas Takvam",
    },
    icons: {
        apple: "/apple-touch-icon.png",
    },
    description: siteDescription,
    keywords: [
        "Andreas Takvam",
        "IT-drift",
        "systemadministrasjon",
        "digitalisering",
        "systemutvikling",
        "AI",
        "Bergen",
    ],
    manifest: "/manifest.json",
    authors: [{ name: "Andreas Takvam", url: "https://andreastak.no" }],
    creator: "Andreas Takvam",
    publisher: "Andreas Takvam",
    applicationName: "Andreas Takvam",
    category: "technology",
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
    openGraph: {
        type: "profile",
        locale: "nb_NO",
        url: "https://andreastak.no",
        siteName: "Andreas Takvam",
        title: siteTitle,
        description: siteDescription,
        firstName: "Andreas",
        lastName: "Takvam",
        images: [
            {
                url: "/og-image.png?v=2",
                width: 1200,
                height: 630,
                alt: "Andreas Takvam – IT-drift, digitalisering og systemutvikling",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: siteTitle,
        description: siteDescription,
        images: ["/og-image.png?v=2"],
    },
    alternates: {
        canonical: "https://andreastak.no",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='nb' className={`${fraunces.variable} ${plexSans.variable} ${plexMono.variable}`}>
            <body
                className='min-h-screen bg-paper text-ink antialiased'
            >
                <div className='flex min-h-screen flex-col'>
                    <main className='flex-1'>{children}</main>
                    <Footer />
                </div>
                <Analytics />
            </body>
        </html>
    );
}
