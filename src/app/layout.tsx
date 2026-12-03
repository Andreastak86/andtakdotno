import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Manrope, Work_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";

const manrope = Manrope({
    variable: "--font-manrope",
    subsets: ["latin"],
});

const workSans = Work_Sans({
    variable: "--font-work-sans",
    subsets: ["latin"],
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
        <html lang='nb' className={`${workSans.variable} ${manrope.variable}`}>
            <body
                className='min-h-screen bg-stone-50 text-stone-900'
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
