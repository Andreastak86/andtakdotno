import { projects } from "@/lib/data/portfolio";
import { ProjectCard } from "./project-card";

export function ProjectGrid() {
    return (
        // Mørk seksjon, så prosjektene skiller seg tydelig ut fra resten av siden.
        <section id='prosjekter' className='bg-text'>
            <div className='mx-auto max-w-6xl px-6 py-16 sm:px-8 md:py-24 lg:px-10'>
                <div className='mb-12 max-w-2xl'>
                    <p className='text-sm font-medium uppercase tracking-[0.2em] text-accent'>
                        Utvalgte prosjekter
                    </p>

                    <h2 className='mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl'>
                        Det jeg har{" "}
                        <span className='text-primary-soft underline decoration-accent decoration-2 underline-offset-8'>
                            gjort
                        </span>{" "}
                        i praksis.
                    </h2>

                    <p className='mt-5 text-base leading-8 text-stone-300 sm:text-lg'>
                        Kundeoppdrag, egne prosjekter og øvingsmiljøer – merket,
                        så det er tydelig hva som er hva.
                    </p>
                </div>

                <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
                    {projects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}
