"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const disciplines = ["IT-drift", "Digitalisering", "Systemutvikling"];

const facts = [
    { label: "Nå", value: "Systemadministrator i JobLoop" },
    { label: "Oppdrag", value: "IT-ansvarlig for Varegg Arena" },
    { label: "Lærer", value: "Microsoft Azure (AZ-900)" },
    { label: "Base", value: "Bergen" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
    return (
        <section id='top' className='relative overflow-hidden bg-paper'>
            <div className='mx-auto max-w-6xl px-6 pb-16 pt-32 sm:px-8 md:pt-40 lg:px-10'>
                <div className='grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20'>
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease }}
                    >
                        <h1 className='text-6xl leading-[0.95] text-ink sm:text-7xl lg:text-8xl'>
                            Andreas
                            <br />
                            <span className='text-fjord-light'>Takvam</span>
                        </h1>

                        <ul className='mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm uppercase tracking-[0.15em] text-ink'>
                            {disciplines.map((item, index) => (
                                <li key={item} className='flex items-center gap-6'>
                                    {index > 0 && (
                                        <span
                                            aria-hidden='true'
                                            className='h-1.5 w-1.5 rounded-full bg-signal'
                                        />
                                    )}
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <p className='mt-8 max-w-xl text-lg leading-8 text-ink-soft'>
                            Jeg jobber med IT-drift, systemadministrasjon og
                            utvikling av digitale løsninger. Med bakgrunn fra
                            teknologi, salg, rådgivning og ledelse liker jeg å
                            finne praktiske løsninger som fungerer for både
                            mennesker og virksomheter.
                        </p>

                        <div className='mt-10 flex flex-col gap-3 sm:flex-row sm:items-center'>
                            <a
                                href='#prosjekter'
                                className='inline-flex items-center justify-center gap-2 rounded-full bg-fjord px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-fjord-light'
                            >
                                Se prosjektene
                                <span aria-hidden='true'>↓</span>
                            </a>
                            <a
                                href='#kontakt'
                                className='inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink'
                            >
                                Ta kontakt
                            </a>

                            <div className='flex gap-6 pt-3 text-sm sm:ml-4 sm:pt-0'>
                                <a
                                    href='https://github.com/Andreastak86'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-signal'
                                >
                                    GitHub ↗
                                </a>
                                <a
                                    href='https://www.linkedin.com/in/andreas-takvam-623068a4/'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-signal'
                                >
                                    LinkedIn ↗
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.figure
                        className='relative mx-auto w-full max-w-xs sm:max-w-sm'
                        initial={{ opacity: 0, y: 32 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.15, ease }}
                    >
                        <div
                            aria-hidden='true'
                            className='absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-sage'
                        />
                        <div className='relative overflow-hidden rounded-[2rem] border border-line bg-surface'>
                            <Image
                                src='/funny-profile.webp'
                                alt='Portrett av Andreas Takvam'
                                width={800}
                                height={1000}
                                priority
                                className='aspect-4/5 h-auto w-full object-cover object-top'
                            />
                        </div>
                    </motion.figure>
                </div>

                <motion.dl
                    className='mt-20 grid grid-cols-2 border-t border-line lg:grid-cols-4'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.35 }}
                >
                    {facts.map((fact) => (
                        <div
                            key={fact.label}
                            className='border-b border-line py-5 pr-4 lg:border-b-0'
                        >
                            <dt className='font-mono text-xs uppercase tracking-[0.15em] text-signal-ink'>
                                {fact.label}
                            </dt>
                            <dd className='mt-2 text-sm leading-6 text-ink'>
                                {fact.value}
                            </dd>
                        </div>
                    ))}
                </motion.dl>
            </div>
        </section>
    );
}
