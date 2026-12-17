"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function IdentitySection() {
    return (
        <section className='border-t border-line bg-surface'>
            <div className='mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 sm:px-8 md:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10'>
                <motion.figure
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className='relative mx-auto w-full max-w-md'
                >
                    <div
                        aria-hidden='true'
                        className='absolute inset-0 -translate-x-4 translate-y-4 rounded-[2rem] bg-signal-soft'
                    />
                    <Image
                        src='/andreas-nature.webp'
                        alt='Andreas står på et svaberg og ser utover havet'
                        width={683}
                        height={683}
                        className='relative aspect-square w-full rounded-[2rem] object-cover grayscale'
                    />
                </motion.figure>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                >
                    <p className='font-mono text-xs uppercase tracking-[0.2em] text-signal-ink'>
                        Perspektiv
                    </p>
                    <p className='mt-6 font-heading text-4xl leading-[1.15] text-ink sm:text-5xl'>
                        Jeg liker å løfte{" "}
                        <em className='text-fjord-light'>blikket</em> litt.
                    </p>
                    <p className='mt-6 max-w-md text-lg leading-8 text-ink-soft'>
                        Da blir det lettere å se sammenhengen – og gjøre ting
                        litt enklere.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
