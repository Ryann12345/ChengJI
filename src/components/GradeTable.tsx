import { useState } from 'react';
import type { Grade } from '../types';

interface GradeTableProps {
  grades: Grade[];
  onUpdate: (id: string, updates: Partial<Omit<Grade, 'id' | 'totalScore'>>) => void;
  onDelete: (id: string) => void;
  onAdd: (grade: Omit<Grade, 'id' | 'totalScore'>) => void;
  onViewDetail: (studentName: string) => void;
}

export const GradeTable = ({
  grades,
  onUpdate,
  onDelete,
  onAdd,
  onViewDetail,
}: GradeTableProps) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newGrade, setNewGrade] = useState({
    studentName: '',
    courseName: '',
    usualScore: 0,
    midtermScore: 0,
    finalScore: 0,
  });

  const handleAddSubmit = () => {
    if (!newGrade.studentName.trim() || !newGrade.courseName.trim()) {
      return;
    }
    onAdd(newGrade);
    setNewGrade({
      studentName: '',
      courseName: '',
      usualScore: 0,
      midtermScore: 0,
      finalScore: 0,
    });
    setShowAddForm(false);
  };

  const handleEditChange = (
    id: string,
    field: keyof Omit<Grade, 'id' | 'totalScore'>,
    value: string | number
  ) => {
    onUpdate(id, { [field]: value });
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">成绩数据表格</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          {showAddForm ? '取消' : '添加成绩'}
        </button>
      </div>

      {showAddForm && (
        <div className="mb-4 p-4 bg-gray-50 rounded-md">
          <h3 className="text-lg font-medium text-gray-700 mb-3">添加新成绩</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                学生姓名
              </label>
              <input
                type="text"
                value={newGrade.studentName}
                onChange={(e) =>
                  setNewGrade({ ...newGrade, studentName: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="请输入姓名"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                课程名称
              </label>
              <input
                type="text"
                value={newGrade.courseName}
                onChange={(e) =>
                  setNewGrade({ ...newGrade, courseName: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="请输入课程名"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                平时成绩
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={newGrade.usualScore}
                onChange={(e) =>
                  setNewGrade({
                    ...newGrade,
                    usualScore: Math.min(
                      100,
                      Math.max(0, Number(e.target.value))
                    ),
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                期中成绩
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={newGrade.midtermScore}
                onChange={(e) =>
                  setNewGrade({
                    ...newGrade,
                    midtermScore: Math.min(
                      100,
                      Math.max(0, Number(e.target.value))
                    ),
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                期末成绩
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={newGrade.finalScore}
                onChange={(e) =>
                  setNewGrade({
                    ...newGrade,
                    finalScore: Math.min(
                      100,
                      Math.max(0, Number(e.target.value))
                    ),
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="mt-4">
            <button
              onClick={handleAddSubmit}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              确认添加
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
                学生姓名
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
                课程名称
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 border-b">
                平时成绩 (30%)
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 border-b">
                期中成绩 (30%)
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 border-b">
                期末成绩 (40%)
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 border-b">
                总评
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 border-b">
                操作
              </th>
            </tr>
          </thead>
          <tbody>
            {grades.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-gray-500"
                >
                  暂无成绩数据，请点击"添加成绩"按钮录入
                </td>
              </tr>
            ) : (
              grades.map((grade) => (
                <tr
                  key={grade.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 text-sm text-gray-800 border-b">
                    {editingId === grade.id ? (
                      <input
                        type="text"
                        value={grade.studentName}
                        onChange={(e) =>
                          handleEditChange(
                            grade.id,
                            'studentName',
                            e.target.value
                          )
                        }
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <span className="font-medium">{grade.studentName}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b">
                    {editingId === grade.id ? (
                      <input
                        type="text"
                        value={grade.courseName}
                        onChange={(e) =>
                          handleEditChange(
                            grade.id,
                            'courseName',
                            e.target.value
                          )
                        }
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      grade.courseName
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-center border-b">
                    {editingId === grade.id ? (
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={grade.usualScore}
                        onChange={(e) =>
                          handleEditChange(
                            grade.id,
                            'usualScore',
                            Math.min(
                              100,
                              Math.max(0, Number(e.target.value))
                            )
                          )
                        }
                        className="w-20 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
                      />
                    ) : (
                      grade.usualScore
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-center border-b">
                    {editingId === grade.id ? (
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={grade.midtermScore}
                        onChange={(e) =>
                          handleEditChange(
                            grade.id,
                            'midtermScore',
                            Math.min(
                              100,
                              Math.max(0, Number(e.target.value))
                            )
                          )
                        }
                        className="w-20 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
                      />
                    ) : (
                      grade.midtermScore
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-center border-b">
                    {editingId === grade.id ? (
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={grade.finalScore}
                        onChange={(e) =>
                          handleEditChange(
                            grade.id,
                            'finalScore',
                            Math.min(
                              100,
                              Math.max(0, Number(e.target.value))
                            )
                          )
                        }
                        className="w-20 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
                      />
                    ) : (
                      grade.finalScore
                    )}
                  </td>
                  <td
                    className={`px-4 py-3 text-sm text-center font-bold border-b ${getScoreColor(
                      grade.totalScore
                    )}`}
                  >
                    {grade.totalScore}
                  </td>
                  <td className="px-4 py-3 text-sm text-center border-b">
                    <div className="flex justify-center gap-2">
                      {editingId === grade.id ? (
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition-colors"
                        >
                          完成
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={() => setEditingId(grade.id)}
                            className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors"
                          >
                            编辑
                          </button>
                          <button
                            onClick={() =>
                              onViewDetail(grade.studentName)
                            }
                            className="px-3 py-1 bg-purple-500 text-white text-xs rounded hover:bg-purple-600 transition-colors"
                          >
                            详情
                          </button>
                          <button
                            onClick={() => onDelete(grade.id)}
                            className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 transition-colors"
                          >
                            删除
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
