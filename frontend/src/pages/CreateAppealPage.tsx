import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const HOSPITALS = [
    // Sarajevo
    'Sarajevo — KCUS (Klinički centar Univerziteta u Sarajevu)',
    'Sarajevo — Opća bolnica "Prim. dr. Abdulah Nakaš"',

    // Tuzla
    'Tuzla — UKC Tuzla (Univerzitetski klinički centar Tuzla)',

    // Mostar
    'Mostar — SKB Mostar (Sveučilišna klinička bolnica Mostar)',
    'Mostar — Kantonalna bolnica "Dr. Safet Mujić"',

    // Banja Luka
    'Banja Luka — UKC RS (Univerzitetski klinički centar Republike Srpske)',

    // Zenica & Srednjobosanski kanton (SBK)
    'Zenica — Kantonalna bolnica Zenica',
    'Travnik — JU Bolnica Travnik',
    'Nova Bila — JU Bolnica za plućne bolesti i tuberkulozu Travnik',
    'Jajce — Opća bolnica Jajce',
    'Bugojno — Opća bolnica Bugojno',

    // Unsko-sanski kanton (USK)
    'Bihać — JU Kantonalna bolnica "Dr. Irfan Ljubijankić"',
    'Sanski Most — Opća bolnica Sanski Most',

    // Zeničko-dobojski / Posavski / Bosansko-podrinjski kanton
    'Tešanj — Opća bolnica Tešanj',
    'Orašje — Županijska bolnica Orašje',
    'Goražde — Kantonalna bolnica Goražde',

    // Hercegovačko-neretvanski / Zapadnohercegovački / Kanton 10
    'Konjic — Opća bolnica Konjic',
    'Livno — Županijska bolnica Livno',

    // Republika Srpska (ostali veći centri) & Brčko
    'Bijeljina — JZU Bolnica "Sveti vračevi"',
    'Doboj — JZU Bolnica "Sveti apostol Luka"',
    'Trebinje — JZU Bolnica Trebinje',
    'Zvornik — JZU Bolnica Zvornik',
    'Foča — Univerzitetska bolnica Foča',
    'Gradiška — JZU Bolnica Gradiška',
    'Prijedor — JZU Bolnica "Dr. Mladen Stojanović"',
    'Brčko — JZU Bolnica Brčko',

    // Fallback opcija ako bolnice nema na spisku
    'Other',
]

function CreateAppealPage() {
    const navigate = useNavigate()
    const { t } = useLanguage()

    const [form, setForm] = useState({
        blood_type: '',
        city: '',
        urgency: 'medium',
        deadline: '',
        description: '',
        phone: '',
    })
    const [selectedHospital, setSelectedHospital] = useState('')
    const [customHospital, setCustomHospital] = useState('')
    const [errors, setErrors] = useState<string[]>([])

    function handleChange(
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) {
        setForm({ ...form, [event.target.name]: event.target.value })
    }

    function handleHospitalSelect(event: React.ChangeEvent<HTMLSelectElement>) {
        const value = event.target.value
        setSelectedHospital(value)
        if (value !== 'Other') {
            setCustomHospital('')
        }
    }

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault()
        setErrors([])

        const resolvedHospital =
            selectedHospital === 'Other' ? customHospital.trim() : selectedHospital.trim()

        try {
            const response = await fetch('http://localhost:3000/api/appeals', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    ...form,
                    hospital: resolvedHospital,
                }),
            })
            const data = await response.json()
            if (!response.ok) {
                setErrors(data.errors || [data.error || 'Something went wrong.'])
                return
            }
            navigate('/my-appeals')
        } catch {
            setErrors(['Could not reach the server.'])
        }
    }

    return (
        <div>
            <h1 className="text-3xl font-bold">{t('createAppealTitle')}</h1>

            {errors.length > 0 && (
                <ul className="mt-4 list-disc rounded bg-red-100 p-4 pl-8 text-red-800">
                    {errors.map((message) => (
                        <li key={message}>{message}</li>
                    ))}
                </ul>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 rounded-lg bg-white p-6 shadow">
                <div>
                    <label htmlFor="blood_type" className="block font-semibold">
                        {t('bloodType')}
                    </label>
                    <select
                        id="blood_type"
                        name="blood_type"
                        value={form.blood_type}
                        onChange={handleChange}
                        className="mt-1 w-full rounded border border-gray-300 p-2"
                    >
                        <option value="">Choose...</option>
                        {BLOOD_TYPES.map((type) => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="city" className="block font-semibold">
                        {t('city')}
                    </label>
                    <input
                        id="city"
                        name="city"
                        type="text"
                        maxLength={100}
                        value={form.city}
                        onChange={handleChange}
                        className="mt-1 w-full rounded border border-gray-300 p-2"
                    />
                </div>

                <div>
                    <label htmlFor="hospital" className="block font-semibold">
                        {t('hospital')}
                    </label>
                    <select
                        id="hospital"
                        name="hospital"
                        value={selectedHospital}
                        onChange={handleHospitalSelect}
                        className="mt-1 w-full rounded border border-gray-300 p-2"
                    >
                        <option value="">{t('chooseHospital')}</option>
                        {HOSPITALS.map((hospital) => (
                            <option key={hospital} value={hospital}>
                                {hospital === 'Other' ? t('otherHospital') : hospital}
                            </option>
                        ))}
                    </select>

                    {selectedHospital === 'Other' && (
                        <div className="mt-2">
                            <label htmlFor="custom_hospital" className="block text-sm font-medium text-gray-700">
                                {t('enterHospitalName')}
                            </label>
                            <input
                                id="custom_hospital"
                                name="custom_hospital"
                                type="text"
                                maxLength={150}
                                value={customHospital}
                                onChange={(e) => setCustomHospital(e.target.value)}
                                placeholder={t('enterHospitalName')}
                                className="mt-1 w-full rounded border border-gray-300 p-2"
                            />
                        </div>
                    )}
                </div>

                <div>
                    <label htmlFor="urgency" className="block font-semibold">
                        {t('urgency')}
                    </label>
                    <select
                        id="urgency"
                        name="urgency"
                        value={form.urgency}
                        onChange={handleChange}
                        className="mt-1 w-full rounded border border-gray-300 p-2"
                    >
                        <option value="low">{t('low')}</option>
                        <option value="medium">{t('medium')}</option>
                        <option value="high">{t('high')}</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="deadline" className="block font-semibold">
                        {t('deadline')}
                    </label>
                    <input
                        id="deadline"
                        name="deadline"
                        type="date"
                        value={form.deadline}
                        onChange={handleChange}
                        className="mt-1 w-full rounded border border-gray-300 p-2"
                    />
                </div>

                <div>
                    <label htmlFor="description" className="block font-semibold">
                        {t('description')}
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        rows={4}
                        maxLength={500}
                        value={form.description}
                        onChange={handleChange}
                        className="mt-1 w-full rounded border border-gray-300 p-2"
                    />
                </div>

                <div>
                    <label htmlFor="phone" className="block font-semibold">
                        {t('contactPhone')}
                    </label>
                    <input
                        id="phone"
                        name="phone"
                        type="text"
                        maxLength={20}
                        value={form.phone}
                        onChange={handleChange}
                        className="mt-1 w-full rounded border border-gray-300 p-2"
                    />
                    <p className="mt-1 text-sm text-gray-600">
                        {t('phonePrivacyNote')}
                    </p>
                </div>

                <button
                    type="submit"
                    className="rounded bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800"
                >
                    {t('submitForApproval')}
                </button>
            </form>
        </div>
    )
}

export default CreateAppealPage