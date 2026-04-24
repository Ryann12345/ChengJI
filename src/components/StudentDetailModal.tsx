import { X, User, Award, TrendingUp, TrendingDown, Minus, BookOpen } from 'lucide-react';
import type { Grade } from '../types';

interface StudentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  grades: Grade[];
  overallAverage: number;
}

export const StudentDetailModal = ({
  isOpen,
  onClose,
  studentName,
  grades,
  overallAverage,
}: StudentDetailModalProps) => {
  if (!isOpen) return null;

  const totalAverage =
    grades.length > 0
      ? Math.round(grades.reduce((sum, g) => sum + g.totalScore, 0) / grades.length)
      : 0;

  const diffFromAverage = totalAverage - overallAverage;

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return 'bg-green-50 border-green-200';
    if (score >= 80) return 'bg-blue-50 border-blue-200';
    if (score >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const getScoreBadgeBg = (score: number) => {
    if (score >= 90) return 'bg-green-100 text-green-700';
    if (score >= 80) return 'bg-blue-100 text-blue-700';
    if (score >= 60) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };

  const getGradeLevel = (score: number) => {
    if (score >= 90) return '优秀';
    if (score >= 80) return '良好';
    if (score >= 60) return '及格';
    return '不及格';
  };

  const getComparisonIcon = () => {
    if (diffFromAverage > 0) return <TrendingUp className="w-4 h-4" />;
    if (diffFromAverage < 0) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getComparisonColor = () => {
    if (diffFromAverage > 0) return 'text-green-600';
    if (diffFromAverage < 0) return 'text-red-600';
    return 'text-gray-500';
  };

  const getComparisonText = () => {
    if (diffFromAverage > 0) return `高于平均分 ${diffFromAverage} 分`;
    if (diffFromAverage < 0) return `低于平均分 ${Math.abs(diffFromAverage)} 分`;
    return '与平均分持平';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden m-4 flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-blue-600 to-blue-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">{studentName} 的成绩详情</h2>
              <p className="text-blue-100 text-xs">查看各项成绩及与整体平均分对比</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className={`rounded-xl border p-4 ${getScoreBg(totalAverage)}`}>
              <div className="flex items-center gap-2 mb-2">
                <Award className={`w-4 h-4 ${getScoreColor(totalAverage)}`} />
                <span className="text-xs text-gray-500">综合总评</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-bold ${getScoreColor(totalAverage)}`}>
                  {totalAverage}
                </span>
                <span className={`text-sm font-medium ${getScoreBadgeBg(totalAverage)} px-2 py-0.5 rounded-full`}>
                  {getGradeLevel(totalAverage)}
                </span>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-blue-500" />
                <span className="text-xs text-gray-500">已修课程</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gray-800">{grades.length}</span>
                <span className="text-sm text-gray-400">门</span>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={getComparisonColor()}>
                  {getComparisonIcon()}
                </div>
                <span className="text-xs text-gray-500">与整体对比</span>
              </div>
              <div className="flex flex-col">
                <span className={`text-lg font-bold ${getComparisonColor()}`}>
                  {getComparisonText()}
                </span>
                <span className="text-xs text-gray-400 mt-1">
                  整体平均分：{overallAverage} 分
                </span>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              各课程成绩明细
            </h3>
            {grades.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">暂无成绩记录</p>
              </div>
            ) : (
              <div className="space-y-4">
                {grades.map((grade) => {
                  const courseDiff = grade.totalScore - overallAverage;
                  return (
                    <div
                      key={grade.id}
                      className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
                    >
                      <div className={`px-5 py-3 flex items-center justify-between border-b ${getScoreBg(grade.totalScore)} border-opacity-50`}>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-gray-800">{grade.courseName}</h4>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getScoreBadgeBg(grade.totalScore)}`}
                          >
                            {grade.totalScore}分 · {getGradeLevel(grade.totalScore)}
                          </span>
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="grid grid-cols-3 gap-6 mb-4">
                          <div className="text-center">
                            <div className="text-xs text-gray-400 mb-1">平时成绩</div>
                            <div className="text-2xl font-semibold text-gray-700">{grade.usualScore}</div>
                            <div className="text-xs text-gray-400 mt-0.5">占比 30%</div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs text-gray-400 mb-1">期中成绩</div>
                            <div className="text-2xl font-semibold text-gray-700">{grade.midtermScore}</div>
                            <div className="text-xs text-gray-400 mt-0.5">占比 30%</div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs text-gray-400 mb-1">期末成绩</div>
                            <div className="text-2xl font-semibold text-gray-700">{grade.finalScore}</div>
                            <div className="text-xs text-gray-400 mt-0.5">占比 40%</div>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                          <div className="flex items-center justify-between text-sm">
                            <div className="text-gray-500">
                              <span>计算公式：平时×30% + 期中×30% + 期末×40%</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-gray-400">与整体对比：</span>
                              <span
                                className={`font-medium flex items-center gap-1 ${courseDiff > 0 ? 'text-green-600' : courseDiff < 0 ? 'text-red-600' : 'text-gray-500'}`}
                              >
                                {courseDiff > 0 ? (
                                  <TrendingUp className="w-4 h-4" />
                                ) : courseDiff < 0 ? (
                                  <TrendingDown className="w-4 h-4" />
                                ) : (
                                  <Minus className="w-4 h-4" />
                                )}
                                {courseDiff > 0 ? `+${courseDiff}` : courseDiff} 分
                              </span>
                            </div>
                          </div>
                          <div className="text-gray-400 text-xs mt-1">
                            计算过程：{grade.usualScore}×0.3 + {grade.midtermScore}×0.3 + {grade.finalScore}×0.4 = {grade.totalScore}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
          <button
            onClick={onClose}
            className="w-full px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
};
