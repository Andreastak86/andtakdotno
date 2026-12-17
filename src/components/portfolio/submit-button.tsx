"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type='submit'
            disabled={pending}
            className='inline-flex w-full items-center justify-center gap-2 rounded-full bg-fjord px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-fjord-light disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'
        >
            {pending ? "Sender …" : "Send melding →"}
        </button>
    );
}
