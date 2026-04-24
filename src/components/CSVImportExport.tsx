import { useState, useRef } from 'react';
import { Upload, Download, FileText, AlertCircle, CheckCircle, X } from 'lucide-react';
import Papa from 'papaparse';
import type { Grade } from '../types';

interface CSVImportExportProps {
  grades: Grade[];
  onImport: (grades: Omit<Grade, 'id' | 'totalScore'>[]) => void;
}

interface ParsedRow {
  studentName?: string;
  courseName?: string;
  usualScore?: string;
  midtermScore?: string;
  finalScore?: string;
  [key: string]: string | undefined;
}

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  data: Omit<Grade, 'id' | 'totalScore'>[];
}

export const CSVImportExport = ({ grades, onImport }: CSVImportExportProps) => {
  const [showImportModal, setShowImportModal] = useState(false);
  const [importResult, setImportResult] = useState<ValidationResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateScore = (value: string | undefined): number | null => {
    if (value === undefined || value === '') return null;
    const num = Number(value);
    if (isNaN(num) || num < 0 || num > 100) return null;
    return num;
  };

  const validateCSVData = (data: ParsedRow[]): ValidationResult => {
    const errors: string[] = [];
    const validData: Omit<Grade, 'id' | 'totalScore'>[] = [];

    if (data.length === 0) {
      return { isValid: false, errors: ['CSV文件为空'], data: [] };
    }

    const headers = Object.keys(data[0]);
    const requiredHeaders = ['studentName', 'courseName', 'usualScore', 'midtermScore', 'finalScore'];
    const missingHeaders = requiredHeaders.filter((h) => !headers.includes(h));

    if (missingHeaders.length > 0) {
      return {
        isValid: false,
        errors: [`缺少必要的列: ${missingHeaders.join(', ')}`],
        data: [],
      };
    }

    data.forEach((row, index) => {
      const rowNum = index + 2;

      if (!row.studentName?.trim()) {
        errors.push(`第 ${rowNum} 行: 学生姓名不能为空`);
        return;
      }

      if (!row.courseName?.trim()) {
        errors.push(`第 ${rowNum} 行: 课程名称不能为空`);
        return;
      }

      const usualScore = validateScore(row.usualScore);
      const midtermScore = validateScore(row.midtermScore);
      const finalScore = validateScore(row.finalScore);

      if (usualScore === null) {
        errors.push(`第 ${rowNum} 行: 平时成绩必须是 0-100 之间的数字`);
        return;
      }

      if (midtermScore === null) {
        errors.push(`第 ${rowNum} 行: 期中成绩必须是 0-100 之间的数字`);
        return;
      }

      if (finalScore === null) {
        errors.push(`第 ${rowNum} 行: 期末成绩必须是 0-100 之间的数字`);
        return;
      }

      validData.push({
        studentName: row.studentName.trim(),
        courseName: row.courseName.trim(),
        usualScore,
        midtermScore,
        finalScore,
      });
    });

    return {
      isValid: errors.length === 0,
      errors,
      data: validData,
    };
  };

  const handleFileUpload = (file: File) => {
    if (!file.name.endsWith('.csv')) {
      setImportResult({
        isValid: false,
        errors: ['请上传CSV格式的文件'],
        data: [],
      });
      return;
    }

    Papa.parse<ParsedRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const validation = validateCSVData(results.data);
        setImportResult(validation);
      },
      error: () => {
        setImportResult({
          isValid: false,
          errors: ['CSV文件解析失败，请检查文件格式'],
          data: [],
        });
      },
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleExport = () => {
    const exportData = grades.map((grade) => ({
      studentName: grade.studentName,
      courseName: grade.courseName,
      usualScore: grade.usualScore,
      midtermScore: grade.midtermScore,
      finalScore: grade.finalScore,
      totalScore: grade.totalScore,
    }));

    const csv = Papa.unparse(exportData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `成绩数据_${new Date().toLocaleDateString('zh-CN').replace(/\//g, '-')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleConfirmImport = () => {
    if (importResult?.isValid && importResult.data.length > 0) {
      onImport(importResult.data);
      setShowImportModal(false);
      setImportResult(null);
    }
  };

  const handleCloseModal = () => {
    setShowImportModal(false);
    setImportResult(null);
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={() => setShowImportModal(true)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
      >
        <Upload className="w-4 h-4" />
        导入CSV
      </button>

      <button
        onClick={handleExport}
        disabled={grades.length === 0}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Download className="w-4 h-4" />
        导出CSV
      </button>

      {showImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={handleCloseModal}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg m-4">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                导入CSV数据
              </h2>
              <button
                onClick={handleCloseModal}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />
                <Upload className={`w-12 h-12 mx-auto mb-3 ${isDragging ? 'text-blue-500' : 'text-gray-400'}`} />
                <p className="text-gray-700 font-medium">
                  拖拽文件到此处，或点击选择文件
                </p>
                <p className="text-gray-400 text-sm mt-1">支持 .csv 格式文件</p>
              </div>

              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 font-medium mb-1">CSV文件格式要求：</p>
                <p className="text-xs text-gray-400">
                  必须包含以下列：studentName, courseName, usualScore, midtermScore, finalScore
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  成绩范围：0-100
                </p>
              </div>

              {importResult && (
                <div
                  className={`mt-4 p-4 rounded-lg ${importResult.isValid ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}
                >
                  <div className="flex items-start gap-2">
                    {importResult.isValid ? (
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      {importResult.isValid ? (
                        <>
                          <p className="font-medium text-green-800">
                            验证通过！共 {importResult.data.length} 条数据
                          </p>
                          <p className="text-sm text-green-600 mt-1">
                            点击确认导入按钮完成导入
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="font-medium text-red-800 mb-2">
                            验证失败，发现 {importResult.errors.length} 个问题：
                          </p>
                          <ul className="space-y-1">
                            {importResult.errors.slice(0, 5).map((error, index) => (
                              <li key={index} className="text-sm text-red-600">
                                • {error}
                              </li>
                            ))}
                            {importResult.errors.length > 5 && (
                              <li className="text-sm text-red-500">
                                ...还有 {importResult.errors.length - 5} 个问题
                              </li>
                            )}
                          </ul>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex gap-3">
              <button
                onClick={handleCloseModal}
                className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
              >
                取消
              </button>
              <button
                onClick={handleConfirmImport}
                disabled={!importResult?.isValid}
                className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                确认导入
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
