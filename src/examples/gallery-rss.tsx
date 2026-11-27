/*
 * ============================================================================
 *  GALLERI MED DEVIANTART RSS-FEED (XML)
 * ============================================================================
 *
 *  Denne siden henter bilder fra DeviantArt sitt offentlige RSS-feed, og viser
 *  dem på nettsiden. Galleri-navn og beskrivelser skriver vi selv i koden.
 *
 *  Slik henger det sammen:
 *
 *    1. Vi lister opp galleriene vi vil vise (id, navn og tekst)
 *    2. For hvert galleri henter vi RSS-feedet, som er en lang XML-tekst
 *    3. Vi plukker ut tittel og bilde-adresse fra teksten med regex
 *    4. Vi viser alt som HTML
 *
 *  Du trenger INGEN nøkler eller innlogging. RSS-feedet er åpent for alle,
 *  akkurat som en vanlig nettside.
 *
 *  PRØV SELV: Åpne denne adressen i nettleseren for å se hva vi henter:
 *    https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:andytee09/104061127
 *
 *  Sammenlign gjerne med API-versjonen (JSON). Der får vi ferdig strukturerte
 *  data, mens her må vi lete i teksten selv.
 * ============================================================================
 */

/*
 * ----------------------------------------------------------------------------
 *  STEG 1: Galleriene vi vil vise
 * ----------------------------------------------------------------------------
 *  RSS-feedet gir oss bare bildene, ikke navnet på galleriet. Derfor skriver
 *  vi navn og beskrivelse selv.
 *
 *  Id-en finner du i adressen til galleriet på DeviantArt:
 *    deviantart.com/andytee09/gallery/104061130/badeand
 *                                     ^^^^^^^^^
 *                                     dette er id-en
 *
 *  Dette er en liste (array) med objekter. Hvert objekt er ett galleri.
 *
 *  PRØV SELV: Bytt rekkefølgen på galleriene. Hva skjer på siden?
 *  PRØV SELV: Lag et nytt galleri på DeviantArt og legg det til her.
 */
const galleries = [
    {
        id: "104061130",
        name: "BadeAnd",
        text: "En liten skøyer, alltid glad og er meget gul, BadeAnd har også fantastiske flyteegenskaper",
    },
    {
        id: "104061129",
        name: "MikkeRev",
        text: "Skogens slue luring. Alltid på vakt, men liker også å slappe av på en stubbe med tavlen sin.",
    },
    {
        id: "104061127",
        name: "Harepus",
        text: "Gulerøtter er det beste som finnes",
    },
];

/*
 * ----------------------------------------------------------------------------
 *  STEG 2 og 3: Hent bildene i ett galleri
 * ----------------------------------------------------------------------------
 *  Funksjonen er "async" fordi den må vente på svar fra DeviantArt.
 *  "await" betyr "vent her til svaret har kommet".
 *
 *  - fetch(url)             Spør DeviantArt om RSS-feedet (som når nettleseren
 *                           åpner en side).
 *  - revalidate: 3600       Next.js husker svaret i 3600 sekunder (1 time).
 *                           Da slipper vi å spørre DeviantArt hver gang noen
 *                           åpner siden. Nye bilder dukker derfor opp innen 1 time.
 *  - res.text()             Gir oss svaret som ren tekst. RSS er XML, ikke JSON,
 *                           så vi kan ikke bruke res.json() her.
 */
async function getImages(galleryId: string) {
    // Bakgrunnstegn (`) lar oss sette inn variabler med ${...}
    const url = `https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:andytee09/${galleryId}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    const xml = await res.text();

    /*
     * Teksten vi får tilbake ser (forenklet) slik ut:
     *
     *   <rss><channel>
     *     <title>andytee09's gallery</title>
     *     <item>
     *       <title>Min hare</title>
     *       <media:content url="https://images-wixmp-....jpg" ... />
     *     </item>
     *     <item>
     *       <title>Hare nummer to</title>
     *       <media:content url="https://images-wixmp-....jpg" ... />
     *     </item>
     *   </channel></rss>
     *
     * Hvert bilde ligger i sin egen <item>-blokk. Vi deler opp teksten, og
     * leter etter tittel og bilde-adresse i hver bit.
     */
    return (
        xml
            // Del teksten opp der det står "<item>". Da får vi en liste med biter.
            .split("<item>")

            // Fjern den første biten. Den er alt FØR første <item> (info om
            // selve feedet), og inneholder ingen bilder.
            .slice(1)

            // Gjør hver bit om til et objekt: { title: "...", image: "..." }
            // Parentesene rundt { } trengs for å returnere et objekt direkte.
            .map((item) => ({
                // .match() leter etter et mønster (regex) i teksten.
                //   <title>    finn akkurat denne teksten
                //   (.*?)      ta vare på alt fram til...
                //   <\/title>  ...</title>  (\/ er en "escapet" skråstrek)
                // [1] er det som stod inne i parentesen, altså selve tittelen.
                // ?. hindrer krasj hvis ingenting ble funnet (match gir null).
                // ?? "" bruker tom tekst hvis vi ikke fant noe.
                title: item.match(/<title>(.*?)<\/title>/)?.[1] ?? "",

                // Samme idé for bilde-adressen:
                //   <media:content url="   finn akkurat denne teksten
                //   ([^"]+)                ta vare på alle tegn som IKKE er "
                //   "                      ...fram til neste anførselstegn
                image: item.match(/<media:content url="([^"]+)"/)?.[1] ?? "",
            }))
    );

    /*
     * Ulempen med regex på XML: Hvis DeviantArt endrer formatet bare litt
     * (f.eks. setter height="..." foran url="..."), finner ikke mønsteret noe
     * lenger. Derfor bruker man oftest et API med JSON i ekte prosjekter.
     *
     * PRØV SELV: Legg til console.log(xml) over return, og se hele teksten
     * i terminalen der npm run dev kjører. Finner du flere ting du kunne
     * hentet ut, f.eks. <link> (adressen til bildet på DeviantArt)?
     */
}

/*
 * ----------------------------------------------------------------------------
 *  STEG 4: Selve siden
 * ----------------------------------------------------------------------------
 *  Dette er en "async Server Component". Den kjører på serveren, ikke i
 *  nettleseren. Derfor kan vi bruke await og hente data direkte her.
 */
export default async function GalleryPage() {
    return (
        <main className='mx-auto max-w-6xl px-4 py-16'>
            <h1 className='mb-8 text-3xl font-bold'>Galleri</h1>

            {/*
             * .map() går gjennom hvert galleri i lista vår og lager en
             * <section> for hvert. Funksjonen er async fordi vi må vente
             * på bildene fra DeviantArt.
             */}
            {galleries.map(async (gallery) => {
                // Hent bildene for akkurat dette galleriet (STEG 2 og 3)
                const images = await getImages(gallery.id);

                return (
                    // key hjelper React å holde styr på hvert element i lista.
                    // Den må være unik, derfor bruker vi id-en.
                    <section key={gallery.id} className='mb-12'>
                        {/* Navnet og teksten kommer fra vår egen galleries-liste */}
                        <h2 className='text-2xl font-semibold'>
                            {gallery.name}
                        </h2>
                        <p className='mb-4'>{gallery.text}</p>

                        {/*
                         * Ett <img> per bilde vi fant i RSS-feedet.
                         * PRØV SELV: Gjør hvert bilde til en lenke som åpner
                         * bildet på DeviantArt. (Tips: hent ut <link> på samme
                         * måte som <title>, og bruk <a href={img.link}> rundt <img>.)
                         */}
                        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                            {images.map((img) => (
                                // Next.js anbefaler <Image> i stedet for <img>.
                                // Vi bruker <img> her for å holde eksempelet enkelt.
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    key={img.image}
                                    src={img.image}
                                    alt={img.title}
                                />
                            ))}
                        </div>
                    </section>
                );
            })}
        </main>
    );
}
