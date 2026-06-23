'use client';

import Link from 'next/link';
import { useAuth } from '@/context/auth';

export default function Navbar() {
  const { user, logout, loading } = useAuth();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-gray-900 tracking-tight hover:opacity-75 transition-opacity">
            ProductStore
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-medium">
              Productos
            </Link>

            {/* Solo mostrar Admin si el rol es ADMIN */}
            {user?.role === 'ADMIN' && (
              <Link href="/admin" className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-medium">
                Admin
              </Link>
            )}
          </div>

          {/* Auth area */}
          <div className="flex items-center gap-3">
            {loading ? (
              <div className="w-24 h-8 bg-gray-100 rounded-lg animate-pulse"></div>
            ) : user ? (
              <>
                {/* User info badge */}
                <div className="hidden sm:flex items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-gray-100 rounded-lg px-3 py-1.5">
                    <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {user.email[0].toUpperCase()}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-gray-700 max-w-[140px] truncate">
                      {user.email}
                    </span>
                    <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-md ${
                      user.role === 'ADMIN'
                        ? 'bg-gray-900 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {user.role}
                    </span>
                  </div>
                </div>

                {/* Logout */}
                <button
                  id="navbar-logout"
                  onClick={logout}
                  className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors font-medium border border-gray-200 hover:border-gray-400 px-3 py-1.5 rounded-lg"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link
                  id="navbar-login"
                  href="/login"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-medium"
                >
                  Iniciar sesión
                </Link>
                <Link
                  id="navbar-register"
                  href="/register"
                  className="text-sm bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium px-4 py-2 rounded-lg"
                >
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
