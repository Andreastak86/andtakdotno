/*
 *  /gallery/showroom
 *
 *  Vises når ingen galleri er valgt ennå. Navbaren til venstre kommer fra
 *  layout.tsx, så her trenger vi bare en liten hilsen.
 */

export const metadata = {
    title: "Showroom",
};

export default function ShowroomPage() {
    return (
        <div className='flex min-h-80 items-center justify-center rounded-2xl border border-dashed border-border p-10 text-center'>
            <div>
                <h1 className='mb-2 text-2xl'>Velkommen til showroom</h1>
                <p className='text-muted'>
                    Velg et galleri i menyen for å se bildene.
                </p>
            </div>
        </div>
    );
}
