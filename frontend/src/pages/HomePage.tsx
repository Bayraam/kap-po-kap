import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

export type ArticleItem = {
    slug: string
    category: string
    author: string
    title: string
    excerpt: string
    paragraphs: string[]
}

type HomeAppeal = {
    id: number
    blood_type: string
    city: string
    hospital: string
    urgency: 'low' | 'medium' | 'high'
    deadline: string
    created_at?: string
    status?: string
}

export const ARTICLES_DATA: Record<'en' | 'bs', ArticleItem[]> = {
    bs: [
        {
            slug: 'ko-moze-darovati-krv',
            category: 'Priprema',
            author: 'Smjernice za darivaoce',
            title: 'Ko može darovati krv i kako izgleda dolazak',
            excerpt: 'Šta pojesti i popiti prije dolaska i zašto je razgovor s ljekarom tu zbog tebe.',
            paragraphs: [
                'Većina zdravih punoljetnih osoba može darovati krv ako ispunjava osnovne zdravstvene uslove, ima dovoljno tjelesne težine i prođe kratak ljekarski razgovor i provjeru prije samog davanja.',
                'Najčešća greška prvih darivalaca je da dođu praznog stomaka ili dehidrirani. Nekoliko sati ranije pojedi lagan obrok, popij dovoljno vode i izbjegavaj težak, mastan obrok neposredno prije odlaska.',
                'Ponesi lični dokument i nemoj se ustručavati reći ljekaru ako si umoran, loše si spavao ili trenutno piješ neku terapiju. Darivanje je sigurno samo kada je sigurno i za tebe.',
            ],
        },
        {
            slug: 'zasto-je-razmak-90-dana-vazan',
            category: 'Oporavak',
            author: 'Pravilo 90 dana',
            title: 'Zašto čekamo 90 dana između dva darivanja',
            excerpt: 'Zašto aplikacija prati datum zadnjeg darivanja i čuva vrijeme oporavka.',
            paragraphs: [
                'Nakon darivanja krvi organizmu treba vremena da nadoknadi tečnost, crvena krvna zrnca i zalihe željeza. Kod muškaraca je uobičajeni razmak najmanje tri mjeseca (oko 90 dana), a ljekari uvijek daju konačnu riječ.',
                'U žurbi da se pomogne nekome ko je u hitnoj situaciji, ljudi se nekad jave prerano jer žele pomoći. Zato Kap po kap prati datum tvog zadnjeg darivanja i ne gura te u poziv dok ne prođe period oporavka.',
                'Redovno, ali odgovorno darivanje — tek kad si stvarno spreman — čuva i tebe i one kojima će tvoja krv trebati sutra.',
            ],
        },
        {
            slug: 'pomoc-drugome-i-sevap',
            category: 'Humanost i sevap',
            author: 'Dobro djelo',
            title: 'Kad pomogneš nepoznatom čovjeku — sevap i podrška',
            excerpt: 'Koliko znači kad se neko odazove onda kada porodica ne zna kome više da se obrati.',
            paragraphs: [
                'Ko god je ikada imao nekoga u bolnici kome je hitno trebala krv zna koliko je to težak osjećaj. Često se u tim trenucima ljudi oslanjaju na poznanike, objave i dobru volju potpunih stranaca.',
                'Pomoći drugom čovjeku u nevolji — i učiniti dobro djelo sa nijetom sevapa — ima posebnu ljudsku i duhovnu vrijednost.',
                'Ne moraš svaki dan napraviti veliku stvar, ali ponekad je dovoljno da podijeliš svoju kap, odvojiš sat vremena i nekome vratiš nadu.',
            ],
        },
    ],
    en: [
        {
            slug: 'ko-moze-darovati-krv',
            category: 'Preparation',
            author: 'Donor Guide',
            title: 'Who can donate blood and what to expect',
            excerpt: 'What to eat and drink beforehand and why pre-donation screening protects you.',
            paragraphs: [
                'Most healthy adults who meet basic medical criteria, weight guidelines, and pre-donation screening can give blood safely after a brief health check and hemoglobin test.',
                'A common mistake for first-time donors is showing up on an empty stomach or dehydrated. Have a light meal a few hours beforehand, drink plenty of water, and skip heavy greasy food right before going.',
                'Bring a valid ID and be upfront with the medical team if you feel unwell, slept poorly, or take medication. Safe donation starts with the donor being in good shape.',
            ],
        },
        {
            slug: 'zasto-je-razmak-90-dana-vazan',
            category: 'Recovery',
            author: '90-Day Rule',
            title: 'Why the 90-day waiting period matters',
            excerpt: 'Why the platform tracks your last donation date and protects recovery.',
            paragraphs: [
                'After donating blood, your body needs time to replenish plasma, red blood cells, and iron stores. Standard intervals are spaced out over months so donors do not become depleted.',
                'When an urgent appeal goes out, willing people sometimes want to step in too soon. Kap po kap checks your last donation date so you are not nudged before your recovery window passes.',
                'Giving blood sustainably—only when your body is ready—keeps you healthy and able to help again later.',
            ],
        },
        {
            slug: 'pomoc-drugome-i-sevap',
            category: 'Care & Sevap',
            author: 'Doing Good',
            title: 'Helping someone in need—sevap and care',
            excerpt: 'What it means when a stranger steps up when a family needs urgent help.',
            paragraphs: [
                'Anyone who has had a loved one in the hospital needing blood knows how stressful the wait can be. Families often rely on community goodwill and people willing to show up on short notice.',
                'Helping another person in need—and doing a good deed with the intention of sevap—carries deep human and spiritual value.',
                'You do not need grand gestures every day; sometimes giving a little of your time and blood is what makes the real difference.',
            ],
        },
    ],
}

function formatAgeLabel(createdAt: string | undefined, lang: 'en' | 'bs'): string | null {
    if (!createdAt) return null
    const created = new Date(createdAt).getTime()
    if (Number.isNaN(created)) return null
    const diffHours = Math.max(0, Math.floor((Date.now() - created) / (1000 * 60 * 60)))
    if (diffHours < 1) {
        return lang === 'bs' ? 'Objavljeno maločas' : 'Posted under 1h ago'
    }
    if (diffHours < 24) {
        return lang === 'bs' ? `Objavljeno prije ${diffHours}h` : `Posted ${diffHours}h ago`
    }
    const diffDays = Math.floor(diffHours / 24)
    return lang === 'bs' ? `Objavljeno prije ${diffDays}d` : `Posted ${diffDays}d ago`
}

function HomePage() {
    const { user } = useAuth()
    const { lang } = useLanguage()
    const [appeals, setAppeals] = useState<HomeAppeal[]>([])
    const [loadingAppeals, setLoadingAppeals] = useState(true)

    useEffect(() => {
        async function fetchAppeals() {
            try {
                const res = await fetch('http://localhost:3000/api/appeals')
                if (!res.ok) return
                const data: HomeAppeal[] = await res.json()
                setAppeals(data.slice(0, 3))
            } catch {
                // Tiha obrada ako backend trenutno nije pokrenut
            } finally {
                setLoadingAppeals(false)
            }
        }
        fetchAppeals()
    }, [])

    const copy =
        lang === 'bs'
            ? {
                badge: 'KAP PO KAP',
                title: 'Svaka kap je važna. Svaki darivalac znači.',
                subtitle:
                    'Povezujemo ljude kojima je potrebna krv sa dobrovoljnim darivaocima širom Bosne i Hercegovine.',
                privacyLine: 'Tvoj broj telefona ostaje privatan.',
                regionLine: 'Povezivanje darivalaca širom Bosne i Hercegovine.',
                needBlood: 'Trebam krv',
                wantDonate: 'Želim darovati krv',
                howTitle: 'Kako funkcioniše Kap po kap',
                steps: [
                    { step: '1', text: 'Nekome je hitno potrebna krv.' },
                    { step: '2', text: 'Zahtjev se objavi i provjeri.' },
                    { step: '3', text: 'Davaoci se jave i pomognu.' },
                ],
                activeAppeals: 'Aktivni apeli',
                viewAll: 'Pogledaj sve →',
                noAppeals: 'Trenutno nema objavljenih aktivnih apela.',
                loadingAppeals: 'Učitavanje aktivnih apela...',
                neededBy: 'Rok / potrebno do',
                verified: 'Provjeren zahtjev',
                viewDetails: 'Detalji',
                urgent: 'Hitno',
                active: 'Aktivno',
                articlesTitle: 'Kratki vodiči i tekstovi',
                openArticle: 'Pročitaj u novom prozoru ↗',
            }
            : {
                badge: 'KAP PO KAP',
                title: 'Every drop counts. Every donor matters.',
                subtitle:
                    'Connecting people in need of blood with voluntary donors across Bosnia and Herzegovina.',
                privacyLine: 'Your phone number stays private.',
                regionLine: 'Connecting donors across Bosnia and Herzegovina.',
                needBlood: 'I need blood',
                wantDonate: 'I want to donate blood',
                howTitle: 'How Kap po kap works',
                steps: [
                    { step: '1', text: 'Someone needs blood.' },
                    { step: '2', text: 'A request is published.' },
                    { step: '3', text: 'Donors connect and help.' },
                ],
                activeAppeals: 'Active blood appeals',
                viewAll: 'View all →',
                noAppeals: 'There are currently no active blood appeals.',
                loadingAppeals: 'Loading active appeals...',
                neededBy: 'Needed by',
                verified: 'Verified request',
                viewDetails: 'View details',
                urgent: 'Urgent',
                active: 'Active',
                articlesTitle: 'Guides & short reads',
                openArticle: 'Read in new window ↗',
            }

    return (
        <div className="mx-auto max-w-6xl space-y-8">
            {/* Hero sekcija */}
            <section className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-8">
                <span className="inline-block rounded-md bg-red-100 px-2.5 py-1 text-xs font-bold tracking-wider text-red-800">
                    {copy.badge}
                </span>
                <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    {copy.title}
                </h1>
                <p className="mt-2.5 max-w-2xl text-base text-gray-600">{copy.subtitle}</p>

                <div className="mt-4 space-y-1.5 text-sm text-gray-700">
                    <p className="flex items-center gap-2">
                        <span className="font-semibold text-emerald-700">✓</span>
                        <span>{copy.privacyLine}</span>
                    </p>
                    <p className="flex items-center gap-2">
                        <span className="font-semibold text-red-700">•</span>
                        <span>{copy.regionLine}</span>
                    </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link
                        to="/appeals/new"
                        className="flex-1 rounded-xl bg-red-700 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-red-800"
                    >
                        {copy.needBlood}
                    </Link>
                    <Link
                        to={user ? '/appeals-for-me' : '/register'}
                        className="flex-1 rounded-xl border border-red-700 bg-white px-5 py-3 text-center text-sm font-semibold text-red-700 hover:bg-red-50"
                    >
                        {copy.wantDonate}
                    </Link>
                </div>
            </section>

            {/* Kako funkcioniše u 3 koraka */}
            <section className="rounded-2xl border border-gray-200 bg-white px-6 py-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    {copy.howTitle}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {copy.steps.map((item) => (
                        <div
                            key={item.step}
                            className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-2.5"
                        >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-700 text-xs font-bold text-white">
                                {item.step}
                            </span>
                            <p className="text-sm font-medium text-gray-800">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Aktivni apeli */}
            <section className="space-y-3">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">{copy.activeAppeals}</h2>
                    <Link to="/appeals" className="text-sm font-semibold text-red-700 hover:underline">
                        {copy.viewAll}
                    </Link>
                </div>

                {loadingAppeals ? (
                    <p className="text-sm text-gray-500">{copy.loadingAppeals}</p>
                ) : appeals.length === 0 ? (
                    <div className="rounded-xl border border-gray-200 bg-white p-5 text-sm text-gray-600 shadow-sm">
                        {copy.noAppeals}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {appeals.map((appeal) => {
                            const isUrgent = appeal.urgency === 'high'
                            const ageLabel = formatAgeLabel(appeal.created_at, lang)

                            return (
                                <div
                                    key={appeal.id}
                                    className={`flex flex-col justify-between rounded-xl border bg-white p-5 shadow-sm ${isUrgent ? 'border-red-300 ring-1 ring-red-100' : 'border-gray-200'
                                        }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <span
                                                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${isUrgent
                                                        ? 'bg-red-100 text-red-800'
                                                        : 'bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                {isUrgent ? copy.urgent : copy.active}
                                            </span>
                                            <span className="text-[11px] font-medium text-emerald-700">
                                                ✓ {copy.verified}
                                            </span>
                                        </div>

                                        <p className="mt-3 text-2xl font-bold text-red-700">
                                            {appeal.blood_type}
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-gray-900">
                                            {appeal.city}
                                        </p>
                                        <p className="mt-0.5 text-xs text-gray-600">{appeal.hospital}</p>

                                        <div className="mt-3 space-y-1 border-t border-gray-100 pt-2.5 text-xs text-gray-600">
                                            <p>
                                                <span className="font-medium text-gray-700">{copy.neededBy}:</span>{' '}
                                                <strong>{new Date(appeal.deadline).toLocaleDateString('en-GB')}</strong>
                                            </p>
                                            {ageLabel && <p className="text-gray-500">{ageLabel}</p>}
                                        </div>
                                    </div>

                                    <Link
                                        to={`/appeals/${appeal.id}`}
                                        className="mt-4 inline-block text-sm font-semibold text-red-700 hover:underline"
                                    >
                                        {copy.viewDetails} →
                                    </Link>
                                </div>
                            )
                        })}
                    </div>
                )}
            </section>

            {/* Kompaktni članci u novom prozoru */}
            <section className="space-y-3">
                <h2 className="text-lg font-bold text-gray-900">{copy.articlesTitle}</h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {ARTICLES_DATA[lang].map((article) => (
                        <article
                            key={article.slug}
                            className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                        >
                            <div>
                                <div className="flex items-center justify-between gap-2">
                                    <span className="rounded bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-700">
                                        {article.category}
                                    </span>
                                    <span className="text-[11px] text-gray-500">{article.author}</span>
                                </div>
                                <h3 className="mt-2 text-sm font-bold text-gray-900">{article.title}</h3>
                                <p className="mt-1 text-xs leading-relaxed text-gray-600">{article.excerpt}</p>
                            </div>

                            <a
                                href={`/articles/${article.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 inline-block text-xs font-semibold text-red-700 hover:underline"
                            >
                                {copy.openArticle}
                            </a>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default HomePage