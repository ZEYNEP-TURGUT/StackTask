import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ArrowLeft, BarChart3, PieChart, Loader2, AlertCircle } from 'lucide-react';
import {
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { taskService } from '../services/api';
import { authStorage } from '../services/authService';

interface TaskStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  inProgressTasks: number;
  cancelledTasks: number;
  tasksByCategory: Record<string, number>;
  tasksByStatus: Record<string, number>;
}

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#6b7280'];

const categoryLabels: Record<string, string> = {
  WORK: 'İş',
  PERSONAL: 'Kişisel',
  SHOPPING: 'Alışveriş',
  HEALTH: 'Sağlık',
  EDUCATION: 'Eğitim',
  OTHER: 'Diğer',
};

const statusLabels: Record<string, string> = {
  PENDING: 'Beklemede',
  IN_PROGRESS: 'Devam Ediyor',
  COMPLETED: 'Tamamlandı',
  CANCELLED: 'İptal Edildi',
};

export const StatisticsPage: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const currentUser = authStorage.getCurrentUser();
      const userId = currentUser?.userId || null;
      
      const response = await fetch(`/api/tasks/stats${userId ? `?userId=${userId}` : ''}`);
      const data = await response.json();
      setStats(data);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
        'İstatistikler yüklenirken bir hata oluştu.'
      );
    } finally {
      setLoading(false);
    }
  };

  const categoryData = stats
    ? Object.entries(stats.tasksByCategory || {}).map(([key, value]) => ({
        name: categoryLabels[key] || key,
        value,
      }))
    : [];

  const statusData = stats
    ? Object.entries(stats.tasksByStatus || {}).map(([key, value]) => ({
        name: statusLabels[key] || key,
        value,
      }))
    : [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-primary-500" size={48} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="mx-auto text-red-500 mb-4" size={48} />
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={loadStatistics}>Tekrar Dene</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Button
            variant="ghost"
            icon={ArrowLeft}
            onClick={() => navigate('/')}
          >
            Geri Dön
          </Button>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">İstatistikler</h1>

        {stats && (
          <>
            {/* Özet Kartları */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Toplam Görev</div>
                <div className="text-3xl font-bold text-gray-900">{stats.totalTasks}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Tamamlanan</div>
                <div className="text-3xl font-bold text-green-600">{stats.completedTasks}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Bekleyen</div>
                <div className="text-3xl font-bold text-yellow-600">{stats.pendingTasks}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Devam Eden</div>
                <div className="text-3xl font-bold text-blue-600">{stats.inProgressTasks}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">İptal Edilen</div>
                <div className="text-3xl font-bold text-gray-600">{stats.cancelledTasks}</div>
              </div>
            </div>

            {/* Grafikler */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Kategori Dağılımı - Pie Chart */}
              <div className="card">
                <div className="flex items-center gap-2 mb-6">
                  <PieChart className="text-primary-500" size={24} />
                  <h2 className="text-xl font-semibold text-gray-900">Kategori Dağılımı</h2>
                </div>
                {categoryData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsPieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-center text-gray-500 py-12">
                    Kategori verisi bulunamadı
                  </div>
                )}
              </div>

              {/* Durum Dağılımı - Pie Chart */}
              <div className="card">
                <div className="flex items-center gap-2 mb-6">
                  <PieChart className="text-primary-500" size={24} />
                  <h2 className="text-xl font-semibold text-gray-900">Durum Dağılımı</h2>
                </div>
                {statusData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <RechartsPieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {statusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-center text-gray-500 py-12">
                    Durum verisi bulunamadı
                  </div>
                )}
              </div>
            </div>

            {/* Kategori Dağılımı - Bar Chart */}
            <div className="card mb-8">
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="text-primary-500" size={24} />
                <h2 className="text-xl font-semibold text-gray-900">Kategori Bazında Görev Sayıları</h2>
              </div>
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center text-gray-500 py-12">
                  Kategori verisi bulunamadı
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

