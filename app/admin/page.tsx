'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth';
import AdminCategories from '@/components/AdminCategories';
import AdminProducts from '@/components/AdminProducts';
import AdminUsers from '@/components/AdminUsers';

export default function AdminPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'ADMIN')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-gray-500">Cargando...</p>
      </div>
    );
  }

  if (!user || user.role !== 'ADMIN') {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-12">Panel de Administración</h1>
      
      <div className="space-y-12">
        {/* Primera fila: Categorías y Productos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Sección Categorías */}
          <AdminCategories />
          
          {/* Sección Productos */}
          <AdminProducts />
        </div>

        {/* Segunda fila: Usuarios (ancho completo) */}
        <div>
          <AdminUsers />
        </div>
      </div>
    </div>
  );
}
