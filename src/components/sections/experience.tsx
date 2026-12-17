import { earlierJobs, education, jobs } from "@/lib/data/experience";
import { SectionHeading } from "@/components/layout/section-heading";

// Antall oppgaver som vises før "Vis alle"
const VISIBLE_TASKS = 3;

export function Experience() {
    return (
        <section
            id='erfaring'
            aria-labelledby='erfaring-tittel'
            className='bg-paper'
        >
            <div className='mx-auto max-w-6xl px-6 py-24 sm:px-8 md:py-32 lg:px-10'>
                <SectionHeading
                    index='03'
                    label='Erfaring'
                    id='erfaring-tittel'
                    title={
                        <>
                            Hvor jeg har <em className='text-fjord-light'>jobbet</em>.
                        </>
                    }
                />

                <ol className='mt-14 border-t border-line'>
                    {jobs.map((job) => {
                        const first = job.tasks.slice(0, VISIBLE_TASKS);
                        const rest = job.tasks.slice(VISIBLE_TASKS);

                        return (
                            <li
                                key={`${job.company}-${job.role}`}
                                className='grid gap-4 border-b border-line py-10 md:grid-cols-[13rem_1fr] md:gap-10'
                            >
                                <div className='font-mono text-xs uppercase tracking-[0.15em]'>
                                    <p className='text-signal-ink'>{job.period}</p>
                                    {job.note && (
                                        <p className='mt-2 normal-case tracking-normal text-ink-soft'>
                                            {job.note}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <h3 className='text-2xl leading-tight text-ink sm:text-3xl'>
                                        {job.company}
                                    </h3>
                                    <p className='mt-1 text-ink-soft'>{job.role}</p>

                                    <ul className='mt-5 space-y-2 leading-7 text-ink'>
                                        {first.map((task) => (
                                            <li key={task} className='flex gap-3'>
                                                <span
                                                    aria-hidden='true'
                                                    className='mt-3 h-px w-3 shrink-0 bg-signal'
                                                />
                                                {task}
                                            </li>
                                        ))}
                                    </ul>

                                    {rest.length > 0 && (
                                        <details className='group mt-2'>
                                            <summary className='cursor-pointer list-none py-2 font-mono text-xs uppercase tracking-[0.15em] text-fjord-light hover:text-ink [&::-webkit-details-marker]:hidden'>
                                                <span className='group-open:hidden'>
                                                    + Vis alle oppgaver ({job.tasks.length})
                                                </span>
                                                <span className='hidden group-open:inline'>
                                                    − Vis færre
                                                </span>
                                            </summary>
                                            <ul className='space-y-2 leading-7 text-ink'>
                                                {rest.map((task) => (
                                                    <li key={task} className='flex gap-3'>
                                                        <span
                                                            aria-hidden='true'
                                                            className='mt-3 h-px w-3 shrink-0 bg-signal'
                                                        />
                                                        {task}
                                                    </li>
                                                ))}
                                            </ul>
                                        </details>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ol>

                <div className='mt-16 grid gap-6 md:grid-cols-2'>
                    <div className='rounded-2xl border border-line bg-surface p-7'>
                        <h3 className='text-2xl text-ink'>Utdanning og kurs</h3>
                        <ul className='mt-6 space-y-5'>
                            {education.map((item) => (
                                <li key={item.title}>
                                    <p className='font-medium text-ink'>
                                        {item.title}
                                    </p>
                                    <p className='mt-1 text-sm text-ink-soft'>
                                        {item.place}
                                        <span className='font-mono'> · {item.period}</span>
                                    </p>
                                    {item.status && (
                                        <p className='mt-2 inline-block rounded-full bg-signal-soft px-3 py-1 font-mono text-xs text-signal-ink'>
                                            {item.status}
                                        </p>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className='rounded-2xl border border-line bg-surface p-7'>
                        <h3 className='text-2xl text-ink'>
                            Tidligere arbeidserfaring
                        </h3>
                        <p className='mt-2 text-ink-soft'>
                            Før IT jobbet jeg med salg, kunderådgivning og
                            ledelse.
                        </p>
                        <ul className='mt-6 divide-y divide-line'>
                            {earlierJobs.map((job) => (
                                <li
                                    key={job.company}
                                    className='flex flex-wrap justify-between gap-x-4 py-3'
                                >
                                    <span className='font-medium text-ink'>
                                        {job.role}
                                    </span>
                                    <span className='text-ink-soft'>
                                        {job.company}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
