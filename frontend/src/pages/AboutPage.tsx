import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

function AboutPage() {
    const { lang } = useLanguage()

    const copy =
        lang === 'bs'
            ? {
                eyebrow: 'O platformi',
                title: 'Kap po kap',
                subtitle:
                    'Digitalna platforma za povezivanje hitnih apela za krv, organizovanih akcija darivanja i dobrovoljnih darivalaca u Bosni i Hercegovini.',
                whoTitle: 'Tim iza projekta',
                whoText:
                    'Kap po kap je timski studentski full-stack projekat (2 člana) razvijen u okviru kursa: Harun Bajramović je radio razvoj i implementaciju aplikacije (frontend, backend i baza), dok je Semih Bergel radio prezentaciju i prateću dokumentaciju.',
                ideaTitle: 'Kako je nastala ideja',
                ideaText:
                    'Ideja je proizašla iz situacija u kojima hitni pozivi za darivanje krvi kruže kroz brojne poruke i objave na društvenim mrežama često bez jasne informacije da li je apel još aktivan, ko već može pomoći i kako na siguran način stupiti u kontakt.',
                whyTitle: 'Zašto je platforma napravljena',
                whyText:
                    'Cilj je bio objediniti apele, akcije darivanja i profile darivalaca na jednom mjestu, uz jasna pravila koja čuvaju zdravlje i privatnost: praćenje 90-dnevnog razmaka između darivanja, administrativnu provjeru objava i prikaz broja telefona tek kada se podobni darivalac odazove.',
                highlights: [
                    {
                        label: 'Sigurnost darivaoca',
                        value: 'Automatska provjera intervala od 90 dana od zadnjeg darivanja.',
                    },
                    {
                        label: 'Kontrola i pouzdanost',
                        value: 'Pregled i odobravanje apela te administrativno vođenje akcija darivanja.',
                    },
                    {
                        label: 'Zaštita privatnosti',
                        value: 'Kontakt podaci ostaju skriveni dok se darivalac ne uključi u odgovor na apel.',
                    },
                ],
                disclaimer:
                    'Napomena: Darivanje krvi je uvijek dobrovoljno i podliježe stručnoj medicinskoj procjeni nadležnih zdravstvenih ustanova.',
                primaryCta: 'Pregled aktivnih apela',
                secondaryCta: 'Akcije darivanja',
            }
            : {
                eyebrow: 'About the platform',
                title: 'Kap po kap',
                subtitle:
                    'A web platform connecting urgent blood appeals, organized blood drives, and voluntary donors across Bosnia and Herzegovina.',
                whoTitle: 'Team behind the project',
                whoText:
                    'Kap po kap is a two-member student full-stack team project: Harun Bajramović built the application (frontend, backend, and database), while Semih Bergel handled the presentation and supporting documentation.',
                ideaTitle: 'How the idea started',
                ideaText:
                    'The idea grew out of everyday situations where urgent blood requests get scattered across chats and social feeds often without clear status updates, eligibility clarity, or a straightforward way to coordinate.',
                whyTitle: 'Why we built it',
                whyText:
                    'The goal was to bring appeals, blood drives, and donor profiles together in one clear workflow while respecting donor recovery and privacy: enforcing a 90-day post-donation interval, moderating submissions, and sharing phone numbers only when an eligible donor responds.',
                highlights: [
                    {
                        label: 'Donor safety',
                        value: 'Automatic tracking of the 90-day recovery window after a donation.',
                    },
                    {
                        label: 'Moderation & trust',
                        value: 'Review of submitted appeals and controlled publishing of blood drives.',
                    },
                    {
                        label: 'Privacy by design',
                        value: 'Phone numbers stay hidden until an eligible donor responds to an appeal.',
                    },
                ],
                disclaimer:
                    'Note: Blood donation is always voluntary and subject to medical screening by qualified transfusion professionals.',
                primaryCta: 'Browse active appeals',
                secondaryCta: 'Blood drives',
            }

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                {/* Header */}
                <div className="border-b border-gray-100 bg-gray-50/70 px-8 py-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-red-700">
                        {copy.eyebrow}
                    </p>
                    <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900">
                        {copy.title}
                    </h1>
                    <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-gray-600">
                        {copy.subtitle}
                    </p>
                </div>

                {/* Narrative sections */}
                <div className="space-y-6 px-8 py-7">
                    <div>
                        <h2 className="text-base font-bold text-gray-900">{copy.whoTitle}</h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-gray-700">{copy.whoText}</p>
                    </div>

                    <div className="border-t border-gray-100 pt-5">
                        <h2 className="text-base font-bold text-gray-900">{copy.ideaTitle}</h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-gray-700">{copy.ideaText}</p>
                    </div>

                    <div className="border-t border-gray-100 pt-5">
                        <h2 className="text-base font-bold text-gray-900">{copy.whyTitle}</h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-gray-700">{copy.whyText}</p>
                    </div>

                    {/* Three key points */}
                    <div className="grid grid-cols-1 gap-3 border-t border-gray-100 pt-5 sm:grid-cols-3">
                        {copy.highlights.map((item) => (
                            <div
                                key={item.label}
                                className="rounded-xl border border-gray-200/80 bg-gray-50/60 p-4"
                            >
                                <p className="text-xs font-bold uppercase tracking-wide text-red-700">
                                    {item.label}
                                </p>
                                <p className="mt-1.5 text-xs leading-relaxed text-gray-700">
                                    {item.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Note and buttons */}
                    <p className="border-t border-gray-100 pt-4 text-xs leading-relaxed text-gray-500">
                        {copy.disclaimer}
                    </p>

                    <div className="flex flex-wrap gap-3 pt-1">
                        <Link
                            to="/appeals"
                            className="rounded-lg bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800"
                        >
                            {copy.primaryCta}
                        </Link>
                        <Link
                            to="/drives"
                            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                        >
                            {copy.secondaryCta}
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AboutPage