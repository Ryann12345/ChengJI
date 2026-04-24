import { useState, useEffect, useMemo } from 'react';
import { X } from 'lucide-react';
import type { Grade } from '../types';
import { calculateTotalScore } from '../types';

interface AddEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (grade: Omit<Grade, 'id' | 'totalScore'>) => void;
  editGrade?: Grade | null;
}

interface FormData {
  studentName: string;
  courseName: string;
  usualScore: number;
  midtermScore: number;
  finalScore: number;
}

interface FormErrors {
  studentName?: string;
  courseName?: string;
  usualScore?: string;
  midtermScore?: string;
  finalScore?: string;
}

const validateScore = (value: number): string | undefined => {
  if (value < 0 || value > 100) {
    return '成绩必须在 0-100 之间';
  }
  return undefined;
};

export const AddEditModal = ({
  isOpen,
  onClose,
  onSave,
  editGrade,
}: AddEditModalProps) => {
  const [formData, setFormData] = useState<FormData>({
    studentName: '',
    courseName: '',
    usualScore: 0,
    midtermScore: 0,
    finalScore: 0,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const isEdit = !!editGrade;

  const calculatedTotal = useMemo(() => {
    return calculateTotalScore(
      formData.usualScore,
      formData.midtermScore,
      formData.finalScore
    );
  }, [formData.usualScore, formData.midtermScore, formData.finalScore]);

  useEffect(() => {
    if (editGrade) {
      setFormData({
        studentName: editGrade.studentName,
        courseName: editGrade.courseName,
        usualScore: editGrade.usualScore,
        midtermScore: editGrade.midtermScore,
        finalScore: editGrade.finalScore,
      });
    } else {
      setFormData({
        studentName: '',
        courseName: '',
        usualScore: 0,
        midtermScore: 0,
        finalScore: 0,
      });
    }
    setErrors({});
    setTouched({});
  }, [editGrade, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = '请输入学生姓名';
    }

    if (!formData.courseName.trim()) {
      newErrors.courseName = '请输入课程名称';
    }

    const usualError = validateScore(formData.usualScore);
    if (usualError) newErrors.usualScore = usualError;

    const midtermError = validateScore(formData.midtermScore);
    if (midtermError) newErrors.midtermScore = midtermError;

    const finalError = validateScore(formData.finalScore);
    if (finalError) newErrors.finalScore = finalError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    setTouched({
      studentName: true,
      courseName: true,
      usualScore: true,
      midtermScore: true,
      finalScore: true,
    });

    if (validateForm()) {
      onSave(formData);
      onClose();
    }
  };

  const handleInputChange = (
    field: keyof FormData,
    value: string | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));

    if (field === 'studentName' && typeof value === 'string') {
      if (!value.trim()) {
        setErrors((prev) => ({ ...prev, studentName: '请输入学生姓名' }));
      } else {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.studentName;
          return newErrors;
        });
      }
    }

    if (field === 'courseName' && typeof value === 'string') {
      if (!value.trim()) {
        setErrors((prev) => ({ ...prev, courseName: '请输入课程名称' }));
      } else {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.courseName;
          return newErrors;
        });
      }
    }

    if (
      ['usualScore', 'midtermScore', 'finalScore'].includes(field) &&
      typeof value === 'number'
    ) {
      const error = validateScore(value);
      if (error) {
        setErrors((prev) => ({ ...prev, [field]: error }));
      } else {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[field];
          return newErrors;
        });
      }
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-blue-600 bg-blue-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getGradeLevel = (score: number) => {
    if (score >= 90) return '优秀';
    if (score >= 80) return '良好';
    if (score >= 60) return '及格';
    return '不及格';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden m-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-800">
            {isEdit ? '编辑成绩' : '添加成绩'}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-160px)]">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                学生姓名 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.studentName}
                onChange={(e) => handleInputChange('studentName', e.target.value)}
                placeholder="请输入学生姓名"
                className={`w-full px-4 py-2.5 rounded-lg border transition-colors focus:outline-none focus:ring-2 ${errors.studentName && touched.studentName ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-400'}`}
              />
              {errors.studentName && touched.studentName && (
                <p className="text-red-500 text-xs mt-1">{errors.studentName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                课程名称 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.courseName}
                onChange={(e) => handleInputChange('courseName', e.target.value)}
                placeholder="请输入课程名称"
                className={`w-full px-4 py-2.5 rounded-lg border transition-colors focus:outline-none focus:ring-2 ${errors.courseName && touched.courseName ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-400'}`}
              />
              {errors.courseName && touched.courseName && (
                <p className="text-red-500 text-xs mt-1">{errors.courseName}</p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  平时成绩
                  <span className="text-gray-400 text-xs ml-1">(30%)</span>
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.usualScore}
                  onChange={(e) =>
                    handleInputChange(
                      'usualScore',
                      Math.min(100, Math.max(0, Number(e.target.value) || 0))
                    )
                  }
                  className={`w-full px-4 py-2.5 rounded-lg border transition-colors focus:outline-none focus:ring-2 text-center ${errors.usualScore && touched.usualScore ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-400'}`}
                />
                {errors.usualScore && touched.usualScore && (
                  <p className="text-red-500 text-xs mt-1">{errors.usualScore}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  期中成绩
                  <span className="text-gray-400 text-xs ml-1">(30%)</span>
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.midtermScore}
                  onChange={(e) =>
                    handleInputChange(
                      'midtermScore',
                      Math.min(100, Math.max(0, Number(e.target.value) || 0))
                    )
                  }
                  className={`w-full px-4 py-2.5 rounded-lg border transition-colors focus:outline-none focus:ring-2 text-center ${errors.midtermScore && touched.midtermScore ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-400'}`}
                />
                {errors.midtermScore && touched.midtermScore && (
                  <p className="text-red-500 text-xs mt-1">{errors.midtermScore}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  期末成绩
                  <span className="text-gray-400 text-xs ml-1">(40%)</span>
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.finalScore}
                  onChange={(e) =>
                    handleInputChange(
                      'finalScore',
                      Math.min(100, Math.max(0, Number(e.target.value) || 0))
                    )
                  }
                  className={`w-full px-4 py-2.5 rounded-lg border transition-colors focus:outline-none focus:ring-2 text-center ${errors.finalScore && touched.finalScore ? 'border-red-300 focus:ring-red-200 bg-red-50' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-400'}`}
                />
                {errors.finalScore && touched.finalScore && (
                  <p className="text-red-500 text-xs mt-1">{errors.finalScore}</p>
                )}
              </div>
            </div>

            <div className={`mt-4 p-4 rounded-xl ${getScoreColor(calculatedTotal)}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70">预计总评成绩</p>
                  <p className="text-3xl font-bold">{calculatedTotal} 分</p>
                </div>
                <div className="text-right">
                  <p className="text-sm opacity-70">成绩等级</p>
                  <p className="text-xl font-bold">{getGradeLevel(calculatedTotal)}</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-current border-opacity-20">
                <p className="text-xs opacity-70">
                  计算公式：平时×30% + 期中×30% + 期末×40%
                </p>
                <p className="text-xs opacity-70 mt-0.5">
                  计算过程：{formData.usualScore}×0.3 + {formData.midtermScore}×0.3 + {formData.finalScore}×0.4 = {calculatedTotal}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
          >
            {isEdit ? '保存修改' : '确认添加'}
          </button>
        </div>
      </div>
    </div>
  );
};
