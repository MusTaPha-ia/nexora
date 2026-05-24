import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // In a real app, you would verify the token and fetch user data
      // For now, we'll just set a dummy user
      setUser({ name: 'User' });
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    router.push('/');
  };

  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-xl font-semibold text-indigo-600">NEXORA</span>
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:space-x-4">
            <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Home</Link>
            <Link href="/marketplace" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Marketplace</Link>
            <Link href="/blog" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Blog</Link>
            {!user ? (
              <>
                <Link href="/login" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Login</Link>
                <Link href="/register" className="px-3 py-2 rounded-md text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100">Sign Up</Link>
              </>
            ) : (
              <>
                <Link href="/dashboard" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Dashboard</Link>
                <button onClick={handleLogout} className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                  Logout
                </button>
              </>
            )}
          </div>
          <div className="md:hidden">
            {/* Mobile menu button (to be implemented) */}
            <button className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-50" aria-label="Open menu">
              {/* Menu icon */}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}