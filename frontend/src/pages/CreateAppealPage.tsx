import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

function CreateAppealPage() {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        blood_type: '',
        city: '',
        hospital: '',
        urgency: 'medium',
        deadline: '',
        description: '',
        phone: '',
    })
    const [errors, setErrors] = useState<string[]>([])

    function handleChange(
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) {
        setForm({ ...form, [event.target.name]: event.target.value })
    }

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault()
        setErrors([])
        try {
            const response = await fetch('http://localhost:3000/api/appeals', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(form),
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
            <h1 className="text-3xl font-bold">Create an appeal</h1>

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
                        Blood type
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
                        City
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
                        Hospital
                    </label>
                    <input
                        id="hospital"
                        name="hospital"
                        type="text"
                        maxLength={150}
                        value={form.hospital}
                        onChange={handleChange}
                        className="mt-1 w-full rounded border border-gray-300 p-2"
                    />
                </div>

                <div>
                    <label htmlFor="urgency" className="block font-semibold">
                        Urgency
                    </label>
                    <select
                        id="urgency"
                        name="urgency"
                        value={form.urgency}
                        onChange={handleChange}
                        className="mt-1 w-full rounded border border-gray-300 p-2"
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="deadline" className="block font-semibold">
                        Deadline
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
                        Description (optional, max 500 characters)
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
                        Contact phone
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
                        The phone number is shown only to you, admins, and donors who respond to your appeal.
                    </p>
                </div>

                <button
                    type="submit"
                    className="rounded bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800"
                >
                    Submit for approval
                </button>
            </form>
        </div>
    )
}

export default CreateAppealPage