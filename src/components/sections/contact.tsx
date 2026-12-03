import { ContactForm } from "@/components/portfolio/contact-form";
import { TfiGithub } from "react-icons/tfi";
import { MdMail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa6";

export function Contact() {
    return (
        <section id='kontakt' className='bg-primary'>
            <div className='mx-auto max-w-6xl px-6 py-16 sm:px-8 md:py-20 lg:px-10'>
                <div className='grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16'>
                    <div>
                        <p className='text-sm font-medium uppercase tracking-[0.2em] text-primary-soft/80'>
                            Kontakt
                        </p>

                        <h2 className='mt-3 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl'>
                            Har du noe{" "}
                            <span className='text-accent-soft underline decoration-accent decoration-2 underline-offset-8'>
                                spennende
                            </span> på
                            gang?
                        </h2>

                        <p className='mt-5 max-w-lg text-base leading-8 text-primary-soft sm:text-lg'>
                            Jeg er alltid åpen for en god prat om IT-drift,
                            utvikling, samarbeid, digitale løsninger eller nye
                            muligheter.
                        </p>

                        <ul className='mt-8 space-y-3 text-base text-white'>
                            <li className='flex items-center gap-2'>
                                <MdMail size={20} className='shrink-0' />
                                <a
                                    href='mailto:andreas.takvam@gmail.com'
                                    className='leading-none hover:underline'
                                >
                                    andreas.takvam@gmail.com
                                </a>
                            </li>

                            <li className='flex items-center gap-2'>
                                <TfiGithub size={20} className='shrink-0' />
                                <a
                                    href='https://github.com/Andreastak86'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='leading-none hover:underline'
                                >
                                    GitHub
                                </a>
                            </li>

                            <li className='flex items-center gap-2'>
                                <FaLinkedin size={20} className='shrink-0' />
                                <a
                                    href='https://www.linkedin.com/in/andreas-takvam-623068a4/'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='leading-none hover:underline'
                                >
                                    LinkedIn
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className='rounded-3xl border border-white/20 bg-white p-6 shadow-xl sm:p-8'>
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
}
