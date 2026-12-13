export type PublicAppeal = {
    id: number
    blood_type: string
    city: string
    hospital: string
    urgency: 'low' | 'medium' | 'high'
    deadline: string
    description: string | null
    created_at: string
}