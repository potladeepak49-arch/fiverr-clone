"use client"
import { redirect } from 'next/navigation';
import { users } from '@/lib/data';
import { useEffect, useState } from 'react';

export default function MyProfilePage() {
    const [userId, setUserId] = useState<string|null>(null);

    useEffect(() => {
        // In a real app, you'd get the current user's ID from auth.
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const user = JSON.parse(storedUser);
            setUserId(user.id);
        } else {
            // If no user, maybe redirect to login or show a message
            // For now, we fall back to a mock user for demo purposes if not logged in.
            setUserId(users[0].id)
        }
    }, [])

    if (userId) {
        redirect(`/profile/${userId}`);
    }

    // You can return a loading state here
    return <div>Loading profile...</div>;
}
