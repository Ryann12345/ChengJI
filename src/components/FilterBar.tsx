import { Search, RefreshCw, Filter, BookOpen, User, Trophy } from 'lucide-react';

export type ScoreFilter = 'all' | 'excellent' | 'good' | 'pass' | 'fail';

interface FilterBarProps {
  courseNames: string[];
  selectedCourse: string;
  searchKeyword: string;
  scoreFilter: ScoreFilter;
  onCourseChange: (course: string) => void;
  onSearchChange: (keyword: string) => void;
  onScoreFilterChange: (filter: ScoreFilter) => void;
  onReset: () => void;
  filteredCount: number;
  totalCount: number;
}

const scoreFilterOptions: { value: ScoreFilter; label: string; icon: typeof Trophy; color: string }[] = [
  { value: 'all', label: '全部', icon: Filter, color: 'text-gray-600' },
  { value: 'excellent', label: '优秀 (90+)', icon: Trophy, color: 'text-green-600' },
  { value: 'good', label: '良好 (80-89)', icon: Trophy, color: 'text-blue-600' },
  { value: 'pass', label: '及格 (60-79)', icon: Trophy, color: 'text-yellow-600' },
  { value: 'fail', label: '不及格 (<60)', icon: Trophy, color: 'text-red-600' },
];

export const FilterBar = ({
  courseNames,
  selectedCourse,
  searchKeyword,
  scoreFilter,
  onCourseChange,
  onSearchChange,
  onScoreFilterChange,
  onReset,
  filteredCount,
  totalCount,
}: FilterBarProps) => {
  const hasActiveFilters = selectedCourse || searchKeyword || scoreFilter !== 'all';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full">
          <div className="flex-1 min-w-0">
            <label className="block text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              课程筛选
            </label>
            <select
              value={selectedCourse}
              onChange={(e) => onCourseChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 bg-white transition-colors"
            >
              <option value="">全部课程</option>
              {courseNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-0">
            <label className="block text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              学生搜索
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="输入学生姓名搜索..."
                className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-colors"
              />
            </div>
          </div>
        </div>

        <button
          onClick={onReset}
          disabled={!hasActiveFilters}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw className="w-4 h-4" />
          重置筛选
        </button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-xs font-medium text-gray-500">成绩等级：</span>
        <div className="flex flex-wrap gap-2">
          {scoreFilterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => onScoreFilterChange(option.value)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${scoreFilter === option.value ? `${option.color} bg-current bg-opacity-10` : 'text-gray-500 hover:bg-gray-100'}`}
            >
              <option.icon className="w-3 h-3" />
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>当前显示</span>
          <span className="font-semibold text-gray-800">{filteredCount}</span>
          <span>条记录</span>
          {filteredCount !== totalCount && (
            <span className="text-gray-400">
              （共 <span className="font-medium text-gray-600">{totalCount}</span> 条）
            </span>
          )}
        </div>

        {hasActiveFilters && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-400">当前筛选：</span>
            {selectedCourse && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                课程：{selectedCourse}
                <button
                  onClick={() => onCourseChange('')}
                  className="ml-0.5 hover:text-blue-900"
                >
                  ×
                </button>
              </span>
            )}
            {searchKeyword && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-50 text-green-700 text-xs rounded-full">
                搜索：{searchKeyword}
                <button
                  onClick={() => onSearchChange('')}
                  className="ml-0.5 hover:text-green-900"
                >
                  ×
                </button>
              </span>
            )}
            {scoreFilter !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-orange-50 text-orange-700 text-xs rounded-full">
                等级：{scoreFilterOptions.find((o) => o.value === scoreFilter)?.label}
                <button
                  onClick={() => onScoreFilterChange('all')}
                  className="ml-0.5 hover:text-orange-900"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
