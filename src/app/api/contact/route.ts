import { Lettermint } from "lettermint";

const lettermint = new Lettermint({
    sendingToken: process.env.LETTERMINT_PROJECT_TOKEN!,
});

export async function POST(request: Request) {
    try {
        const { name, email, message } = await request.json();

        if (!name || !email || !message) {
            return Response.json(
                { error: "Alle feltene må fylles ut" },
                { status: 400 },
            );
        }
        await lettermint.emails.send({
            from: "Kontaktskjema <kontakt@mail.andreastak.no",
            to: ["andreas.takvam@gmail.com"],
            reply_to: [email],
            subject: `Ny melding fra ${name}`,
            text: `Navn: ${name}\nE-post: ${email}\n\n${message}`,
        });
        return Response.json({ success: true });
    } catch {
        return Response.json(
            { error: "Kunne ikke sende meldingen" },
            { status: 500 },
        );
    }
}
