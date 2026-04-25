import { useState, useMemo, useCallback } from 'react';
import { useGrades } from './hooks/useGrades';
import {
  StatsCard,
  FilterBar,
  GradeTable,
  ChartsSection,
  StudentDetailModal,
  AddEditModal,
  CSVImportExport,
  type ScoreFilter,
} from './components';
import {
  FileText,
  BookOpen,
  TrendingUp,
  Award,
} from 'lucide-react';
import type { Grade } from './types';
import './App.css';

const CONTENT_CONTAINER = 'max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 w-full';

function App() {
  const {
    grades,
    addGrade,
    updateGrade,
    deleteGrade,
    getCourseNames,
    getGradesByStudent,
    getCourseAverages,
    getScoreDistribution,
  } = useGrades();

  const [selectedCourse, setSelectedCourse] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [scoreFilter, setScoreFilter] = useState<ScoreFilter>('all');
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [editingGrade, setEditingGrade] = useState<Grade | null>(null);

  const courseNames = getCourseNames();
  const courseAverages = getCourseAverages();
  const scoreDistribution = getScoreDistribution();

  const overallAverage = useMemo(() => {
    if (grades.length === 0) return 0;
    return Math.round(
      grades.reduce((sum, g) => sum + g.totalScore, 0) / grades.length
    );
  }, [grades]);

  const passRate = useMemo(() => {
    if (grades.length === 0) return 0;
    return Math.round(
      (grades.filter((g) => g.totalScore >= 60).length / grades.length) * 100
    );
  }, [grades]);

  const filteredGrades = useMemo(() => {
    return grades.filter((grade) => {
      const matchCourse =
        !selectedCourse || grade.courseName === selectedCourse;
      const matchSearch =
        !searchKeyword ||
        grade.studentName
          .toLowerCase()
          .includes(searchKeyword.toLowerCase());

      let matchScore = true;
      switch (scoreFilter) {
        case 'excellent':
          matchScore = grade.totalScore >= 90;
          break;
        case 'good':
          matchScore = grade.totalScore >= 80 && grade.totalScore < 90;
          break;
        case 'pass':
          matchScore = grade.totalScore >= 60 && grade.totalScore < 80;
          break;
        case 'fail':
          matchScore = grade.totalScore < 60;
          break;
      }

      return matchCourse && matchSearch && matchScore;
    });
  }, [grades, selectedCourse, searchKeyword, scoreFilter]);

  const selectedStudentGrades = selectedStudent
    ? getGradesByStudent(selectedStudent)
    : [];

  const handleResetFilters = useCallback(() => {
    setSelectedCourse('');
    setSearchKeyword('');
    setScoreFilter('all');
  }, []);

  const handleAddClick = useCallback(() => {
    setEditingGrade(null);
    setShowAddEditModal(true);
  }, []);

  const handleEditClick = useCallback((grade: Grade) => {
    setEditingGrade(grade);
    setShowAddEditModal(true);
  }, []);

  const handleSaveGrade = useCallback(
    (gradeData: Omit<Grade, 'id' | 'totalScore'>) => {
      if (editingGrade) {
        updateGrade(editingGrade.id, gradeData);
      } else {
        addGrade(gradeData);
      }
      setShowAddEditModal(false);
      setEditingGrade(null);
    },
    [editingGrade, addGrade, updateGrade]
  );

  const handleImport = useCallback(
    (importedGrades: Omit<Grade, 'id' | 'totalScore'>[]) => {
      importedGrades.forEach((grade) => addGrade(grade));
    },
    [addGrade]
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col w-full">
      <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white shadow-lg w-full">
        <div className={CONTENT_CONTAINER}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-5 gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-extrabold tracking-tight">
                课程成绩分析仪表盘
              </h1>
              <p className="mt-1.5 text-blue-100 text-sm md:text-base">
                支持成绩录入、自动计算、数据筛选和可视化统计 · 数据自动保存至本地存储
              </p>
            </div>
            <div className="flex-shrink-0">
              <CSVImportExport grades={grades} onImport={handleImport} />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className={CONTENT_CONTAINER}>
          <div className="space-y-6 py-6 w-full">
            <section className="w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                <StatsCard
                  icon={<FileText className="w-5 h-5" />}
                  title="总记录数"
                  value={grades.length}
                  subtitle={`${courseNames.length} 门课程 · ${new Set(grades.map((g) => g.studentName)).size} 名学生`}
                  iconBgColor="bg-blue-500"
                  valueColor="text-gray-900"
                />
                <StatsCard
                  icon={<BookOpen className="w-5 h-5" />}
                  title="课程数量"
                  value={courseNames.length}
                  subtitle={courseNames.length > 0 ? `涵盖 ${courseNames.length} 个学科` : '暂无课程数据'}
                  iconBgColor="bg-emerald-500"
                  valueColor="text-emerald-600"
                />
                <StatsCard
                  icon={<TrendingUp className="w-5 h-5" />}
                  title="整体平均分"
                  value={grades.length > 0 ? overallAverage : '-'}
                  subtitle={grades.length > 0 ? '基于所有课程总评计算' : '暂无成绩数据'}
                  iconBgColor="bg-amber-500"
                  valueColor="text-amber-600"
                />
                <StatsCard
                  icon={<Award className="w-5 h-5" />}
                  title="及格率"
                  value={`${passRate}%`}
                  subtitle={grades.length > 0 ? `${grades.filter((g) => g.totalScore >= 60).length} 人及格 / ${grades.length} 人` : '暂无成绩数据'}
                  iconBgColor={passRate >= 80 ? 'bg-green-500' : passRate >= 60 ? 'bg-yellow-500' : 'bg-red-500'}
                  valueColor={passRate >= 80 ? 'text-green-600' : passRate >= 60 ? 'text-yellow-600' : 'text-red-600'}
                />
              </div>
            </section>

            <FilterBar
              courseNames={courseNames}
              selectedCourse={selectedCourse}
              searchKeyword={searchKeyword}
              scoreFilter={scoreFilter}
              onCourseChange={setSelectedCourse}
              onSearchChange={setSearchKeyword}
              onScoreFilterChange={setScoreFilter}
              onReset={handleResetFilters}
              filteredCount={filteredGrades.length}
              totalCount={grades.length}
            />

            <GradeTable
              grades={filteredGrades}
              onDelete={deleteGrade}
              onViewDetail={setSelectedStudent}
              onAddClick={handleAddClick}
              onEditClick={handleEditClick}
            />

            <ChartsSection
              courseAverages={courseAverages}
              scoreDistribution={scoreDistribution}
            />
          </div>
        </div>
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 py-4 mt-auto w-full">
        <div className={CONTENT_CONTAINER}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p className="text-xs text-gray-400">
              课程成绩分析仪表盘 · 数据自动保存至本地存储
            </p>
            <p className="text-xs text-gray-400">
              计算规则：平时成绩 30% + 期中成绩 30% + 期末成绩 40%
            </p>
          </div>
        </div>
      </footer>

      <StudentDetailModal
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
        studentName={selectedStudent || ''}
        grades={selectedStudentGrades}
        overallAverage={overallAverage}
      />

      <AddEditModal
        isOpen={showAddEditModal}
        onClose={() => {
          setShowAddEditModal(false);
          setEditingGrade(null);
        }}
        onSave={handleSaveGrade}
        editGrade={editingGrade}
      />
    </div>
  );
}

export default App;
