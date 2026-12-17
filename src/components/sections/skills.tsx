import { skillGroups } from "@/lib/data/skills";
import { SectionHeading } from "@/components/layout/section-heading";

export function Skills() {
    const featured = skillGroups.filter((group) => group.highlight);
    const rest = skillGroups.filter((group) => !group.highlight);

    return (
        <section
            id='kompetanse'
            aria-labelledby='kompetanse-tittel'
            className='bg-sage'
        >
            <div className='mx-auto max-w-6xl px-6 py-24 sm:px-8 md:py-32 lg:px-10'>
                <SectionHeading
                    index='04'
                    label='Kompetanse'
                    id='kompetanse-tittel'
                    title={
                        <>
                            Det jeg kan, sortert etter{" "}
                            <em className='text-fjord-light'>fagområde</em>.
                        </>
                    }
                    intro='Der noe er lært gjennom egne prosjekter eller øvingsmiljøer, og ikke i jobb, står det i parentes.'
                />

                {featured.map((group) => (
                    <div
                        key={group.title}
                        className='mt-14 grid gap-6 rounded-2xl bg-fjord p-7 text-paper sm:p-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12'
                    >
                        <div>
                            <p className='font-mono text-xs uppercase tracking-[0.15em] text-signal'>
                                I fokus
                            </p>
                            <h3 className='mt-3 text-3xl'>{group.title}</h3>
                        </div>
                        <ul className='grid gap-x-8 sm:grid-cols-2'>
                            {group.items.map((item) => (
                                <li
                                    key={item}
                                    className='border-b border-mist/20 py-3 text-paper/90'
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                <div className='mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3'>
                    {rest.map((group, index) => (
                        <div key={group.title}>
                            <p className='font-mono text-xs text-signal-ink'>
                                {String(index + 1).padStart(2, "0")}
                            </p>
                            <h3 className='mt-2 border-b border-ink/15 pb-4 text-2xl leading-tight text-ink'>
                                {group.title}
                            </h3>
                            <ul className='mt-2'>
                                {group.items.map((item) => (
                                    <li
                                        key={item}
                                        className='border-b border-ink/10 py-2.5 text-ink'
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
