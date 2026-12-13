export type AdminAppeal = {
    id: number
    user_id: number
    blood_type: string
    city: string
    hospital: string
    urgency: 'low' | 'medium' | 'high'
    deadline: string
    description: string | null
    phone: string
    status: 'pending'
    created_at: string
}