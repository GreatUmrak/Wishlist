import Link from 'next/link';

export default function Home() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">
                    Welcome to Wishlist
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                    Manage your gift wishes and purchases
                </p>
                <div className="space-x-4">
                    <Link
                        href="/login"
                        className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
                    >
                        Sign In
                    </Link>
                    <Link
                        href="/register"
                        className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600"
                    >
                        Sign Up
                    </Link>
                </div>
            </div>
        </div>
    );
}