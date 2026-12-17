"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContactEmail, type ContactState } from "@/app/actions";
import { SubmitButton } from "@/components/portfolio/submit-button";

const initialState: ContactState = { status: "idle", message: "" };

const inputClass =
    "w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink outline-none transition focus:border-fjord-light focus:ring-2 focus:ring-fjord-light/20";

const labelClass =
    "mb-2 block font-mono text-xs uppercase tracking-[0.15em] text-ink-soft";

export function ContactForm() {
    const [state, formAction] = useActionState(sendContactEmail, initialState);

    // Når skjemaet ble åpnet. Serveren avviser skjemaer som sendes for raskt (roboter).
    const startedAt = useRef(0);
    useEffect(() => {
        startedAt.current = Date.now();
    }, []);

    // Etter en vellykket sending starter klokken på nytt for neste melding.
    useEffect(() => {
        if (state.status === "success") startedAt.current = Date.now();
    }, [state]);

    function submit(formData: FormData) {
        formData.set("started", String(startedAt.current));
        return formAction(formData);
    }

    return (
        <form action={submit} className='space-y-5'>
            <div>
                <label
                    htmlFor='name'
                    className={labelClass}
                >
                    Navn
                </label>
                <input
                    id='name'
                    name='name'
                    type='text'
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete='name'
                    defaultValue={state.fields?.name}
                    className={inputClass}
                />
            </div>

            <div>
                <label
                    htmlFor='email'
                    className={labelClass}
                >
                    E-post
                </label>
                <input
                    id='email'
                    name='email'
                    type='email'
                    required
                    maxLength={254}
                    autoComplete='email'
                    defaultValue={state.fields?.email}
                    className={inputClass}
                />
            </div>

            <div>
                <label
                    htmlFor='message'
                    className={labelClass}
                >
                    Melding
                </label>
                <textarea
                    id='message'
                    name='message'
                    rows={6}
                    required
                    minLength={10}
                    maxLength={5000}
                    defaultValue={state.fields?.message}
                    className={inputClass}
                />
            </div>

            <SubmitButton />

            {/* Leses opp av skjermlesere når meldingen endres */}
            <div aria-live='polite' role='status'>
                {state.status !== "idle" && (
                    <p
                        className={
                            state.status === "success"
                                ? "rounded-xl border border-fjord-light/30 bg-sage px-4 py-3 text-sm font-medium text-fjord"
                                : "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                        }
                    >
                        {state.message}
                    </p>
                )}
            </div>

            {/* Honeypot: skjult for mennesker, fristende for roboter */}
            <input
                type='text'
                name='website'
                className='hidden'
                aria-hidden='true'
                tabIndex={-1}
                autoComplete='off'
            />
        </form>
    );
}
