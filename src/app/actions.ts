"use server";

import { getResendClient } from "@/lib/resend";
import { getSupabaseClient } from "@/lib/supabase";

export type ContactState = {
    status: "idle" | "success" | "error";
    message: string;
    // Det avsenderen skrev, så feltene ikke tømmes ved en feil
    fields?: { name: string; email: string; message: string };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const linkPattern = /(https?:\/\/|www\.)/gi;

// Grenser for spamvern
const MIN_FILL_TIME_MS = 3_000; // mennesker bruker mer enn 3 sekunder på et skjema
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;
const MAX_LINKS = 3;
const MAX_PER_SENDER_PER_HOUR = 3;
const MAX_TOTAL_PER_10_MIN = 10;

const successState: ContactState = {
    status: "success",
    message: "Takk! Meldingen er sendt, og jeg svarer så fort jeg kan.",
};

const fallbackError =
    "Noe gikk galt, og meldingen ble ikke sendt. Prøv igjen, eller send en e-post til andreas.takvam@gmail.com.";

// Lokalt vises den tekniske årsaken under skjemaet. Besøkende i produksjon ser den aldri.
function errorWithDevHint(hint: string): string {
    return process.env.NODE_ENV === "production"
        ? fallbackError
        : `${fallbackError} (Utvikling: ${hint})`;
}

export async function sendContactEmail(
    _prevState: ContactState,
    formData: FormData,
): Promise<ContactState> {
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const fields = { name, email, message };

    // 1. Honeypot: et skjult felt som bare roboter fyller ut.
    // Roboten får "sendt" tilbake, så den ikke prøver igjen.
    const website = String(formData.get("website") ?? "").trim();
    if (website) {
        console.warn("Contact form: honeypot triggered");
        return successState;
    }

    // 2. Tidsfelle: tidspunktet skjemaet ble åpnet, satt av nettleseren.
    const started = Number(formData.get("started"));
    const elapsed = Date.now() - started;
    if (!started || elapsed > MAX_FORM_AGE_MS) {
        return { status: "error", message: fallbackError, fields };
    }
    if (elapsed < MIN_FILL_TIME_MS) {
        console.warn("Contact form: submitted too fast");
        return successState;
    }

    // 3. Vanlig validering, med beskjed avsenderen kan bruke
    if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name)) {
        return {
            status: "error",
            message: "Skriv inn navnet ditt (2–100 tegn).",
            fields,
        };
    }
    if (!emailPattern.test(email) || email.length > 254) {
        return {
            status: "error",
            message: "E-postadressen ser ikke riktig ut.",
            fields,
        };
    }
    if (message.length < 10 || message.length > 5000) {
        return {
            status: "error",
            message: "Meldingen må være mellom 10 og 5000 tegn.",
            fields,
        };
    }
    if ((message.match(linkPattern) ?? []).length > MAX_LINKS) {
        return {
            status: "error",
            message: `Meldingen kan ha maks ${MAX_LINKS} lenker.`,
            fields,
        };
    }

    const to = process.env.CONTACT_TO_EMAIL;
    if (!to) {
        console.error("CONTACT_TO_EMAIL is not configured");
        return {
            status: "error",
            message: errorWithDevHint("CONTACT_TO_EMAIL mangler i .env.local"),
            fields,
        };
    }

    // 4. Grensebegrensning, basert på meldingene som allerede er lagret.
    // Feiler oppslaget, slipper vi meldingen gjennom heller enn å stoppe ekte henvendelser.
    try {
        const supabase = getSupabaseClient();
        const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
        const tenMinAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();

        const [fromSender, total] = await Promise.all([
            supabase
                .from("emails")
                .select("id", { count: "exact", head: true })
                .eq("type", "inbound")
                .ilike("from_email", email)
                .gte("created_at", hourAgo),
            supabase
                .from("emails")
                .select("id", { count: "exact", head: true })
                .eq("type", "inbound")
                .gte("created_at", tenMinAgo),
        ]);

        if ((fromSender.count ?? 0) >= MAX_PER_SENDER_PER_HOUR) {
            return {
                status: "error",
                message:
                    "Du har sendt flere meldinger den siste timen. Vent litt før du sender en ny.",
                fields,
            };
        }
        if ((total.count ?? 0) >= MAX_TOTAL_PER_10_MIN) {
            console.warn("Contact form: global rate limit reached");
            return {
                status: "error",
                message:
                    "Skjemaet tar en liten pause akkurat nå. Prøv igjen om noen minutter, eller send en e-post til andreas.takvam@gmail.com.",
                fields,
            };
        }
    } catch (error) {
        console.error("Contact form: rate limit check failed", error);
    }

    try {
        const { error } = await getResendClient().emails.send({
            from: "Portfolio <onboarding@resend.dev>",
            to,
            subject: `Ny melding fra ${name}`,
            replyTo: email,
            text: `Navn: ${name}\nE-post: ${email}\n\n${message}`,
        });

        if (error) {
            console.error("Resend error:", error);
            return {
                status: "error",
                message: errorWithDevHint(`Resend: ${error.message}`),
                fields,
            };
        }
    } catch (error) {
        console.error("Email error:", error);
        return {
            status: "error",
            message: errorWithDevHint(
                error instanceof Error ? error.message : "ukjent feil ved sending",
            ),
            fields,
        };
    }

    // E-posten er sendt. Lagring i Supabase skal ikke gi avsenderen feilmelding.
    try {
        await getSupabaseClient().from("emails").insert({
            type: "inbound",
            from_name: name,
            from_email: email,
            to_email: to,
            subject: `Ny melding fra ${name}`,
            message,
        });
    } catch (error) {
        console.error("Supabase insert error:", error);
    }

    return successState;
}
