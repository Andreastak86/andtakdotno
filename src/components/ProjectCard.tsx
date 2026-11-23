interface ProjectCardProps {
    name: string;
    description: string | null;
    html_url: string;
}

export default function ProjectCard({
    name,
    description,
    html_url,
}: ProjectCardProps) {
    return (
        <article className='rounded-xl border border-gray-200 bg-white p-6 shadow-md transition-shadow hover:shadow-xl'>
            <h3 className='mb-2 text-xl font-semibold text-gray-800'>{name}</h3>

            <p className='mb-4 text-gray-600'>
                {description || "Ingen beskrivelse tilgjengelig"}
            </p>

            <a
                href={html_url}
                target='_blank'
                rel='noopener noreferrer'
                className='font-medium text-blue-600 hover:underline'
            >
                Se prosjektet på GitHub →
            </a>
        </article>
    );
}
