export function About() {
    return (
        <section className='bg-white'>
            <div className='mx-auto max-w-6xl px-6 py-16 sm:px-8 md:py-20 lg:px-10'>
                <div className='grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16'>
                    <div>
                        <p className='text-sm font-medium uppercase tracking-[0.2em] text-stone-500'>
                            Om meg
                        </p>

                        <h2 className='mt-3 max-w-xl text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl'>
                            Fra salg og ledelse til{" "}
                            <span className='whitespace-nowrap text-primary'>IT-drift</span> og
                            utvikling.
                        </h2>
                    </div>

                    <div className='space-y-5 text-base leading-8 text-stone-700 sm:text-lg'>
                        <p>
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
                            skyteknologi, AI og små og store prosjekter. Jeg liker å
                            prøve ut nye ting, forstå hvordan de fungerer og
                            finne ut hva jeg kan bruke dem til.
                        </p>

                        <p>
                            AI har jeg brukt i flere år, med ChatGPT, Claude og
                            Gemini. Jeg har også trent egne
                            maskinlæringsmodeller i Python med scikit-learn, og
                            satt opp språkmodeller som kjører lokalt.
                        </p>

                        <p>
                            Det er nettopp det jeg liker med IT-faget – man blir
                            aldri ferdig utlært.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
