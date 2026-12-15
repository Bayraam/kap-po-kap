import { Link, useParams } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { ARTICLES_DATA } from './HomePage'

function ArticlePage() {
    const { slug } = useParams()
    const { lang } = useLanguage()

    const article = ARTICLES_DATA[lang].find((item) => item.slug === slug)

    const copy =
        lang === 'bs'
            ? {
                notFoundTitle: 'Članak nije pronađen',
                notFoundText: 'Traženi tekst ne postoji ili je adresa nepotpuna.',
                backHome: 'Nazad na početnu',
                browseAppeals: 'Pogledaj aktivne apele',
            }
            : {
                notFoundTitle: 'Article not found',
                notFoundText: 'This article could not be found.',
                backHome: 'Back to home',
                browseAppeals: 'Browse active appeals',
            }

    if (!article) {
        return (
            <div className="mx-auto max-w-2xl rounded-xl border border-gray-200 bg-white p-7 shadow-sm">
                <h1 className="text-2xl font-bold text-gray-900">{copy.notFoundTitle}</h1>
                <p className="mt-2 text-sm text-gray-600">{copy.notFoundText}</p>
                <Link
                    to="/"
                    className="mt-4 inline-block rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
                >
                    {copy.backHome}
                </Link>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-2xl">
            <article className="space-y-4 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                <p className="text-xs font-semibold text-red-700">{article.author}</p>
                <h1 className="text-3xl font-bold leading-snug text-gray-900">{article.title}</h1>
                <p className="text-sm font-medium text-gray-600">{article.excerpt}</p>

                <div className="space-y-4 border-t border-gray-100 pt-4">
                    {article.paragraphs.map((paragraph, index) => (
                        <p key={index} className="text-base leading-relaxed text-gray-800">
                            {paragraph}
                        </p>
                    ))}
                </div>

                <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                    <Link
                        to="/appeals"
                        className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
                    >
                        {copy.browseAppeals}
                    </Link>
                    <Link
                        to="/"
                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                    >
                        {copy.backHome}
                    </Link>
                </div>
            </article>
        </div>
    )
}

export default ArticlePage