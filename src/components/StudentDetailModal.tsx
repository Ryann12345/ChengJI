import type { Grade } from '../types';

interface StudentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  grades: Grade[];
}

export const StudentDetailModal = ({
  isOpen,
  onClose,
  studentName,
  grades,
}: StudentDetailModalProps) => {
  if (!isOpen) return null;

  const totalAverage =
    grades.length > 0
      ? Math.round(grades.reduce((sum, g) => sum + g.totalScore, 0) / grades.length)
      : 0;

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return 'bg-green-100';
    if (score >= 80) return 'bg-blue-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getGradeLevel = (score: number) => {
    if (score >= 90) return '优秀';
    if (score >= 80) return '良好';
    if (score >= 60) return '及格';
    return '不及格';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden m-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">
            学生成绩详情
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
          >
            <svg
              className="w-5 h-5 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">学生姓名</p>
                <p className="text-2xl font-bold text-gray-800">
                  {studentName}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 mb-1">综合总评</p>
                <p className={`text-3xl font-bold ${getScoreColor(totalAverage)}`}>
                  {totalAverage}
                </p>
                <p className={`text-sm font-medium ${getScoreColor(totalAverage)}`}>
                  {getGradeLevel(totalAverage)}
                </p>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              各课程成绩明细
            </h3>
            {grades.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                暂无成绩记录
              </p>
            ) : (
              <div className="space-y-4">
                {grades.map((grade) => (
                  <div
                    key={grade.id}
                    className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-gray-800">
                        {grade.courseName}
                      </h4>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreBg(
                          grade.totalScore
                        )} ${getScoreColor(grade.totalScore)}`}
                      >
                        总评: {grade.totalScore}分 ({getGradeLevel(grade.totalScore)})
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-sm text-gray-500 mb-1">
                          平时成绩
                        </div>
                        <div className="text-lg font-semibold text-gray-800">
                          {grade.usualScore}
                        </div>
                        <div className="text-xs text-gray-400">占比 30%</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-gray-500 mb-1">
                          期中成绩
                        </div>
                        <div className="text-lg font-semibold text-gray-800">
                          {grade.midtermScore}
                        </div>
                        <div className="text-xs text-gray-400">占比 30%</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-gray-500 mb-1">
                          期末成绩
                        </div>
                        <div className="text-lg font-semibold text-gray-800">
                          {grade.finalScore}
                        </div>
                        <div className="text-xs text-gray-400">占比 40%</div>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="text-sm text-gray-600">
                        计算公式: 平时×30% + 期中×30% + 期末×40%
                      </div>
                      <div className="text-sm text-gray-600">
                        计算过程: {grade.usualScore}×0.3 + {grade.midtermScore}×0.3 + {grade.finalScore}×0.4 = {grade.totalScore}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
};
