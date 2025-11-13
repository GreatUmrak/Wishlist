'use client';

import { useAuth } from '@/hooks/useAuth';

interface HeaderProps {
    onAddWish: () => void;
    onLogout: () => void;
}

export default function Header({ onAddWish, onLogout }: HeaderProps) {
    const { user } = useAuth();

    return (
        <header className="bg-white shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Мой список желаемого</h1>
                        {user && (
                            <div className="mt-2 text-sm text-gray-600">
                                <p className="flex items-center">
                  <span className="font-medium">
                    👋 Добро пожаловать, {user.name}
                      {user.username && ` (@${user.username})`}
                  </span>
                                </p>
                                <p className="text-xs text-gray-500 mt-1">{user.email}</p>
                                {user.role === 'ADMIN' && (
                                    <span className="inline-block bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full mt-1">
                    ADMIN
                  </span>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center space-x-4">
                        {user && (
                            <div className="text-right mr-4 hidden sm:block">
                                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                <p className="text-xs text-gray-500">{user.email}</p>
                            </div>
                        )}

                        <button
                            onClick={onAddWish}
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            Добавить желаемое
                        </button>
                        <button
                            onClick={onLogout}
                            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                        >
                            Разлогиниться
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}