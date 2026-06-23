'use client';

import { useState, useEffect } from 'react';
import { Category, ApiResponse } from '@/types/product';
import { useAuth } from '@/context/auth';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function AdminCategories() {
  const { token } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ nombre: '', descripcion: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/categories`);
      const data: ApiResponse<Category[]> = await res.json();
      if (data.success) setCategories(data.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const showFeedback = (type: 'success' | 'error', message: string) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);

    const url = editingId
      ? `${API_URL}/categories/${editingId}`
      : `${API_URL}/categories`;
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          descripcion: formData.descripcion || undefined,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setFormData({ nombre: '', descripcion: '' });
        setEditingId(null);
        fetchCategories();
        showFeedback('success', editingId ? 'Categoría actualizada correctamente.' : 'Categoría creada correctamente.');
      } else {
        showFeedback('error', data.message || 'Error al guardar la categoría.');
      }
    } catch (error) {
      console.error('Error:', error);
      showFeedback('error', 'No se pudo conectar con el servidor.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEdit = (category: Category) => {
    setFormData({
      nombre: category.nombre,
      descripcion: category.descripcion || '',
    });
    setEditingId(category.id);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta categoría?')) return;

    try {
      const res = await fetch(`${API_URL}/categories/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        fetchCategories();
        showFeedback('success', 'Categoría eliminada correctamente.');
      } else {
        showFeedback('error', data.message || 'Error al eliminar la categoría.');
      }
    } catch (error) {
      console.error('Error:', error);
      showFeedback('error', 'No se pudo conectar con el servidor.');
    }
  };

  const handleCancel = () => {
    setFormData({ nombre: '', descripcion: '' });
    setEditingId(null);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Gestionar Categorías</h2>

      {feedback && (
        <div className={`mb-4 flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium border ${
          feedback.type === 'success'
            ? 'bg-green-50 border-green-200 text-green-700'
            : 'bg-red-50 border-red-200 text-red-700'
        }`}>
          {feedback.type === 'success' ? '✓' : '✕'} {feedback.message}
        </div>
      )}

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="space-y-4 mb-6 pb-6 border-b border-gray-200">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            placeholder="Ej: Electrónica"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
          <textarea
            rows={2}
            value={formData.descripcion}
            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
            placeholder="Descripción opcional..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={submitLoading}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg text-sm transition-colors disabled:opacity-60"
          >
            {submitLoading ? 'Guardando...' : editingId ? 'Actualizar' : 'Crear Categoría'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-600 font-medium rounded-lg text-sm"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {/* Lista */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Categorías ({categories.length})</h3>
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-gray-100 rounded-lg animate-pulse"></div>
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No hay categorías. ¡Crea la primera!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{category.nombre}</p>
                  {category.descripcion && (
                    <p className="text-sm text-gray-500 line-clamp-1">{category.descripcion}</p>
                  )}
                </div>
                <div className="flex gap-2 ml-3">
                  <button
                    onClick={() => handleEdit(category)}
                    className="px-3 py-1.5 text-xs font-medium text-blue-600 hover:text-blue-800 border border-blue-200 rounded hover:bg-blue-50"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="px-3 py-1.5 text-xs font-medium text-red-600 hover:text-red-800 border border-red-200 rounded hover:bg-red-50"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
