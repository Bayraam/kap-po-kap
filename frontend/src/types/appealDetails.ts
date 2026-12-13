export type AppealDetails = {
    id: number
    user_id: number
    blood_type: string
    city: string
    hospital: string
    urgency: 'low' | 'medium' | 'high'
    deadline: string
    description: string | null
    status: 'pending' | 'approved' | 'rejected' | 'closed'
    created_at: string
    phone?: string
    hasResponded: boolean
    isOwner: boolean
}