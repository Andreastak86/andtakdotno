/*
 * ============================================================================
 *  GALLERI: LANDINGSSIDE  (/gallery)
 * ============================================================================
 *
 *  Denne siden viser et kort for hvert galleri: et forsidebilde, navnet og
 *  beskrivelsen vår. Klikker du på et kort, kommer du til showroom, der
 *  alle bildene i galleriet ligger.
 *
 *  Selve API-koden ligger i ./deviantart.ts. Her bruker vi bare funksjonene.
 *
 *  Mappestruktur:
 *
 *    gallery/
 *      deviantart.ts            <- all kode som snakker med API-et
 *      page.tsx                 <- denne filen (landingssiden)
 *      showroom/
 *        layout.tsx             <- navbaren til venstre
 *        page.tsx               <- /gallery/showroom ("velg et galleri")
 *        [gallery]/page.tsx     <- /gallery/showroom/BadeAnd osv. (bildene)
 * ============================================================================
 */

import Link from "next/link";
import { descriptions, getFolders, getImages } from "./deviantart";

export const metadata = {
    title: "Galleri",
};

export default async function GalleryPage() {
    const folders = await getFolders();

    // Vi bruker det første bildet i hvert galleri som forsidebilde.
    // (Vi henter ikke med limit=1, fordi det første innlegget kan være et
    // tekst-innlegg uten bilde, og da får vi ingen forside.)
    // Promise.all() henter alle galleriene samtidig.
    const galleries = await Promise.all(
        folders.map(async (folder) => {
            const [cover] = await getImages(folder.folderid);
            return { folder, cover };
        }),
    );

    return (
        <div className='mx-auto max-w-6xl px-4 py-16'>
            <header className='mb-12 max-w-2xl'>
                <p className='mb-2 text-sm font-medium uppercase tracking-widest text-accent'>
                    Galleri
                </p>
                <h1 className='mb-4 text-4xl font-bold sm:text-5xl'>
                    Figurer og fantasi
                </h1>
                <p className='text-lg text-muted'>
                    Bilder hentet direkte fra DeviantArt via API-et deres. Velg
                    et galleri for å se alle bildene i showroom.
                </p>
                <Link
                    href='/gallery/showroom'
                    className='mt-6 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90'
                >
                    Gå til showroom →
                </Link>
            </header>

            {/*
             * Ett kort per galleri. Hele kortet er en lenke.
             * encodeURIComponent() gjør navnet trygt å ha i en adresse
             * (f.eks. hvis det inneholder mellomrom eller æøå).
             * VALGFRITT: For våre gallerier ville `/gallery/showroom/${folder.name}`
             * fungert like bra.
             */}
            <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
                {galleries.map(({ folder, cover }) => (
                    <Link
                        key={folder.folderid}
                        href={`/gallery/showroom/${encodeURIComponent(folder.name)}`}
                        className='group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition hover:-translate-y-1 hover:shadow-lg'
                    >
                        <div className='aspect-4/3 overflow-hidden bg-primary-soft'>
                            {cover?.content && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={cover.content.src}
                                    alt={cover.title}
                                    className='h-full w-full object-cover transition duration-500 group-hover:scale-105'
                                />
                            )}
                        </div>
                        <div className='p-5'>
                            <h2 className='mb-1 text-xl'>{folder.name}</h2>
                            <p className='text-sm text-muted'>
                                {descriptions[folder.name]}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
