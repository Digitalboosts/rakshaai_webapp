import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'My Payments',
    description: 'View your private RakshaAI verification payment history.',
    robots: {
        index: false,
        follow: false,
        nocache: true,
    },
}

export default function PaymentsLayout({ children }: { children: React.ReactNode }) {
    return children
}
