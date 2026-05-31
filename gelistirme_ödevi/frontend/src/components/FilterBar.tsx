import React from 'react';
import { TaskStatus, TaskCategory, TaskFilter } from '../types/task';
import { Filter, X, ChevronDown } from 'lucide-react';

interface FilterBarProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
}

const statusOptions = [
  { value: '', label: 'Tüm Durumlar' },
  { value: TaskStatus.PENDING, label: 'Beklemede' },
  { value: TaskStatus.IN_PROGRESS, label: 'Devam Ediyor' },
  { value: TaskStatus.COMPLETED, label: 'Tamamlandı' },
  { value: TaskStatus.CANCELLED, label: 'İptal Edildi' },
];

const categoryOptions = [
  { value: '', label: 'Tüm Kategoriler' },
  { value: TaskCategory.WORK, label: 'İş' },
  { value: TaskCategory.PERSONAL, label: 'Kişisel' },
  { value: TaskCategory.SHOPPING, label: 'Alışveriş' },
  { value: TaskCategory.HEALTH, label: 'Sağlık' },
  { value: TaskCategory.EDUCATION, label: 'Eğitim' },
  { value: TaskCategory.OTHER, label: 'Diğer' },
];

export const FilterBar: React.FC<FilterBarProps> = ({ filter, onFilterChange }) => {
  const hasActiveFilters = filter.status || filter.category;

  const handleStatusChange = (value: string) => {
    onFilterChange({
      ...filter,
      status: value ? (value as TaskStatus) : undefined,
    });
  };

  const handleCategoryChange = (value: string) => {
    onFilterChange({
      ...filter,
      category: value ? (value as TaskCategory) : undefined,
    });
  };

  const clearFilters = () => {
    onFilterChange({});
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-600" />
          <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Filtreler</span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide">
              Durum
            </label>
            <div className="relative">
              <select
                value={filter.status || ''}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm text-gray-900 font-medium appearance-none cursor-pointer hover:border-gray-300"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <ChevronDown size={16} className="text-gray-400" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide">
              Kategori
            </label>
            <div className="relative">
              <select
                value={filter.category || ''}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-sm text-gray-900 font-medium appearance-none cursor-pointer hover:border-gray-300"
              >
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <ChevronDown size={16} className="text-gray-400" />
              </div>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-all duration-200 hover:border-gray-300"
              >
                <X size={16} />
                <span>Temizle</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
