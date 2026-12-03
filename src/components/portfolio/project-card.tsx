"use client";

import { motion } from "framer-motion";
import type { Project } from "@/lib/data/portfolio";

export function ProjectCard({ project }: { project: Project }) {
    // Læringsmiljø får aksentfargen, så det skiller seg fra jobbprosjektene.
    const badge =
        project.category === "Læringsmiljø"
            ? "bg-accent-soft text-accent"
            : "bg-primary-soft text-primary";

    return (
        <motion.article
            className='flex h-full flex-col rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-7'
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
        >
            <div className='flex items-center justify-between gap-4'>
                <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${badge}`}
                >
                    {project.category}
                </span>

                {project.link && (
                    <a
                        href={project.link}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-sm font-medium text-primary hover:underline'
                    >
                        Se prosjekt →
                    </a>
                )}
            </div>

            <h3 className='mt-4 text-xl font-semibold tracking-tight text-stone-900'>
                {project.title}
            </h3>

            <p className='mt-1 text-sm font-medium text-stone-500'>
                {project.role}
            </p>

            <p className='mt-4 text-base leading-7 text-stone-700'>
                {project.description}
            </p>

            <p className='mt-2 text-base leading-7 text-stone-600'>
                {project.outcome}
            </p>

            <div className='mt-auto flex flex-wrap gap-2 pt-5'>
                {project.stack.map((tech) => (
                    <span
                        key={tech}
                        className='rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-sm text-stone-700'
                    >
                        {tech}
                    </span>
                ))}
            </div>
        </motion.article>
    );
}
