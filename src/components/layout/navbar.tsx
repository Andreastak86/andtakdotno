"use client";

import { useEffect, useState } from "react";

const links = [
    { href: "#om-meg", label: "Om meg" },
    { href: "#prosjekter", label: "Prosjekter" },
    { href: "#erfaring", label: "Erfaring" },
    { href: "#kompetanse", label: "Kompetanse" },
];

// Navbar som alltid ligger øverst. Markerer seksjonen du leser i nå,
// og får skygge når man har scrollet litt ned.
export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const sections = [...links, { href: "#kontakt" }]
            .map((link) => document.querySelector(link.href))
            .filter((el): el is Element => el !== null);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(`#${entry.target.id}`);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" },
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    const close = () => setOpen(false);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-40 border-b border-line bg-paper/90 backdrop-blur transition-shadow duration-300 ${
                scrolled ? "shadow-sm shadow-fjord-deep/5" : ""
            }`}
        >
            <div className='mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-10'>
                <a
                    href='#top'
                    onClick={close}
                    className='flex items-center gap-3 text-ink'
                >
                    <span
                        aria-hidden='true'
                        className='grid h-9 w-9 place-items-center rounded-full bg-fjord font-heading text-sm text-paper'
                    >
                        AT
                    </span>
                    <span className='font-heading text-lg'>Andreas Takvam</span>
                </a>

                <nav aria-label='Hovedmeny' className='hidden md:block'>
                    <ul className='flex items-center gap-1 text-sm'>
                        {links.map((link) => {
                            const isActive = active === link.href;
                            return (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        aria-current={isActive ? "true" : undefined}
                                        className={`rounded-full px-4 py-2 transition-colors ${
                                            isActive
                                                ? "bg-sage text-fjord"
                                                : "text-ink-soft hover:text-ink"
                                        }`}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            );
                        })}
                        <li className='ml-3'>
                            <a
                                href='#kontakt'
                                className='rounded-full bg-fjord px-5 py-2.5 font-medium text-paper transition-colors hover:bg-fjord-light'
                            >
                                Kontakt
                            </a>
                        </li>
                    </ul>
                </nav>

                <button
                    type='button'
                    onClick={() => setOpen((value) => !value)}
                    aria-expanded={open}
                    aria-controls='mobilmeny'
                    className='rounded-full border border-line px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink md:hidden'
                >
                    {open ? "Lukk" : "Meny"}
                </button>
            </div>

            {open && (
                <nav
                    id='mobilmeny'
                    aria-label='Hovedmeny'
                    className='border-t border-line bg-paper px-6 pb-6 md:hidden'
                >
                    <ul className='divide-y divide-line'>
                        {[...links, { href: "#kontakt", label: "Kontakt" }].map(
                            (link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        onClick={close}
                                        className='block py-4 font-heading text-2xl text-ink'
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ),
                        )}
                    </ul>
                </nav>
            )}
        </header>
    );
}
