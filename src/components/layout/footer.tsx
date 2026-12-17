export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className='border-t border-mist/15 bg-fjord-deep text-mist'>
            <div className='mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10'>
                <p>
                    <span className='font-heading text-base text-paper'>
                        Andreas Takvam
                    </span>
                    <span className='mx-3 text-mist/50'>·</span>
                    Bedre enn i går er mitt eneste mål.
                </p>
                <p className='font-mono text-xs uppercase tracking-[0.15em]'>
                    © {year} · Bergen
                </p>
            </div>
        </footer>
    );
}
