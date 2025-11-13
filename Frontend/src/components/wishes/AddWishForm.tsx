'use client';

import { useState } from 'react';
import { api } from '@/lib/api';

interface AddWishFormProps {
    onClose: () => void;
    onWishAdded: () => void;
}

export default function AddWishForm({ onClose, onWishAdded }: AddWishFormProps) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        link: '',
        priority: 'MEDIUM' as 'LOW' | 'MEDIUM' | 'HIGH',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            console.log('📝 Sending wish data:', formData);

            const response = await api.post('/wishes', formData);
            console.log('🎉 Wish created successfully:', response.data);

            onWishAdded();
            onClose();
        } catch (err: any) {
            console.error('💥 Error creating wish:', err);

            // Детальная обработка ошибок
            if (err.response?.status === 401) {
                setError('You are not authorized. Please log in again.');
            } else if (err.response?.status === 400) {
                setError('Invalid data: ' + (err.response.data?.message || 'Please check your input'));
            } else if (err.response?.status === 500) {
                setError('Server error. Please try again later.');
            } else if (err.code === 'ECONNREFUSED') {
                setError('Cannot connect to server. Make sure backend is running on port 3001.');
            } else if (err.message) {
                setError(err.message);
            } else {
                setError('Failed to create wish. Please check console for details.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4">Добавить новый желаемый товар</h2>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        <strong>Error:</strong> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Название *</label>
                        <input
                            type="text"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                            placeholder="Введите название"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Описание</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                            placeholder="Введите описание (необизательно)"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Ссылка</label>
                        <input
                            type="url"
                            name="link"
                            value={formData.link}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                            placeholder="https://example.com (необизательно)"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Приоритет</label>
                        <select
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                        >
                            <option value="LOW">Низкий</option>
                            <option value="MEDIUM">Средний</option>
                            <option value="HIGH">Высокий</option>
                        </select>
                    </div>

                    <div className="flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-600 hover:text-gray-800"
                            disabled={loading}
                        >
                            Отменить
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                        >
                            {loading ? 'Создается...' : 'Создать'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}