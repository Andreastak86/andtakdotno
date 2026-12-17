import { SectionHeading } from "@/components/layout/section-heading";

export function About() {
    return (
        <section
            id='om-meg'
            aria-labelledby='om-meg-tittel'
            className='border-t border-line bg-surface'
        >
            <div className='mx-auto max-w-6xl px-6 py-24 sm:px-8 md:py-32 lg:px-10'>
                <div className='grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20'>
                    <SectionHeading
                        index='01'
                        label='Om meg'
                        id='om-meg-tittel'
                        title={
                            <>
                                Fra salg og ledelse til{" "}
                                <em className='text-fjord-light'>IT-drift</em>{" "}
                                og utvikling.
                            </>
                        }
                    />

                    <div className='space-y-6 text-lg leading-8 text-ink-soft'>
                        <p className='font-heading text-2xl leading-9 text-ink'>
                            Jeg jobber med IT-drift, systemadministrasjon,
                            digitalisering og systemutvikling i Bergen.
                        </p>

                        <p>
                            Gjennom JobLoop og Varegg Arena har jeg en variert
                            arbeidshverdag med blant annet brukeradministrasjon,
                            tilgangsstyring, nettverk, serverdrift, brukerstøtte
                            og utvikling av digitale løsninger.
                        </p>

                        <p>
                            Før jeg begynte å jobbe med IT, jobbet jeg i mange år
                            med salg, kunderådgivning og ledelse. Det er erfaring
                            jeg har stor nytte av i jobben jeg gjør i dag.
                        </p>

                        <p>
                            Teknologi er både jobb og hobby for meg. På fritiden
                            går det gjerne i programmering, servermiljøer,
                            skyteknologi, AI og små og store prosjekter. Jeg
                            liker å prøve ut nye ting, forstå hvordan de fungerer
                            og finne ut hva jeg kan bruke dem til.
                        </p>

                        <p>
                            AI har jeg brukt i flere år, med ChatGPT, Claude og
                            Gemini. Jeg har også trent egne maskinlæringsmodeller
                            i Python med scikit-learn, og satt opp språkmodeller
                            som kjører lokalt.
                        </p>

                        <blockquote className='border-l-2 border-signal pl-6 font-heading text-2xl italic leading-9 text-ink'>
                            Det er nettopp det jeg liker med IT-faget – man blir
                            aldri ferdig utlært.
                        </blockquote>
                    </div>
                </div>
            </div>
        </section>
    );
}
