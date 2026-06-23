'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [id, setId] = useState<string>('');

  useEffect(() => {
    const getParams = async () => {
      const resolvedParams = await params;
      setId(resolvedParams.id);
    };
    getParams();
  }, [params]);

  useEffect(() => {
    if (!id) return;

    const getProduct = async () => {
      try {
        const res = await fetch(`${API_URL}/products/${id}`, {
          cache: 'no-store',
        });
        
        if (!res.ok) {
          setProduct(null);
          return;
        }
        
        const data: ApiResponse<Product> = await res.json();
        setProduct(data.success ? data.data : null);
      } catch (error) {
        console.error('Error fetching product:', error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-gray-500">Cargando...</p>
      </div>
    );
  }
  
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/" className="text-blue-600 hover:text-blue-800">
          ← Volver a productos
        </Link>
        <div className="mt-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Producto no encontrado</h1>
        </div>
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1 mb-8 text-blue-600 hover:text-blue-800 transition-colors font-medium"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Volver a productos
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Imagen */}
        <div className="bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center h-96 lg:h-full lg:min-h-[500px]">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.nombre}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
          ) : null}
          <div className={`flex items-center justify-center text-gray-400 ${product.imageUrl ? 'hidden' : ''}`}>
            <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
        
        {/* Detalles */}
        <div className="flex flex-col justify-between">
          {/* Header */}
          <div>
            {product.Category && (
              <div className="inline-block mb-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {product.Category.nombre}
                </span>
              </div>
            )}
            
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {product.nombre}
            </h1>
            
            <div className="flex items-baseline gap-3 mb-8">
              <div className="text-4xl font-bold text-gray-900">
                S/ {parseFloat(product.precio.toString()).toFixed(2)}
              </div>
            </div>
            
            {product.descripcion && (
              <div className="mb-8 pb-8 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  Descripción
                </h2>
                <p className="text-gray-600 leading-relaxed text-base">
                  {product.descripcion}
                </p>
              </div>
            )}
            
            {/* Información adicional */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">ID del Producto:</span>
                <span className="font-semibold text-gray-900">#{product.id}</span>
              </div>
              
              {product.Category && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Categoría:</span>
                  <span className="font-semibold text-gray-900">{product.Category.nombre}</span>
                </div>
              )}
              
              {product.createdAt && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Disponible desde:</span>
                  <span className="font-semibold text-gray-900">
                    {new Date(product.createdAt).toLocaleDateString('es-ES')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
