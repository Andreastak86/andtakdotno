import { ContactForm } from "@/components/portfolio/contact-form";
import { SectionHeading } from "@/components/layout/section-heading";

const links = [
    { href: "https://github.com/Andreastak86", label: "GitHub" },
    {
        href: "https://www.linkedin.com/in/andreas-takvam-623068a4/",
        label: "LinkedIn",
    },
];

export function Contact() {
    return (
        <section
            id='kontakt'
            aria-labelledby='kontakt-tittel'
            className='bg-fjord-deep text-paper'
        >
            <div className='mx-auto max-w-6xl px-6 py-24 sm:px-8 md:py-32 lg:px-10'>
                <div className='grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20'>
                    <div>
                        <SectionHeading
                            index='05'
                            label='Kontakt'
                            id='kontakt-tittel'
                            tone='dark'
                            title={
                                <>
                                    Har du noe{" "}
                                    <em className='text-signal'>spennende</em>{" "}
                                    på gang?
                                </>
                            }
                            intro='Jeg er alltid åpen for en god prat om IT-drift, utvikling, samarbeid, digitale løsninger eller nye muligheter.'
                        />

                        <a
                            href='mailto:andreas.takvam@gmail.com'
                            className='mt-10 inline-block break-all font-heading text-2xl text-paper underline decoration-signal decoration-2 underline-offset-8 transition-colors hover:text-signal sm:text-3xl'
                        >
                            andreas.takvam@gmail.com
                        </a>

                        <ul className='mt-8 flex gap-6 font-mono text-xs uppercase tracking-[0.15em]'>
                            {links.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        className='text-mist transition-colors hover:text-paper'
                                    >
                                        {link.label} ↗
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className='rounded-2xl bg-paper p-6 text-ink sm:p-9'>
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
}
