import { useState, useMemo } from 'react';
import { Edit2, Trash2, Eye, ArrowUpDown, ArrowUp, ArrowDown, Plus } from 'lucide-react';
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
    className="flex items-center gap-1 hover:text-blue-600 transition-colors group"
  >
    {label}
    <span className="inline-flex">
      {sortField === field ? (
        sortOrder === 'asc' ? (
          <ArrowUp className="w-3.5 h-3.5 text-blue-600" />
        ) : (
          <ArrowDown className="w-3.5 h-3.5 text-blue-600" />
        )
      ) : (
        <ArrowUpDown className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-500" />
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

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
        <h2 className="text-lg font-bold text-gray-800">成绩数据表格</h2>
        <button
          onClick={onAddClick}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm"
        >
          <Plus className="w-4 h-4" />
          添加成绩
        </button>
      </div>

      <div className="overflow-x-auto">
        <div className="max-h-96 overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  <SortHeader
                    field="studentName"
                    label="学生姓名"
                    sortField={sortField}
                    sortOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  <SortHeader
                    field="courseName"
                    label="课程名称"
                    sortField={sortField}
                    sortOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>
                <th className="px-5 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  平时 (30%)
                </th>
                <th className="px-5 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  期中 (30%)
                </th>
                <th className="px-5 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  <SortHeader
                    field="finalScore"
                    label="期末 (40%)"
                    sortField={sortField}
                    sortOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>
                <th className="px-5 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  <SortHeader
                    field="totalScore"
                    label="总评"
                    sortField={sortField}
                    sortOrder={sortOrder}
                    onSort={handleSort}
                  />
                </th>
                <th className="px-5 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sortedGrades.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-16 text-center"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                        <Plus className="w-8 h-8 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-gray-600 font-medium">暂无成绩数据</p>
                        <p className="text-gray-400 text-sm mt-1">点击上方"添加成绩"按钮录入</p>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                sortedGrades.map((grade, index) => (
                  <tr
                    key={grade.id}
                    className={`hover:bg-blue-50 transition-colors cursor-default ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                  >
                    <td className="px-5 py-3.5">
                      <span className="font-medium text-gray-800">
                        {grade.studentName}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-gray-700">{grade.courseName}</span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="text-gray-600">{grade.usualScore}</span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="text-gray-600">{grade.midtermScore}</span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="text-gray-600">{grade.finalScore}</span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-sm font-bold ${getScoreColor(grade.totalScore)}`}
                        >
                          {grade.totalScore}
                        </span>
                        <span
                          className={`text-xs ${getScoreTextColor(grade.totalScore)}`}
                        >
                          {getGradeLevel(grade.totalScore)}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onViewDetail(grade.studentName)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="查看详情"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEditClick(grade)}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="编辑"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(grade.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="删除"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {sortedGrades.length > 0 && (
        <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 text-center">
          提示：点击表头可按该列排序
        </div>
      )}
    </div>
  );
};
