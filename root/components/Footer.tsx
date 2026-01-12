export default function Footer() {
    return (
        <footer className="bg-white border-t border-zinc-100 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    {/* Branding */}
                    <div>
                        <h3 className="text-lg font-black uppercase tracking-tighter text-zinc-900 mb-4">LAGERIET</h3>
                        <p className="text-sm text-zinc-500 max-w-xs mx-auto md:mx-0">
                            Norges ledende leverandør av premium damputstyr. Vi garanterer kvalitet og rask levering.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wide text-zinc-900 mb-4">Snarveier</h4>
                        <ul className="space-y-2 text-sm text-zinc-500">
                            <li><a href="#" className="hover:text-zinc-900">Produkter</a></li>
                            <li><a href="#" className="hover:text-zinc-900">Kontakt oss</a></li>
                            <li><a href="#" className="hover:text-zinc-900">Frakt og levering</a></li>
                            <li><a href="#" className="hover:text-zinc-900">Personvern</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wide text-zinc-900 mb-4">Kundeservice</h4>
                        <p className="text-sm text-zinc-500 mb-2">
                            Har du spørsmål? Kontakt oss når som helst.
                        </p>
                        <a href="mailto:post@vaperiet.store" className="text-sm font-bold text-zinc-900 hover:underline">
                            post@vaperiet.store
                        </a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-zinc-100 text-center text-xs text-zinc-400">
                    &copy; {new Date().getFullYear()} Vaperiet. Alle rettigheter reservert.
                </div>
            </div>
        </footer>
    );
}
