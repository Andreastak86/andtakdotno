"use client";

import { motion, type Variants } from "framer-motion";
import { earlierJobs, education, jobs } from "@/lib/data/experience";

// Samme inn-animasjon som kompetanseseksjonen.
const containerVariants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.08,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
            ease: "easeOut",
        },
    },
};

const cardClass =
    "rounded-3xl border border-white bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md";

export function Experience() {
    return (
        <section id='erfaring' className='bg-primary-soft'>
            <div className='mx-auto max-w-6xl px-6 py-16 sm:px-8 md:py-20 lg:px-10'>
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                >
                    <p className='text-sm font-medium uppercase tracking-[0.2em] text-primary'>
                        Erfaring
                    </p>

                    <h2 className='mt-3 max-w-xl text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl'>
                        Hvor jeg har{" "}
                        <span className='text-primary'>jobbet</span>.
                    </h2>
                </motion.div>

                <motion.div
                    className='mt-10 grid gap-5 md:grid-cols-2'
                    variants={containerVariants}
                    initial='hidden'
                    whileInView='show'
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {jobs.map((job) => (
                        <motion.article
                            key={`${job.company}-${job.role}`}
                            variants={itemVariants}
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className={cardClass}
                        >
                            <div className='flex flex-wrap items-center gap-2'>
                                <span className='rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary'>
                                    {job.period}
                                </span>
                                {job.note && (
                                    <span className='text-xs text-stone-500'>
                                        {job.note}
                                    </span>
                                )}
                            </div>

                            <h3 className='mt-3 text-lg font-semibold text-stone-900'>
                                {job.company}
                            </h3>
                            <p className='text-sm font-medium text-stone-500'>
                                {job.role}
                            </p>

                            <ul className='mt-4 list-disc space-y-1 pl-5 text-sm leading-6 text-stone-700'>
                                {job.tasks.map((task) => (
                                    <li key={task}>{task}</li>
                                ))}
                            </ul>
                        </motion.article>
                    ))}

                    <motion.article
                        variants={itemVariants}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={cardClass}
                    >
                        <h3 className='text-lg font-semibold text-stone-900'>
                            Utdanning og kurs
                        </h3>

                        <ul className='mt-4 space-y-3'>
                            {education.map((item) => (
                                <li key={item.title}>
                                    <p className='text-sm font-medium text-stone-900'>
                                        {item.title}
                                    </p>
                                    <p className='text-sm text-stone-600'>
                                        {item.place} · {item.period}
                                        {item.status && (
                                            <span className='ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent'>
                                                {item.status}
                                            </span>
                                        )}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </motion.article>

                    <motion.article
                        variants={itemVariants}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={cardClass}
                    >
                        <h3 className='text-lg font-semibold text-stone-900'>
                            Tidligere arbeidserfaring
                        </h3>
                        <p className='mt-1 text-sm leading-6 text-stone-600'>
                            Før IT jobbet jeg med salg, kunderådgivning og
                            ledelse.
                        </p>

                        <ul className='mt-4 space-y-2 text-sm text-stone-700'>
                            {earlierJobs.map((job) => (
                                <li key={job.company}>
                                    <span className='font-medium text-stone-900'>
                                        {job.role}
                                    </span>{" "}
                                    – {job.company}
                                </li>
                            ))}
                        </ul>
                    </motion.article>
                </motion.div>
            </div>
        </section>
    );
}
