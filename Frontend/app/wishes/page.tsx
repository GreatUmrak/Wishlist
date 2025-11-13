'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { Wish } from '@/types';
import WishCard from '@/components/wishes/WishCard';
import AddWishForm from '@/components/wishes/AddWishForm';
import Header from '@/components/ui/Header';
import { useAuth } from '@/hooks/useAuth';

export default function WishesPage() {
    const [wishes, setWishes] = useState<Wish[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);
    const router = useRouter();
    const { user, logout } = useAuth();

    useEffect(() => {
        fetchWishes();
    }, []);

    const fetchWishes = async () => {
        try {
            console.log('📦 Fetching wishes...');
            const response = await api.get('/wishes');
            console.log('✅ Wishes fetched:', response.data);
            setWishes(response.data || []);
        } catch (err: any) {
            console.error('💥 Fetch wishes error:', err);

            if (err.response?.status === 401) {
                console.log('🔐 Unauthorized, redirecting to login');
                router.push('/login');
            } else {
                setError('Failed to fetch wishes');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (err) {
            console.error('Logout API call failed');
        } finally {
            logout();
            router.push('/');
        }
    };

    const toggleComplete = async (id: number) => {
        try {
            await api.patch(`/wishes/${id}/toggle`);
            fetchWishes();
        } catch (err) {
            setError('Failed to update wish');
        }
    };

    const deleteWish = async (id: number) => {
        if (!confirm('Are you sure you want to delete this wish?')) return;

        try {
            await api.delete(`/wishes/${id}`);
            fetchWishes();
        } catch (err) {
            setError('Failed to delete wish');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Loading your wishes...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Header
                onAddWish={() => setShowAddForm(true)}
                onLogout={handleLogout}
            />

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                {user && (
                    <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                        <h2 className="text-lg font-semibold text-blue-900">
                            Добро пожаловать, {user.name}!
                        </h2>
                        <p className="text-blue-700">
                            {user.username ? `@${user.username} • ` : ''}{user.email}
                        </p>
                        <p className="text-sm text-blue-600 mt-1">
                            Ты имеешь {wishes.length} желаемое{wishes.length !== 1 ? 'es' : ''} в своем списке желаемых товаров
                        </p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}

                {showAddForm && (
                    <AddWishForm
                        onClose={() => setShowAddForm(false)}
                        onWishAdded={fetchWishes}
                    />
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishes.map((wish) => (
                        <WishCard
                            key={wish.id}
                            wish={wish}
                            onToggleComplete={toggleComplete}
                            onDelete={deleteWish}
                        />
                    ))}
                </div>

                {wishes.length === 0 && !loading && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">Нету желаемых товаров. Добавьте свой первый желаемый товар!</p>
                        <button
                            onClick={() => setShowAddForm(true)}
                            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            Добавьте свой первый желаемый товар
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}