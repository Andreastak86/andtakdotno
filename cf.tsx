"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
    const [status, setStatus] = useState<Status>("idle");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        // Lagre skjemaet før await – e.currentTarget blir null etterpå
        const form = e.currentTarget;
        const formData = new FormData(form);
        setStatus("sending");

        try {
            const res = await fetch("/api/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    message: formData.get("message"),
                }),
            });

            if (!res.ok) throw new Error(await res.text());

            setStatus("sent");
            form.reset();
        } catch (error) {
            console.error(error);
            setStatus("error");
        }
    }

    return (
        <form onSubmit={handleSubmit} className='flex flex-col gap-3 max-w-md'>
            <input
                name='name'
                placeholder='Navn'
                required
                className='border p-2'
            />
            <input
                name='email'
                type='email'
                placeholder='E-post'
                required
                className='border p-2'
            />
            <textarea
                name='message'
                placeholder='Melding'
                required
                rows={5}
                className='border p-2'
            />

            <button
                type='submit'
                disabled={status === "sending"}
                className='border p-2 disabled:opacity-50'
            >
                {status === "sending" ? "Sender..." : "Send"}
            </button>

            {status === "sent" && <p>Takk! Meldingen er sendt.</p>}
            {status === "error" && <p>Noe gikk galt. Prøv igjen.</p>}
        </form>
    );
}
