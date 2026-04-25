import { Search, RefreshCw, Filter, BookOpen, Trophy, ChevronDown } from 'lucide-react';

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

const scoreFilterOptions: { value: ScoreFilter; label: string; icon: typeof Trophy; color: string; bgColor: string }[] = [
  { value: 'all', label: '全部', icon: Filter, color: 'text-gray-700', bgColor: 'bg-gray-100' },
  { value: 'excellent', label: '优秀 (90+)', icon: Trophy, color: 'text-green-700', bgColor: 'bg-green-50' },
  { value: 'good', label: '良好 (80-89)', icon: Trophy, color: 'text-blue-700', bgColor: 'bg-blue-50' },
  { value: 'pass', label: '及格 (60-79)', icon: Trophy, color: 'text-yellow-700', bgColor: 'bg-yellow-50' },
  { value: 'fail', label: '不及格 (<60)', icon: Trophy, color: 'text-red-700', bgColor: 'bg-red-50' },
];

const CONTROL_HEIGHT = 'h-10';
const CONTROL_ROUNDED = 'rounded-lg';
const CONTROL_GAP = 'gap-3';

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

  const inputBaseStyle = `${CONTROL_HEIGHT} px-3.5 text-sm border border-gray-200 ${CONTROL_ROUNDED} focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all duration-200 bg-white`;
  const buttonBaseStyle = `${CONTROL_HEIGHT} px-4 text-sm font-medium ${CONTROL_ROUNDED} transition-all duration-200 flex items-center gap-2`;
  const filterButtonStyle = `${CONTROL_HEIGHT} px-4 text-sm font-medium ${CONTROL_ROUNDED} flex items-center gap-2 transition-all duration-200`;

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex flex-col gap-5">
        <div className={`flex flex-col lg:flex-row ${CONTROL_GAP} items-stretch`}>
          <div className={`flex flex-col sm:flex-row ${CONTROL_GAP} flex-1`}>
            <div className="flex-1 min-w-0">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                课程筛选
              </label>
              <div className="relative">
                <select
                  value={selectedCourse}
                  onChange={(e) => onCourseChange(e.target.value)}
                  className={`${inputBaseStyle} w-full appearance-none pr-9 cursor-pointer`}
                >
                  <option value="">全部课程</option>
                  {courseNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                学生搜索
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchKeyword}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="输入学生姓名搜索..."
                  className={`${inputBaseStyle} w-full pl-9`}
                />
              </div>
            </div>
          </div>

          <div className="flex items-end sm:items-center sm:justify-end">
            <button
              onClick={onReset}
              disabled={!hasActiveFilters}
              className={`${buttonBaseStyle} ${hasActiveFilters ? 'text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-gray-800' : 'text-gray-400 bg-gray-50 cursor-not-allowed'}`}
            >
              <RefreshCw className="w-4 h-4" />
              重置筛选
            </button>
          </div>
        </div>

        <div className={`flex flex-col sm:flex-row sm:items-center ${CONTROL_GAP} pt-1`}>
          <span className="text-xs font-medium text-gray-500 flex-shrink-0">
            成绩等级筛选
          </span>
          <div className="flex flex-wrap gap-2">
            {scoreFilterOptions.map((option) => {
              const isActive = scoreFilter === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => onScoreFilterChange(option.value)}
                  className={`${filterButtonStyle} ${isActive ? `${option.color} ${option.bgColor} ring-1 ring-current ring-opacity-30` : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}`}
                >
                  <option.icon className="w-4 h-4" />
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {hasActiveFilters && (
          <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">当前显示</span>
              <span className="inline-flex items-center justify-center min-w-8 h-6 px-2 bg-blue-50 text-blue-700 text-sm font-bold rounded-lg">
                {filteredCount}
              </span>
              <span className="text-sm text-gray-500">条记录</span>
              {filteredCount !== totalCount && (
                <span className="text-sm text-gray-400">
                  （共 <span className="font-medium text-gray-600">{totalCount}</span> 条）
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-gray-400">当前筛选：</span>
              {selectedCourse && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-lg">
                  <BookOpen className="w-3.5 h-3.5" />
                  课程：{selectedCourse}
                  <button
                    onClick={() => onCourseChange('')}
                    className="ml-0.5 hover:text-blue-900 transition-colors"
                  >
                    ×
                  </button>
                </span>
              )}
              {searchKeyword && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-lg">
                  <Search className="w-3.5 h-3.5" />
                  搜索：{searchKeyword}
                  <button
                    onClick={() => onSearchChange('')}
                    className="ml-0.5 hover:text-green-900 transition-colors"
                  >
                    ×
                  </button>
                </span>
              )}
              {scoreFilter !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-lg">
                  <Trophy className="w-3.5 h-3.5" />
                  等级：{scoreFilterOptions.find((o) => o.value === scoreFilter)?.label}
                  <button
                    onClick={() => onScoreFilterChange('all')}
                    className="ml-0.5 hover:text-purple-900 transition-colors"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
