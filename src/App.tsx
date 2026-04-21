import { useState, useMemo } from 'react';
import { useGrades } from './hooks/useGrades';
import { FilterBar } from './components/FilterBar';
import { GradeTable } from './components/GradeTable';
import { ChartsSection } from './components/ChartsSection';
import { StudentDetailModal } from './components/StudentDetailModal';
import './App.css';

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
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const courseNames = getCourseNames();
  const courseAverages = getCourseAverages();
  const scoreDistribution = getScoreDistribution();

  const filteredGrades = useMemo(() => {
    return grades.filter((grade) => {
      const matchCourse =
        !selectedCourse || grade.courseName === selectedCourse;
      const matchSearch =
        !searchKeyword ||
        grade.studentName
          .toLowerCase()
          .includes(searchKeyword.toLowerCase());
      return matchCourse && matchSearch;
    });
  }, [grades, selectedCourse, searchKeyword]);

  const selectedStudentGrades = selectedStudent
    ? getGradesByStudent(selectedStudent)
    : [];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-6 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold">课程成绩分析仪表盘</h1>
          <p className="mt-2 text-blue-100">
            支持成绩录入、自动计算、数据筛选和可视化统计
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-500 mb-1">总记录数</p>
            <p className="text-2xl font-bold text-gray-800">{grades.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-500 mb-1">课程数量</p>
            <p className="text-2xl font-bold text-blue-600">{courseNames.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-500 mb-1">平均分</p>
            <p className="text-2xl font-bold text-green-600">
              {grades.length > 0
                ? Math.round(
                    grades.reduce((sum, g) => sum + g.totalScore, 0) /
                      grades.length
                  )
                : '-'}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <p className="text-sm text-gray-500 mb-1">及格率</p>
            <p className="text-2xl font-bold text-purple-600">
              {grades.length > 0
                ? Math.round(
                    (grades.filter((g) => g.totalScore >= 60).length /
                      grades.length) *
                      100
                  )
                : 0}
              %
            </p>
          </div>
        </div>

        <FilterBar
          courseNames={courseNames}
          selectedCourse={selectedCourse}
          searchKeyword={searchKeyword}
          onCourseChange={setSelectedCourse}
          onSearchChange={setSearchKeyword}
        />

        <GradeTable
          grades={filteredGrades}
          onAdd={addGrade}
          onUpdate={updateGrade}
          onDelete={deleteGrade}
          onViewDetail={setSelectedStudent}
        />

        <ChartsSection
          courseAverages={courseAverages}
          scoreDistribution={scoreDistribution}
        />
      </main>

      <footer className="bg-gray-800 text-gray-400 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm">
            课程成绩分析仪表盘 - 数据自动保存至本地存储
          </p>
          <p className="text-xs mt-1">
            计算规则：平时成绩 30% + 期中成绩 30% + 期末成绩 40%
          </p>
        </div>
      </footer>

      <StudentDetailModal
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
        studentName={selectedStudent || ''}
        grades={selectedStudentGrades}
      />
    </div>
  );
}

export default App;
