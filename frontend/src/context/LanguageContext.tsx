import { createContext, useContext, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'bs'

const translations = {
    en: {
        brand: 'Kap po kap',
        home: 'Home',
        appeals: 'Appeals',
        drives: 'Drives',
        about: 'About',
        createAppeal: 'Create appeal',
        myAppeals: 'My appeals',
        donorProfile: 'Donor profile',
        appealsForMe: 'Appeals for me',
        admin: 'Admin',
        login: 'Log in',
        register: 'Register',
        logout: 'Log out',
        createAppealTitle: 'Create an appeal',
        bloodType: 'Blood type',
        city: 'City',
        hospital: 'Hospital',
        chooseHospital: 'Choose a hospital...',
        otherHospital: 'Other',
        enterHospitalName: 'Enter hospital name',
        urgency: 'Urgency',
        low: 'Low',
        medium: 'Medium',
        high: 'High',
        deadline: 'Deadline',
        description: 'Description (optional, max 500 characters)',
        contactPhone: 'Contact phone',
        phonePrivacyNote:
            'The phone number is shown only to you, admins, and donors who respond to your appeal.',
        submitForApproval: 'Submit for approval',

        // HomePage
        homeBadge: 'Voluntary Blood Donation Platform',
        homeTitle: 'Every drop counts. Fast, safe blood donation when every minute matters.',
        homeSubtitle:
            'Kap po kap connects urgent blood appeals with eligible voluntary donors across Bosnia and Herzegovina, while enforcing a mandatory 90-day recovery interval and protecting contact privacy.',
        browseAppeals: 'Browse active appeals',
        upcomingDrives: 'Upcoming blood drives',
        registerAsDonor: 'Register as donor',
        viewAppealsForMe: 'View appeals for me',
        howItWorks: 'How Kap po kap works',
        step1Title: '1. Donor Profile & 90-Day Rule',
        step1Desc:
            'Set your blood type, city, and last donation date. The system automatically checks whether the 90-day waiting period has passed.',
        step2Title: '2. Verified Appeals & Drives',
        step2Desc:
            'Urgent appeals are reviewed before going public, while organized blood drives help communities plan group donations.',
        step3Title: '3. Safe & Private Connection',
        step3Desc:
            'Phone numbers stay hidden publicly and are unlocked only for eligible donors who respond to an approved appeal.',
        drivesHighlightTitle: 'Organized Blood Drives',
        drivesHighlightDesc:
            'Not only urgent individual requests — discover or organize scheduled blood donation drives in your city.',
        drivesHighlightCta: 'Explore all blood drives',
        learnMoreAbout: 'Learn more about the platform',

        // AboutPage
        aboutTitle: 'About Kap po kap',
        aboutLead:
            'Kap po kap is a web platform built to make voluntary blood donation faster, safer, and better organized than scattered social media posts.',
        aboutMissionTitle: 'Why this platform exists',
        aboutMissionDesc:
            'In critical moments, families and hospitals need reliable blood donors quickly, while donors need clear information about eligibility, local needs, and upcoming donation drives.',
        aboutPrinciplesTitle: 'Core Principles',
        principle1Title: '90-Day Medical Safety Interval:',
        principle1Desc:
            'Eligibility is calculated from the last donation date so donors are not allowed to respond before the 90-day recovery window is complete.',
        principle2Title: 'Moderation & Quality:',
        principle2Desc:
            'Submitted appeals go through administrative review so listings stay accurate, active, and trustworthy.',
        principle3Title: 'Privacy by Design:',
        principle3Desc:
            'Contact phone numbers are not exposed publicly; they are shared only with eligible donors who commit to responding.',
        principle4Title: 'Individual Appeals & Community Drives:',
        principle4Desc:
            'The platform supports both urgent patient-specific appeals and broader scheduled blood drives.',
        aboutCta: 'Browse active appeals',
    },
    bs: {
        brand: 'Kap po kap',
        home: 'Početna',
        appeals: 'Apeli',
        drives: 'Akcije',
        about: 'O projektu',
        createAppeal: 'Novi apel',
        myAppeals: 'Moji apeli',
        donorProfile: 'Profil darivaoca',
        appealsForMe: 'Apeli za mene',
        admin: 'Admin',
        login: 'Prijava',
        register: 'Registracija',
        logout: 'Odjava',
        createAppealTitle: 'Kreiraj apel za krv',
        bloodType: 'Krvna grupa',
        city: 'Grad',
        hospital: 'Bolnica',
        chooseHospital: 'Odaberi bolnicu...',
        otherHospital: 'Drugo',
        enterHospitalName: 'Unesi naziv bolnice',
        urgency: 'Hitnost',
        low: 'Niska',
        medium: 'Srednja',
        high: 'Visoka',
        deadline: 'Rok',
        description: 'Opis (opcionalno, najviše 500 znakova)',
        contactPhone: 'Kontakt telefon',
        phonePrivacyNote:
            'Broj telefona vide samo vi, administratori i darivaoci koji odgovore na vaš apel.',
        submitForApproval: 'Pošalji na odobrenje',

        // HomePage
        homeBadge: 'Platforma za dobrovoljno darivanje krvi',
        homeTitle: 'Svaka kap je važna. Brzo i sigurno povezivanje darivaoca kada je najpotrebnije.',
        homeSubtitle:
            'Kap po kap povezuje hitne apele za krv sa podobnim dobrovoljnim darivaocima širom Bosne i Hercegovine, uz poštovanje sigurnosnog razmaka od 90 dana i zaštitu privatnosti.',
        browseAppeals: 'Pregled aktivnih apela',
        upcomingDrives: 'Nadolazeće akcije',
        registerAsDonor: 'Registruj se kao darivalac',
        viewAppealsForMe: 'Apeli za mene',
        howItWorks: 'Kako Kap po kap funkcioniše',
        step1Title: '1. Profil darivaoca i pravilo 90 dana',
        step1Desc:
            'Unesite krvnu grupu, grad i datum zadnjeg darivanja. Sistem automatski provjerava da li je prošao period oporavka od 90 dana.',
        step2Title: '2. Provjereni apeli i akcije',
        step2Desc:
            'Hitni apeli prolaze provjeru prije objave, dok organizovane akcije darivanja krvi pomažu zajednici da se lakše uključi.',
        step3Title: '3. Siguran i privatan kontakt',
        step3Desc:
            'Brojevi telefona nisu javno izloženi i postaju dostupni samo podobnim darivaocima koji odgovore na odobreni apel.',
        drivesHighlightTitle: 'Organizovane akcije darivanja krvi',
        drivesHighlightDesc:
            'Pored hitnih pojedinačnih zahtjeva, pronađite ili najavite zakazane akcije darivanja krvi u svom gradu.',
        drivesHighlightCta: 'Pogledaj sve akcije',
        learnMoreAbout: 'Saznaj više o projektu',

        // AboutPage
        aboutTitle: 'O platformi Kap po kap',
        aboutLead:
            'Kap po kap je web platforma napravljena da dobrovoljno darivanje krvi i hitne apele učini bržim, sigurnijim i preglednijim od rasutih objava po društvenim mrežama.',
        aboutMissionTitle: 'Zašto postoji ova platforma',
        aboutMissionDesc:
            'U hitnim situacijama porodicama i bolnicama su brzo potrebni pouzdani darivaoci, dok darivaoci trebaju jasne informacije o svojoj podobnosti, lokalnim potrebama i zakazanim akcijama.',
        aboutPrinciplesTitle: 'Ključni principi',
        principle1Title: 'Medicinski sigurnosni razmak od 90 dana:',
        principle1Desc:
            'Podobnost se računa na osnovu datuma zadnjeg darivanja kako darivaoci ne bi odgovarali prije isteka perioda oporavka od 90 dana.',
        principle2Title: 'Moderacija i pouzdanost:',
        principle2Desc:
            'Poslani apeli prolaze administrativnu provjeru kako bi objave bile tačne, aktivne i kredibilne.',
        principle3Title: 'Privatnost po dizajnu:',
        principle3Desc:
            'Kontakt telefoni nisu javno vidljivi i prikazuju se samo podobnim darivaocima koji potvrde odziv na apel.',
        principle4Title: 'Pojedinačni apeli i zajedničke akcije:',
        principle4Desc:
            'Sistem podržava i hitne zahtjeve za pacijente i šire organizovane akcije darivanja krvi.',
        aboutCta: 'Pregled aktivnih apela',
    },
} as const

export type TranslationKey = keyof typeof translations.en

type LanguageContextType = {
    lang: Lang
    setLang: (lang: Lang) => void
    t: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextType | null>(null)

const STORAGE_KEY = 'kap_po_kap_lang'

function getInitialLang(): Lang {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'bs' || saved === 'en' ? saved : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLangState] = useState<Lang>(getInitialLang)

    function setLang(nextLang: Lang) {
        setLangState(nextLang)
        localStorage.setItem(STORAGE_KEY, nextLang)
    }

    function t(key: TranslationKey): string {
        return translations[lang][key]
    }

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const ctx = useContext(LanguageContext)
    if (!ctx) {
        throw new Error('useLanguage must be used inside LanguageProvider')
    }
    return ctx
}