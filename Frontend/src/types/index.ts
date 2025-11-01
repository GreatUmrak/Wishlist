export interface User {
    id: number;
    name: string;
    email: string;
    username?: string;
    role: string;
}

export interface Wish {
    id: number;
    title: string;
    description?: string;
    link?: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    isCompleted: boolean;
    userId: number;
    createdAt: string;
    updatedAt: string;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    username?: string;
}