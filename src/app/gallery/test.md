/\*

- ============================================================================
- GALLERI MED DEVIANTART-API
- ============================================================================
-
- Denne siden henter galleri-navn og bilder fra DeviantArt sitt offisielle
- API, og viser dem på nettsiden. Beskrivelsene skriver vi selv i koden.
-
- Slik henger det sammen:
-
-   1. Vi bytter app-nøklene våre mot en "access token" (en midlertidig nøkkel)
-   2. Vi spør API-et: "Hvilke gallerier har brukeren?"
-   3. For hvert galleri spør vi: "Hvilke bilder ligger i dette galleriet?"
-   4. Vi viser alt som HTML
-
- FØR DU STARTER:
-   - Registrer en app på https://www.deviantart.com/developers/
-   - Legg nøklene i filen .env.local i rotmappen til prosjektet:
-
-        DEVIANTART_CLIENT_ID=12345
-        DEVIANTART_CLIENT_SECRET=abcdef...
-
-   - Start dev-serveren på nytt (npm run dev) etter at du har endret .env.local
-
- .env.local skal ALDRI deles eller lastes opp til GitHub. Secret-en er som
- et passord for appen din.
- ============================================================================
  \*/

// Grunnadressen til API-et. Alle kall vi gjør starter med denne.
const API = "https://www.deviantart.com/api/v1/oauth2";

// Brukeren vi henter gallerier fra.
// PRØV SELV: Bytt til et annet DeviantArt-brukernavn og se hva som skjer.
// (Husk å oppdatere descriptions under, ellers vises ingen gallerier.)
const USERNAME = "andytee09";

/\*

- ***
- STEG 1: Våre egne beskrivelser
- ***
- Dette er data VI eier, så den ligger rett i koden.
-
- Record<string, string> betyr "et objekt der både nøkkelen og verdien er
- tekst". Nøkkelen er galleri-navnet, verdien er beskrivelsen.
-
- Lista fungerer også som et filter: KUN gallerier som står her blir vist.
- Navnet må stå nøyaktig som på DeviantArt, med store og små bokstaver.
-
- PRØV SELV: Fjern linjen med Harepus. Hva skjer med siden?
  \*/
  const descriptions: Record<string, string> = {
  BadeAnd:
  "En liten skøyer, alltid glad og er meget gul, BadeAnd har også fantastiske flyteegenskaper",
  MikkeRev:
  "Skogens slue luring. Alltid på vakt, men liker også å slappe av på en stubbe med tavlen sin.",
  Harepus: "Gulerøtter er det beste som finnes",
  };

/\*

- ***
- Typer: Hvordan ser svaret fra API-et ut?
- ***
- API-et sender tilbake MYE mer data enn dette, men vi beskriver bare feltene
- vi faktisk bruker. Det gir oss autofullføring og hjelper oss å oppdage
- skrivefeil (f.eks. "titel" i stedet for "title").
-
- Et galleri (Folder) ser slik ut i JSON:
- { "folderid": "42A13E87-5B3A-...", "name": "Harepus", ... }
-
- Et bilde (Deviation) ser slik ut i JSON:
- { "deviationid": "...", "title": "Min hare", "content": { "src": "https://..." }, ... }
-
- Spørsmålstegnet i "content?" betyr at feltet kan mangle. Tekst-innlegg har
- for eksempel ingen content, fordi de ikke har noe bilde.
-
- PRØV SELV: Legg til console.log(data) i koden under, og se hele svaret i
- terminalen der npm run dev kjører. Hvilke andre felt finnes?
  \*/
  type Folder = { folderid: string; name: string };
  type Deviation = {
  deviationid: string;
  title: string;
  content?: { src: string };
  };

/\*

- ***
- STEG 2: Hent en access token
- ***
- Vi sender IKKE client secret med hvert kall. I stedet bytter vi den én gang
- mot en access token, som er en midlertidig nøkkel (gyldig i ca. 1 time).
- Dette kalles "client credentials"-flyten i OAuth2.
-
-   - method: "POST" Vi SENDER data (nøklene våre), ikke bare henter.
-   - URLSearchParams Pakker dataene som et skjema: grant_type=...&client_id=...
-   - process.env.XXX Leser verdier fra .env.local. Utropstegnet (!) sier
-                           til TypeScript: "stol på meg, denne finnes".
-   - cache: "no-store" Ikke lagre svaret. Vi vil alltid ha en fersk token.
-
- Svaret ser slik ut:
- { "access_token": "abc123...", "token_type": "Bearer", "expires_in": 3600 }
  \*/
  async function getToken() {
  const res = await fetch("https://www.deviantart.com/oauth2/token", {
  method: "POST",
  body: new URLSearchParams({
  grant_type: "client_credentials",
  client_id: process.env.DEVIANTART_CLIENT_ID!,
  client_secret: process.env.DEVIANTART_CLIENT_SECRET!,
  }),
  cache: "no-store",
  });

    // res.json() gjør om teksten i svaret til et JavaScript-objekt
    const data = await res.json();
    return data.access_token as string;

}

/\*

- ***
- STEG 3: En hjelpefunksjon for å hente data fra API-et
- ***
- Vi skal gjøre flere kall, så vi samler det som er likt i én funksjon.
-
-   - path Resten av adressen, f.eks. "/gallery/folders?username=..."
-   - Authorization-header Her viser vi frem tokenet vårt. "Bearer" betyr
-                           "den som bærer denne nøkkelen, har tilgang".
-   - revalidate: 3600 Next.js husker svaret i 3600 sekunder (1 time).
-                           Da slipper vi å spørre DeviantArt hver gang noen
-                           åpner siden. Nye bilder dukker derfor opp innen 1 time.
-
- PRØV SELV: Fjern Authorization-linjen. Hvilken feilmelding får du fra API-et?
- (Tips: console.log svaret.)
  \*/
  async function getJson(path: string, token: string) {
  const res = await fetch(`${API}${path}`, {
  headers: { Authorization: `Bearer ${token}` },
  next: { revalidate: 3600 },
  });
  return res.json();
  }

/\*

- ***
- STEG 4: Selve siden
- ***
- Dette er en "async Server Component". Den kjører på serveren, ikke i
- nettleseren. Derfor kan vi trygt bruke secret-en vår her, den sendes aldri
- til den som besøker siden.
  \*/
  export default async function GalleryPage() {
  // Hent en fersk nøkkel før vi gjør noen andre kall
  const token = await getToken();

            // Endepunkt 1: Hent alle galleriene til brukeren.
            // ?username=...&limit=50 er "query-parametere": ekstra info til API-et.
            // limit=50 betyr "gi meg opptil 50 gallerier" (50 er maks for dette endepunktet).
            const folderData = await getJson(
                `/gallery/folders?username=${USERNAME}&limit=50`,
                token,
            );

            // API-et legger galleriene i en liste som heter "results".
            // .filter() beholder bare de galleriene som står i descriptions-lista.
            // "in" sjekker om objektet har en nøkkel med det navnet.
            // Da hoppes "Featured", "testing" og andre gallerier over automatisk.
            const folders: Folder[] = folderData.results.filter(
                (folder: Folder) => folder.name in descriptions,
            );

            return (
                <main className='mx-auto max-w-6xl px-4 py-16'>
                    <h1 className='mb-8 text-3xl font-bold'>Galleri</h1>

                    {/*
                     * .map() går gjennom hvert galleri og lager en <section> for hvert.
                     * Funksjonen er async fordi vi må vente på bildene fra API-et.
                     */}
                    {folders.map(async (folder) => {
                        // Endepunkt 2: Hent bildene i ETT galleri.
                        // folderid er galleriets unike id i API-et (en lang kode, ikke navnet).
                        // limit=24 er maks antall bilder per kall for dette endepunktet.
                        const data = await getJson(
                            `/gallery/${folder.folderid}?username=${USERNAME}&limit=24`,
                            token,
                        );

                        // Hopp over innlegg uten bilde (f.eks. tekst-innlegg).
                        // img.content?.src gir undefined hvis content mangler, og
                        // .filter() fjerner alt som er undefined.
                        const images: Deviation[] = data.results.filter(
                            (img: Deviation) => img.content?.src,
                        );

                        return (
                            // key hjelper React å holde styr på hvert element i lista.
                            // Den må være unik, derfor bruker vi id-en og ikke navnet.
                            <section key={folder.folderid} className='mb-12'>
                                {/* Navnet kommer fra DeviantArt */}
                                <h2 className='text-2xl font-semibold'>
                                    {folder.name}
                                </h2>

                                {/* Beskrivelsen kommer fra vår egen descriptions-liste */}
                                <p className='mb-4'>{descriptions[folder.name]}</p>

                                {/*
                                 * Ett <img> per bilde.
                                 * PRØV SELV: Gjør hvert bilde til en lenke som åpner
                                 * bildet på DeviantArt. (Tips: legg til url i Deviation-typen
                                 * og bruk <a href={img.url}> rundt <img>.)
                                 */}
                                <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                                    {images.map((img) => (
                                        // Next.js anbefaler <Image> i stedet for <img>.
                                        // Vi bruker <img> her for å holde eksempelet enkelt.
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            key={img.deviationid}
                                            src={img.content?.src}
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

/\*

- ============================================================================
- GALLERI MED DEVIANTART RSS-FEED (XML)
- ============================================================================
-
- Denne siden henter bilder fra DeviantArt sitt offentlige RSS-feed, og viser
- dem på nettsiden. Galleri-navn og beskrivelser skriver vi selv i koden.
-
- Slik henger det sammen:
-
-   1. Vi lister opp galleriene vi vil vise (id, navn og tekst)
-   2. For hvert galleri henter vi RSS-feedet, som er en lang XML-tekst
-   3. Vi plukker ut tittel og bilde-adresse fra teksten med regex
-   4. Vi viser alt som HTML
-
- Du trenger INGEN nøkler eller innlogging. RSS-feedet er åpent for alle,
- akkurat som en vanlig nettside.
-
- PRØV SELV: Åpne denne adressen i nettleseren for å se hva vi henter:
- https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:andytee09/104061127
-
- Sammenlign gjerne med API-versjonen (JSON). Der får vi ferdig strukturerte
- data, mens her må vi lete i teksten selv.
- ============================================================================
  \*/

/\*

- ***
- STEG 1: Galleriene vi vil vise
- ***
- RSS-feedet gir oss bare bildene, ikke navnet på galleriet. Derfor skriver
- vi navn og beskrivelse selv.
-
- Id-en finner du i adressen til galleriet på DeviantArt:
- deviantart.com/andytee09/gallery/104061130/badeand
-                                     ^^^^^^^^^
-                                     dette er id-en
-
- Dette er en liste (array) med objekter. Hvert objekt er ett galleri.
-
- PRØV SELV: Bytt rekkefølgen på galleriene. Hva skjer på siden?
- PRØV SELV: Lag et nytt galleri på DeviantArt og legg det til her.
  \*/
  const galleries = [
  {
  id: "104061130",
  name: "BadeAnd",
  text: "En liten skøyer, alltid glad og er meget gul",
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

/\*

- ***
- STEG 2 og 3: Hent bildene i ett galleri
- ***
- Funksjonen er "async" fordi den må vente på svar fra DeviantArt.
- "await" betyr "vent her til svaret har kommet".
-
-   - fetch(url) Spør DeviantArt om RSS-feedet (som når nettleseren
-                           åpner en side).
-   - revalidate: 3600 Next.js husker svaret i 3600 sekunder (1 time).
-                           Da slipper vi å spørre DeviantArt hver gang noen
-                           åpner siden. Nye bilder dukker derfor opp innen 1 time.
-   - res.text() Gir oss svaret som ren tekst. RSS er XML, ikke JSON,
-                           så vi kan ikke bruke res.json() her.

    \*/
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

/\*

- ***
- STEG 4: Selve siden
- ***
- Dette er en "async Server Component". Den kjører på serveren, ikke i
- nettleseren. Derfor kan vi bruke await og hente data direkte her.
  \*/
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
