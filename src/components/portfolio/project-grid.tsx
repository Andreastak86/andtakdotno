"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, type Project } from "@/lib/data/portfolio";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProjectCard } from "./project-card";

type Filter = {
    id: string;
    label: string;
    matches: (project: Project) => boolean;
};

const filters: Filter[] = [
    { id: "alle", label: "Alle", matches: () => true },
    {
        id: "kunde",
        label: "Kundeprosjekter",
        matches: (p) => p.category === "Kundeprosjekt",
    },
    {
        id: "egne",
        label: "Egne prosjekter",
        matches: (p) => p.category === "Eget prosjekt",
    },
    {
        id: "laering",
        label: "Oppsett og læring",
        matches: (p) =>
            p.category === "Eget oppsett" || p.category === "Læringsmiljø",
    },
];

export function ProjectGrid() {
    const [active, setActive] = useState(filters[0]);
    const visible = projects.filter(active.matches);

    return (
        <section
            id='prosjekter'
            aria-labelledby='prosjekter-tittel'
            className='bg-fjord text-paper'
        >
            <div className='mx-auto max-w-6xl px-6 py-24 sm:px-8 md:py-32 lg:px-10'>
                <SectionHeading
                    index='02'
                    label='Prosjekter'
                    id='prosjekter-tittel'
                    tone='dark'
                    title={
                        <>
                            Det jeg har <em className='text-signal'>gjort</em> i
                            praksis.
                        </>
                    }
                    intro='Kundeoppdrag, egne prosjekter og øvingsmiljøer – merket, så det er tydelig hva som er hva.'
                />

                <div
                    role='group'
                    aria-label='Filtrer prosjekter'
                    className='mt-12 flex flex-wrap gap-2'
                >
                    {filters.map((filter) => {
                        const count = projects.filter(filter.matches).length;
                        const selected = filter.id === active.id;
                        return (
                            <button
                                key={filter.id}
                                type='button'
                                aria-pressed={selected}
                                onClick={() => setActive(filter)}
                                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                                    selected
                                        ? "border-paper bg-paper text-fjord"
                                        : "border-mist/40 text-mist hover:border-paper hover:text-paper"
                                }`}
                            >
                                {filter.label}
                                <span className='ml-2 font-mono text-xs opacity-70'>
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <motion.ul
                    layout
                    className='mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3'
                >
                    <AnimatePresence mode='popLayout'>
                        {visible.map((project) => (
                            <motion.li
                                key={project.title}
                                layout
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className='h-full'
                            >
                                <ProjectCard
                                    project={project}
                                    number={projects.indexOf(project) + 1}
                                />
                            </motion.li>
                        ))}
                    </AnimatePresence>
                </motion.ul>
            </div>
        </section>
    );
}
