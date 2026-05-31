import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Task, TaskFilter } from '../types/task';
import { taskService } from '../services/api';
import { TaskCard } from '../components/TaskCard';
import { FilterBar } from '../components/FilterBar';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { ProfileModal } from '../components/ProfileModal';
import { Plus, Loader2, AlertCircle, CheckCircle2, BarChart3, LogOut, User, TrendingUp, Clock } from 'lucide-react';
import { authStorage } from '../services/authService';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilter>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; taskId: number | null }>({
    isOpen: false,
    taskId: null,
  });
  const [deleting, setDeleting] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    loadTasks();
  }, [filter]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      let data: Task[];
      if (filter.status || filter.category) {
        data = await taskService.getFilteredTasks(filter);
      } else {
        data = await taskService.getAllTasks();
      }
      setTasks(data);
    } catch (err: any) {
      console.error('Error loading tasks:', err);
      
      // Bağlantı hatası kontrolü
      if (err.code === 'ERR_NETWORK' || err.message?.includes('ERR_CONNECTION_REFUSED') || !err.response) {
        setError('Backend sunucusuna bağlanılamıyor. Lütfen backend sunucusunun çalıştığından emin olun (port 8080).');
      } else {
        setError(err.response?.data?.message || 'Görevler yüklenirken bir hata oluştu.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task: Task) => {
    navigate(`/task/${task.id}`);
  };

  const handleDeleteClick = (taskId: number) => {
    setDeleteModal({ isOpen: true, taskId });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.taskId) return;

    try {
      setDeleting(true);
      await taskService.deleteTask(deleteModal.taskId);
      setDeleteModal({ isOpen: false, taskId: null });
      loadTasks();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Görev silinirken bir hata oluştu.');
    } finally {
      setDeleting(false);
    }
  };

  const handleStatusChange = async (taskId: number, status: string) => {
    try {
      await taskService.updateTaskStatus(taskId, status);
      loadTasks();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Görev durumu güncellenirken bir hata oluştu.');
    }
  };

  const completedCount = tasks.filter((t) => t.status === 'COMPLETED').length;
  const totalCount = tasks.length;
  const inProgressCount = totalCount - completedCount;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Modern Header */}
          <div className="mb-10">
            <div className="flex items-center justify-between flex-wrap gap-6 mb-8">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h1 className="text-5xl font-bold text-gray-900">
                    Görev Yönetimi
                  </h1>
                </div>
                <p className="text-gray-600 text-lg ml-14">
                  Tüm görevlerinizi buradan yönetebilirsiniz
                </p>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <Button
                  variant="secondary"
                  icon={BarChart3}
                  onClick={() => navigate('/statistics')}
                  className="backdrop-blur-sm bg-white/80 hover:bg-white shadow-lg"
                >
                  İstatistikler
                </Button>
                <Button
                  icon={Plus}
                  onClick={() => navigate('/task/new')}
                  className="bg-blue-500 hover:bg-blue-600 text-white shadow-xl hover:shadow-2xl"
                >
                  Yeni Görev
                </Button>
                <div className="flex items-center gap-2 ml-2">
                  <div 
                    onClick={() => setProfileModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200/50 shadow-lg hover:shadow-xl transition-all cursor-pointer hover:bg-white"
                  >
                    <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                      <User size={16} className="text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">
                      {authStorage.getCurrentUser()?.name}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    icon={LogOut}
                    onClick={() => {
                      authStorage.clearCurrentUser();
                      navigate('/login');
                    }}
                    className="hover:bg-red-50 hover:text-red-600"
                  >
                    Çıkış
                  </Button>
                </div>
              </div>
            </div>

            {/* Modern Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="group relative overflow-hidden bg-blue-400 rounded-xl p-4 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-blue-50 text-xs font-semibold uppercase tracking-wide">Toplam Görev</p>
                    <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle2 className="text-white" size={20} />
                    </div>
                  </div>
                  <p className="text-4xl font-bold text-white mb-1.5">{totalCount}</p>
                  <div className="flex items-center gap-1.5 text-blue-50 text-xs">
                    <TrendingUp size={14} />
                    <span>Tüm görevler</span>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden bg-emerald-400 rounded-xl p-4 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-emerald-50 text-xs font-semibold uppercase tracking-wide">Tamamlanan</p>
                    <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle2 className="text-white" size={20} />
                    </div>
                  </div>
                  <p className="text-4xl font-bold text-white mb-1.5">{completedCount}</p>
                  <div className="flex items-center gap-1.5 text-emerald-50 text-xs">
                    <div className="w-16 h-1.5 bg-white/30 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-white rounded-full transition-all duration-500"
                        style={{ width: `${completionRate}%` }}
                      ></div>
                    </div>
                    <span>{completionRate}%</span>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden bg-purple-400 rounded-xl p-4 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-purple-50 text-xs font-semibold uppercase tracking-wide">Devam Eden</p>
                    <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <Clock className="text-white" size={20} />
                    </div>
                  </div>
                  <p className="text-4xl font-bold text-white mb-1.5">{inProgressCount}</p>
                  <div className="flex items-center gap-1.5 text-purple-50 text-xs">
                    <Clock size={14} />
                    <span>Aktif görevler</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Modern Filters */}
          <FilterBar filter={filter} onFilterChange={setFilter} />

          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-50/80 backdrop-blur-sm border-l-4 border-red-500 rounded-xl p-4 shadow-lg animate-fade-in">
              <div className="flex items-center gap-3 text-red-800">
                <AlertCircle size={20} className="flex-shrink-0" />
                <p className="flex-1">{error}</p>
                <button
                  onClick={() => setError(null)}
                  className="ml-auto text-red-600 hover:text-red-800 font-bold text-xl leading-none p-1 hover:bg-red-100 rounded transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-200 rounded-full"></div>
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
              </div>
              <p className="mt-4 text-gray-600 font-medium">Görevler yükleniyor...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl text-center py-20 px-6 border border-white/20">
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <CheckCircle2 className="text-blue-500" size={48} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Henüz görev yok
                </h3>
                <p className="text-gray-600 mb-8 text-lg">
                  İlk görevinizi oluşturmak için "Yeni Görev" butonuna tıklayın.
                </p>
                <Button 
                  onClick={() => navigate('/task/new')}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl hover:shadow-2xl px-8 py-3 text-lg"
                >
                  <Plus size={20} />
                  İlk Görevi Oluştur
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks.map((task, index) => (
                <div
                  key={task.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <TaskCard
                    task={task}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                    onStatusChange={handleStatusChange}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, taskId: null })}
          title="Görevi Sil"
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              Bu görevi silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
            </p>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="secondary"
                onClick={() => setDeleteModal({ isOpen: false, taskId: null })}
                disabled={deleting}
              >
                İptal
              </Button>
              <Button
                variant="danger"
                onClick={handleDeleteConfirm}
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Siliniyor...
                  </>
                ) : (
                  'Sil'
                )}
              </Button>
            </div>
          </div>
        </Modal>

        {/* Profile Modal */}
        <ProfileModal
          isOpen={profileModalOpen}
          onClose={() => setProfileModalOpen(false)}
        />
      </div>
    </div>
  );
};
