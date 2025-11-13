'use client';

import { Wish } from '@/types';

interface WishCardProps {
    wish: Wish;
    onToggleComplete: (id: number) => void;
    onDelete: (id: number) => void;
}

export default function WishCard({ wish, onToggleComplete, onDelete }: WishCardProps) {
    const priorityColors = {
        LOW: 'bg-green-100 text-green-800',
        MEDIUM: 'bg-yellow-100 text-yellow-800',
        HIGH: 'bg-red-100 text-red-800',
    };

    return (
        <div className={`bg-white rounded-lg shadow-md p-6 ${
            wish.isCompleted ? 'opacity-75' : ''
        }`}>
            <div className="flex justify-between items-start mb-4">
                <h3 className={`text-xl font-semibold ${
                    wish.isCompleted ? 'line-through text-gray-500' : 'text-gray-900'
                }`}>
                    {wish.title}
                </h3>
                <div className="flex space-x-2">
                    <button
                        onClick={() => onToggleComplete(wish.id)}
                        className={`px-3 py-1 text-sm rounded ${
                            wish.isCompleted
                                ? 'bg-gray-200 text-gray-700'
                                : 'bg-green-500 text-white'
                        }`}
                    >
                        {wish.isCompleted ? 'отменен' : 'Выполнен'}
                    </button>
                    <button
                        onClick={() => onDelete(wish.id)}
                        className="px-3 py-1 text-sm bg-red-500 text-white rounded"
                    >
                        Удалить
                    </button>
                </div>
            </div>

            {wish.description && (
                <p className="text-gray-600 mb-4">{wish.description}</p>
            )}

            <div className="flex justify-between items-center">
        <span className={`px-2 py-1 text-xs rounded ${priorityColors[wish.priority]}`}>
          {wish.priority.toLowerCase()}
        </span>

                {wish.link && (
                    <a
                        href={wish.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:text-blue-700 text-sm"
                    >
                        Перейти по ссылке
                    </a>
                )}
            </div>
        </div>
    );
}