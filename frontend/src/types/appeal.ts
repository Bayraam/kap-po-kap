export type Appeal = {
    id: number
    blood_type: string
    city: string
    hospital: string
    urgency: 'low' | 'medium' | 'high'
    deadline: string
    status: 'pending' | 'approved' | 'rejected' | 'closed'
    created_at: string
    response_count: number
}