import type { Project } from "@/lib/data/portfolio";

export function ProjectCard({
    project,
    number,
}: {
    project: Project;
    number: number;
}) {
    return (
        <article className='group flex h-full flex-col rounded-2xl border border-mist/20 bg-fjord-deep/60 p-6 transition-colors duration-300 hover:border-signal/60 sm:p-7'>
            <div className='flex items-center justify-between font-mono text-xs uppercase tracking-[0.15em]'>
                <span className='text-signal'>{project.category}</span>
                <span className='text-mist/70'>
                    {String(number).padStart(2, "0")}
                </span>
            </div>

            <h3 className='mt-5 text-2xl leading-tight text-paper'>
                {project.title}
            </h3>

            <p className='mt-2 text-sm text-mist'>{project.role}</p>

            <p className='mt-5 leading-7 text-paper/85'>
                {project.description}
            </p>

            <p className='mt-4 border-l-2 border-signal/70 pl-4 text-sm leading-6 text-paper/75'>
                {project.outcome}
            </p>

            <div className='mt-auto pt-6'>
                <p className='font-mono text-xs leading-6 text-mist'>
                    {project.stack.join(" / ")}
                </p>

                {project.link && (
                    <a
                        href={project.link}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='mt-4 inline-flex items-center gap-1 text-sm font-medium text-paper underline decoration-mist/40 underline-offset-4 transition-colors hover:decoration-signal'
                    >
                        Se prosjektet
                        <span aria-hidden='true'>↗</span>
                        <span className='sr-only'>
                            {" "}
                            {project.title} (åpnes i ny fane)
                        </span>
                    </a>
                )}
            </div>
        </article>
    );
}
