export type SkillGroup = {
    title: string;
    items: string[];
    // Uthevet kort i full bredde øverst i kompetanseseksjonen
    highlight?: boolean;
};

export const skillGroups: SkillGroup[] = [
    {
        title: "AI og språkmodeller",
        highlight: true,
        items: [
            "ChatGPT, Claude og Gemini – flere års erfaring",
            "API-integrasjon mot språkmodeller",
            "Egne AI-modeller som kjører lokalt",
            "Maskinlæring i Python med scikit-learn",
            "Selvhostet AI med lokale språkmodeller",
        ],
    },
    {
        title: "IT-drift og infrastruktur",
        items: [
            "Windows, macOS og Linux",
            "Teknisk brukerstøtte og feilsøking",
            "Nettverk, Wi-Fi og aksesspunkter",
            "Kabling, patching og terminering",
            "Serverdrift, VPS og Hetzner",
            "Docker",
        ],
    },
    {
        title: "Systemadministrasjon og tilgangsstyring",
        items: [
            "Google Workspace – superadministrator",
            "Brukerkontoer, grupper og tilgangsrettigheter",
            "Onboarding av nye ansatte",
            "Google Cloud Platform",
            "Active Directory og PowerShell (egne øvingsmiljøer)",
        ],
    },
    {
        title: "Skyteknologi",
        items: [
            "Google Cloud Platform",
            "Microsoft Azure (forbereder AZ-900)",
            "AWS",
            "Hosting og deployment",
            "Virtuelle maskiner",
            "Grunnleggende skyinfrastruktur",
        ],
    },
    {
        title: "Systemutvikling",
        items: [
            "Next.js",
            "React",
            "TypeScript",
            "JavaScript",
            "Tailwind CSS",
            "Python",
            "FastAPI",
            "C#",
            "REST API og integrasjoner",
            "Git og GitHub",
        ],
    },
    {
        title: "Digitalisering og automatisering",
        items: [
            "Microsoft Bookings",
            "Microsoft 365",
            "API-integrasjoner",
            "Automatisering av arbeidsprosesser",
            "Implementering av digitale løsninger",
            "Behovskartlegging og brukeropplæring",
            "Webflow, Sanity og WordPress",
        ],
    },
    {
        title: "Ledelse og rådgivning",
        items: [
            "Teknisk prosjektledelse",
            "Kunderådgivning",
            "Leverandøroppfølging",
            "Faglig veiledning",
            "Teamledelse",
            "Salg og forretningsforståelse",
        ],
    },
];
