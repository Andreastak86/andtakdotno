export type Project = {
    title: string;
    category: "Kundeprosjekt" | "Eget prosjekt" | "Eget oppsett" | "Læringsmiljø";
    role: string;
    description: string;
    outcome: string;
    stack: string[];
    link?: string;
};

export const projects: Project[] = [
    {
        title: "Varegg Arena",
        category: "Kundeprosjekt",
        role: "IT-ansvarlig og prosjektleder, oppdrag gjennom JobLoop",
        description:
            "Daglig IT-drift og brukerstøtte, med oppfølging av servere, nettverk, aksesspunkter og digitale informasjonsskjermer. Har også hatt nettsideprosjekter i Webflow og lært opp de ansatte i Webflow CMS.",
        outcome:
            "Løsningene er i drift, og de digitale reklameflatene har vært synlige på riksdekkende TV.",
        stack: ["Windows", "macOS", "Nettverk", "Webflow", "Microsoft 365"],
        link: "https://www.vareggarena.no",
    },
    {
        title: "Bookingløsning med Microsoft Bookings",
        category: "Kundeprosjekt",
        role: "Implementering og opplæring",
        description:
            "Digital booking av lokaler og hytter. Jeg satte opp bookingflyten, la til automatiseringer og lærte opp kollegaene som skulle bruke den.",
        outcome:
            "Overført til drift – kunden administrerer løsningen selv.",
        stack: ["Microsoft Bookings", "Microsoft 365"],
        link: "https://www.varegg.no/utleie",
    },
    {
        title: "Informasjonsplattform for forsikringsbransjen",
        category: "Kundeprosjekt",
        role: "Utvikler",
        description:
            "Skreddersydd løsning for aktør i forsikringsbransjen med fokus på ytelse og struktur.",
        outcome: "Tilrettelagt for tydelig formidling og enkel videre drift.",
        stack: ["Next.js", "Sanity", "Tailwind"],
        link: "https://www.jobloop.no/gjensidige",
    },
    {
        title: "HOTDOG – hundegenser.no",
        category: "Kundeprosjekt",
        role: "Nettside laget for søsteren min",
        description:
            "Nettside for HOTDOG, strikkeboka hennes med oppskrifter på hundegensere, utgitt på Bonnier. Én side med bokpresentasjon, bildegallerier og lenker videre til forhandlere, strikkere og fotograf.",
        outcome:
            "Live på hundegenser.no – boka, kjøpslenkene og miljøet rundt samlet på ett sted.",
        stack: ["Astro", "Vercel"],
        link: "https://www.hundegenser.no",
    },
    {
        title: "AndyShell",
        category: "Eget prosjekt",
        role: "Terminal for Windows",
        description:
            "Én terminal med faner for PowerShell, CMD, Git Bash og Ubuntu (WSL). Bygget i Electron med node-pty og xterm.js.",
        outcome:
            "Faner kan flyttes mellom vinduer uten at det som kjører i dem stopper.",
        stack: ["Electron", "Node.js", "node-pty", "xterm.js", "WSL"],
    },
    {
        title: "Fiske-AI",
        category: "Eget prosjekt",
        role: "Maskinlæringsmodell med eget API",
        description:
            "Anslår sjansen for at fisken slipper kroken, ut fra måned, dyp, vekt, område, sluk og fiskeart. Trent med Random Forest på 200 000 fangstrader.",
        outcome:
            "Modellen kjører lokalt og svarer via et API bygget med FastAPI, pakket i Docker.",
        stack: ["Python", "scikit-learn", "pandas", "FastAPI", "Docker"],
    },
    {
        title: "Kontaktskjema med Resend",
        category: "Eget prosjekt",
        role: "API-integrasjon på denne nettsiden",
        description:
            "Skjemaet sender e-post via Resend fra serveren med Server Actions, så API-nøkler aldri havner i nettleseren. Eget avsenderdomene, og meldingene lagres i Supabase.",
        outcome: "Praktisk erfaring med API-integrasjon og e-postutsendelse.",
        stack: ["Next.js", "TypeScript", "Resend", "Supabase"],
        link: "https://github.com/Andreastak86/andtakdotno",
    },
    {
        title: "Odysseus – selvhostet AI",
        category: "Eget oppsett",
        role: "Oppsett og drift av åpen kildekode-prosjekt",
        description:
            "Satt opp Odysseus, en AI-arbeidsflate med chat, agenter og dokumentsøk, som kjører på egen maskin med lokale språkmodeller.",
        outcome:
            "Egen AI-løsning der dataene blir værende lokalt.",
        stack: ["Python", "Lokale språkmodeller", "ChromaDB"],
    },
    {
        title: "Kundeavgang med maskinlæring",
        category: "Læringsmiljø",
        role: "Læringsprosjekt i Python",
        description:
            "Beslutningstre som forutsier hvilke kunder som kommer til å si opp, testet på kunder modellen ikke har sett før.",
        outcome:
            "Viser også hvilke egenskaper som betyr mest for at en kunde sier opp.",
        stack: ["Python", "scikit-learn", "pandas"],
    },
    {
        title: "Windows Server og Active Directory",
        category: "Læringsmiljø",
        role: "Personlig øvingsprosjekt – ikke profesjonell driftserfaring",
        description:
            "Øvingsmiljø hjemme med testbrukere, sikkerhetsgrupper, organisasjonsenheter, gruppepolicyer, fellesmapper og tilgangsrettigheter.",
        outcome: "Administrert og kontrollert med PowerShell og icacls.",
        stack: ["Windows Server", "Active Directory", "PowerShell", "icacls"],
    },
];
