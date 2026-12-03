export type Job = {
    company: string;
    role: string;
    period: string;
    note?: string;
    tasks: string[];
};

export const jobs: Job[] = [
    {
        company: "JobLoop AS / Kodeverket Bergen",
        role: "Systemadministrator, faglig veileder og utvikler",
        period: "2025 – nå",
        tasks: [
            "Superadministrator i Google Workspace med ansvar for brukerkontoer, grupper og tilgangsstyring.",
            "Oppfølging av tilganger i Google Cloud Platform.",
            "Drift av servermiljøer hos Hetzner, nettverksutstyr og nettsider.",
            "Implementering av Microsoft Bookings og automatiseringer, inkludert opplæring og overføring til drift.",
            "Utvikling og vedlikehold av digitale kundeløsninger.",
            "Teknisk brukerstøtte for kollegaer.",
            "Faglig veiledning og kompetanseutvikling innen IT og programmering.",
        ],
    },
    {
        company: "Varegg Arena",
        role: "IT-ansvarlig og prosjektleder",
        period: "2025 – nå",
        note: "Oppdrag gjennom JobLoop",
        tasks: [
            "Ansvar for daglig IT-drift og teknisk brukerstøtte.",
            "Oppfølging av servere, nettverk, aksesspunkter og digitale informasjonsskjermer.",
            "Teknisk feilsøking, vedlikehold og videreutvikling.",
            "Behovskartlegging og rådgivning ved innkjøp av IT-utstyr.",
            "Teknisk kontaktpunkt for ledelse, kunder og leverandører.",
            "Nettsideprosjekter og opplæring i Webflow CMS.",
            "Brukerstøtte på Windows og Mac.",
        ],
    },
    {
        company: "Weld IT AS",
        role: "Utvikler og teamleder",
        period: "2023 – 2024",
        tasks: [
            "Ledelse og koordinering av fem utviklere i India.",
            "Oppfølging av programvare- og maskinvarerelaterte løsninger.",
            "Onboarding, teknisk opplæring og oppfølging av kunder.",
        ],
    },
    {
        company: "Kodeverket Bergen",
        role: "Frontend-utvikler og teamleder",
        period: "2022 – 2023",
        tasks: [
            "Utvikling av webapplikasjoner med Next.js og Tailwind CSS.",
            "Videreutvikling av WordPress- og Squarespace-løsninger.",
            "Koordinering av oppgaver, fremdrift og leveranser.",
        ],
    },
];

export type EarlierJob = {
    role: string;
    company: string;
};

export const earlierJobs: EarlierJob[] = [
    { role: "Account Manager", company: "Canon Norge" },
    { role: "Salgsleder", company: "Elkjøp" },
    { role: "Assisterende butikksjef", company: "Bunnpris Ågotnes" },
];

export type Education = {
    title: string;
    place: string;
    period: string;
    status?: string;
};

export const education: Education[] = [
    {
        title: "Microsoft Azure Fundamentals (AZ-900)",
        place: "Microsoft",
        period: "2026",
        status: "Forbereder meg til eksamen",
    },
    {
        title: "LED+ lederutviklingskurs",
        place: "Human AS",
        period: "2023 – 2024",
    },
    {
        title: "Frontend-utvikling",
        place: "JobLoop / Kodehode",
        period: "2022",
    },
    {
        title: "Bachelor i markedsføring og salgsledelse",
        place: "Handelshøyskolen BI Bergen",
        period: "2005 – 2008",
    },
];
