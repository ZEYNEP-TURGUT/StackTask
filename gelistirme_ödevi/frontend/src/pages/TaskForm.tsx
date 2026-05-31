import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Task, TaskFormData, TaskStatus, TaskCategory } from '../types/task';
import { taskService } from '../services/api';
import { Button } from '../components/Button';
import { ArrowLeft, Save, Loader2, AlertCircle, ChevronDown, Calendar, Clock } from 'lucide-react';

export const TaskForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditMode = id && id !== 'new';

  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    status: TaskStatus.PENDING,
    category: TaskCategory.OTHER,
    dueDate: '',
    dueTime: '',
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isEditMode) {
      loadTask();
    }
  }, [id]);

  const loadTask = async () => {
    try {
      setLoading(true);
      const task = await taskService.getTaskById(Number(id));
      setFormData({
        title: task.title,
        description: task.description || '',
        status: task.status,
        category: task.category,
        dueDate: task.dueDate ? task.dueDate : '',
        dueTime: task.dueTime || '',
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Görev yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validasyon kontrolleri
    if (!formData.title.trim()) {
      setError('Görev başlığı gereklidir.');
      return;
    }

    if (!formData.description.trim()) {
      setError('Açıklama gereklidir.');
      return;
    }

    if (!formData.status) {
      setError('Durum seçimi gereklidir.');
      return;
    }

    if (!formData.category) {
      setError('Kategori seçimi gereklidir.');
      return;
    }

    if (!formData.dueDate) {
      setError('Bitiş tarihi gereklidir.');
      return;
    }

    if (!formData.dueTime) {
      setError('Bitiş saati gereklidir.');
      return;
    }

    try {
      setSaving(true);
      if (isEditMode) {
        await taskService.updateTask(Number(id), formData);
      } else {
        await taskService.createTask(formData);
      }
      navigate('/');
    } catch (err: any) {
      console.error('Task form error:', err);
      
      // Bağlantı hatası kontrolü
      if (err.code === 'ERR_NETWORK' || err.message?.includes('ERR_CONNECTION_REFUSED') || !err.response) {
        setError('Backend sunucusuna bağlanılamıyor. Lütfen backend sunucusunun çalıştığından emin olun (port 8080).');
      } else {
        setError(
          err.response?.data?.message ||
          err.message ||
          (isEditMode ? 'Görev güncellenirken bir hata oluştu.' : 'Görev oluşturulurken bir hata oluştu.')
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 rounded-full"></div>
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
          </div>
          <p className="text-gray-600 font-medium">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4">
          <Button
            variant="ghost"
            icon={ArrowLeft}
            onClick={() => navigate('/')}
            className="text-gray-700 hover:text-gray-900 hover:bg-white/60"
          >
            Geri Dön
          </Button>
        </div>

        <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header with gradient */}
          <div className="px-5 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            <h1 className="text-xl font-bold text-white">
              {isEditMode ? 'Görevi Düzenle' : 'Yeni Görev Oluştur'}
            </h1>
            <p className="text-sm text-white/90 mt-1">
              {isEditMode ? 'Görev bilgilerini güncelleyin' : 'Yeni bir görev oluşturmak için formu doldurun'}
            </p>
          </div>

          <div className="p-5">
            {error && (
              <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 rounded-lg flex items-center gap-2 text-red-800">
                <AlertCircle size={18} className="flex-shrink-0" />
                <p className="flex-1 text-sm">{error}</p>
                <button
                  onClick={() => setError(null)}
                  className="ml-auto text-red-600 hover:text-red-800 font-bold text-lg leading-none p-1 hover:bg-red-100 rounded transition-colors"
                >
                  ×
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div className="space-y-1.5">
                <label htmlFor="title" className="block text-xs font-semibold text-gray-700">
                  Görev Başlığı <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Örn: Proje toplantısına hazırlan"
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm text-gray-900 placeholder:text-gray-400"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label htmlFor="description" className="block text-xs font-semibold text-gray-700">
                  Açıklama <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Görev hakkında detaylı bilgi..."
                  rows={4}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm text-gray-900 placeholder:text-gray-400 resize-none"
                  required
                />
              </div>

              {/* Status and Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="status" className="block text-xs font-semibold text-gray-700">
                    Durum <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="status"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full pl-3 pr-9 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm text-gray-900 font-medium appearance-none cursor-pointer hover:border-gray-400"
                      required
                    >
                      <option value={TaskStatus.PENDING}>Beklemede</option>
                      <option value={TaskStatus.IN_PROGRESS}>Devam Ediyor</option>
                      <option value={TaskStatus.COMPLETED}>Tamamlandı</option>
                      <option value={TaskStatus.CANCELLED}>İptal Edildi</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none">
                      <ChevronDown size={14} className="text-gray-400" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="category" className="block text-xs font-semibold text-gray-700">
                    Kategori <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full pl-3 pr-9 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-sm text-gray-900 font-medium appearance-none cursor-pointer hover:border-gray-400"
                      required
                    >
                      <option value={TaskCategory.WORK}>İş</option>
                      <option value={TaskCategory.PERSONAL}>Kişisel</option>
                      <option value={TaskCategory.SHOPPING}>Alışveriş</option>
                      <option value={TaskCategory.HEALTH}>Sağlık</option>
                      <option value={TaskCategory.EDUCATION}>Eğitim</option>
                      <option value={TaskCategory.OTHER}>Diğer</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none">
                      <ChevronDown size={14} className="text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Due Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="dueDate" className="block text-xs font-semibold text-gray-700">
                    Bitiş Tarihi <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      id="dueDate"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleChange}
                      className="w-full pl-3 pr-9 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm text-gray-900 cursor-pointer hover:border-gray-400"
                      required
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none">
                      <Calendar size={14} className="text-gray-400" />
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="dueTime" className="block text-xs font-semibold text-gray-700">
                    Bitiş Saati <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      id="dueTime"
                      name="dueTime"
                      value={formData.dueTime}
                      onChange={handleChange}
                      className="w-full pl-3 pr-9 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm text-gray-900 cursor-pointer hover:border-gray-400"
                      required
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none">
                      <Clock size={14} className="text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 mt-4">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => navigate('/')}
                  disabled={saving}
                  className="px-5 py-2 text-sm font-medium"
                >
                  İptal
                </Button>
                <Button
                  type="submit"
                  icon={Save}
                  disabled={saving}
                  className="px-5 py-2 text-sm font-medium bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white shadow-md hover:shadow-lg"
                >
                  {saving ? (
                    <>
                      <Loader2 className="animate-spin" size={16} />
                      {isEditMode ? 'Güncelleniyor...' : 'Oluşturuluyor...'}
                    </>
                  ) : (
                    isEditMode ? 'Güncelle' : 'Oluştur'
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
