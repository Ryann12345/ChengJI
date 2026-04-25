import { useState, useMemo } from 'react';
import { Edit2, Trash2, Eye, ArrowUpDown, ArrowUp, ArrowDown, Plus, FileText, Sparkles } from 'lucide-react';
import type { Grade } from '../types';

type SortField = 'totalScore' | 'finalScore' | 'studentName' | 'courseName';
type SortOrder = 'asc' | 'desc';

interface SortHeaderProps {
  field: SortField;
  label: string;
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
}

const SortHeader = ({
  field,
  label,
  sortField,
  sortOrder,
  onSort,
}: SortHeaderProps) => (
  <button
    onClick={() => onSort(field)}
    className="flex items-center gap-1.5 hover:text-blue-600 transition-colors group"
  >
    {label}
    <span className="inline-flex">
      {sortField === field ? (
        sortOrder === 'asc' ? (
          <ArrowUp className="w-4 h-4 text-blue-600" />
        ) : (
          <ArrowDown className="w-4 h-4 text-blue-600" />
        )
      ) : (
        <ArrowUpDown className="w-4 h-4 text-gray-300 group-hover:text-gray-500" />
      )}
    </span>
  </button>
);

interface GradeTableProps {
  grades: Grade[];
  onDelete: (id: string) => void;
  onViewDetail: (studentName: string) => void;
  onAddClick: () => void;
  onEditClick: (grade: Grade) => void;
}

export const GradeTable = ({
  grades,
  onDelete,
  onViewDetail,
  onAddClick,
  onEditClick,
}: GradeTableProps) => {
  const [sortField, setSortField] = useState<SortField>('studentName');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const sortedGrades = useMemo(() => {
    const sorted = [...grades].sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case 'totalScore':
          comparison = a.totalScore - b.totalScore;
          break;
        case 'finalScore':
          comparison = a.finalScore - b.finalScore;
          break;
        case 'studentName':
          comparison = a.studentName.localeCompare(b.studentName, 'zh-CN');
          break;
        case 'courseName':
          comparison = a.courseName.localeCompare(b.courseName, 'zh-CN');
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });
    return sorted;
  }, [grades, sortField, sortOrder]);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-blue-600 bg-blue-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getScoreTextColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getGradeLevel = (score: number) => {
    if (score >= 90) return '优秀';
    if (score >= 80) return '良好';
    if (score >= 60) return '及格';
    return '不及格';
  };

  if (grades.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-4.5 h-4.5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-800">成绩数据表格</h2>
              <p className="text-xs text-gray-400">管理所有学生的课程成绩</p>
            </div>
          </div>
          <button
            onClick={onAddClick}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 text-xs font-semibold shadow-sm hover:shadow-md flex-shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            添加成绩
          </button>
        </div>

        <div className="px-5 py-16">
          <div className="flex flex-col items-center text-center max-w-sm mx-auto">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl flex items-center justify-center mb-5">
              <Sparkles className="w-10 h-10 text-blue-400" />
            </div>

            <h3 className="text-lg font-bold text-gray-800 mb-2">
              暂无成绩数据
            </h3>
            <p className="text-gray-500 mb-6 text-sm leading-relaxed">
              还没有任何成绩记录。点击下方按钮添加第一条成绩，开始使用成绩分析仪表盘。
            </p>

            <button
              onClick={onAddClick}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 text-sm font-semibold shadow-sm hover:shadow-md"
            >
              <Plus className="w-4 h-4" />
              添加第一条成绩
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
            <FileText className="w-4.5 h-4.5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-800">成绩数据表格</h2>
            <p className="text-xs text-gray-400">
              共 {grades.length} 条记录 · 点击表头可排序
            </p>
          </div>
        </div>
        <button
          onClick={onAddClick}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 text-xs font-semibold shadow-sm hover:shadow-md flex-shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          添加成绩
        </button>
      </div>

      <div className="overflow-x-auto">
        <div className="max-h-96 overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 sticky top-0 z-10">
              <tr>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                  <SortHeader
                    field="studentName"
                    label="学生姓名"
                    sortField={sortField}
                    sortOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                  <SortHeader
                    field="courseName"
                    label="课程名称"
                    sortField={sortField}
                    sortOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>
                <th className="px-5 py-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                  平时 (30%)
                </th>
                <th className="px-5 py-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                  期中 (30%)
                </th>
                <th className="px-5 py-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                  <SortHeader
                    field="finalScore"
                    label="期末 (40%)"
                    sortField={sortField}
                    sortOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>
                <th className="px-5 py-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                  <SortHeader
                    field="totalScore"
                    label="总评"
                    sortField={sortField}
                    sortOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>
                <th className="px-5 py-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sortedGrades.map((grade, index) => (
                <tr
                  key={grade.id}
                  className={`hover:bg-blue-50 transition-all duration-150 cursor-default ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                >
                  <td className="px-5 py-3.5">
                    <span className="font-semibold text-gray-800 text-sm">
                      {grade.studentName}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-gray-700 text-sm">{grade.courseName}</span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <span className="inline-flex items-center justify-center min-w-9 h-6 px-2 bg-gray-100 text-gray-700 text-xs font-medium rounded-lg">
                      {grade.usualScore}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <span className="inline-flex items-center justify-center min-w-9 h-6 px-2 bg-gray-100 text-gray-700 text-xs font-medium rounded-lg">
                      {grade.midtermScore}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <span className="inline-flex items-center justify-center min-w-9 h-6 px-2 bg-gray-100 text-gray-700 text-xs font-medium rounded-lg">
                      {grade.finalScore}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span
                        className={`inline-flex items-center justify-center min-w-10 h-7 px-2.5 rounded-lg text-xs font-bold ${getScoreColor(grade.totalScore)}`}
                      >
                        {grade.totalScore}
                      </span>
                      <span
                        className={`text-xs font-semibold ${getScoreTextColor(grade.totalScore)}`}
                      >
                        {getGradeLevel(grade.totalScore)}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => onViewDetail(grade.studentName)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                        title="查看详情"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onEditClick(grade)}
                        className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200"
                        title="编辑"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(grade.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                        title="删除"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/80 flex items-center justify-center gap-2">
        <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-xs text-gray-500">
          提示：点击表头可按该列升序/降序排序
        </span>
      </div>
    </div>
  );
};
