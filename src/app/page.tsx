import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { ProjectGrid } from "@/components/portfolio/project-grid";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { IdentitySection } from "@/components/sections/identity-section";
import { BackToTop } from "@/components/layout/back-to-top";
import { Navbar } from "@/components/layout/navbar";

// Strukturerte data (schema.org) som forteller søkemotorer og AI-tjenester
// at dette er en profilside, og hvem den handler om.
const person = {
    "@type": "Person",
    "@id": "https://andreastak.no/#person",
    name: "Andreas Takvam",
    givenName: "Andreas",
    familyName: "Takvam",
    image: "https://andreastak.no/funny-profile.webp",
    email: "mailto:andreas.takvam@gmail.com",
    url: "https://andreastak.no",
    jobTitle: "IT-drift, digitalisering og systemutvikling",
    worksFor: { "@type": "Organization", name: "JobLoop AS" },
    address: {
        "@type": "PostalAddress",
        addressLocality: "Bergen",
        addressCountry: "NO",
    },
    alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Handelshøyskolen BI",
    },
    sameAs: [
        "https://github.com/Andreastak86",
        "https://www.linkedin.com/in/andreas-takvam-623068a4/",
    ],
    knowsAbout: [
        "IT-drift",
        "Systemadministrasjon",
        "Google Workspace",
        "Nettverk",
        "Digitalisering",
        "Kunstig intelligens (AI)",
        "Språkmodeller",
        "Maskinlæring",
        "Systemutvikling",
        "Next.js",
        "TypeScript",
    ],
};

const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: "https://andreastak.no",
    name: "Andreas Takvam | IT-drift, digitalisering og systemutvikling",
    inLanguage: "nb-NO",
    mainEntity: person,
};

export default function HomePage() {
    return (
        <>
            <script
                type='application/ld+json'
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(profilePageJsonLd).replace(
                        /</g,
                        "\\u003c",
                    ),
                }}
            />
            <Navbar />
            <Hero />
            <About />
            <ProjectGrid />
            <Experience />
            <Skills />
            <IdentitySection />
            <Contact />
            <BackToTop />
        </>
    );
}
