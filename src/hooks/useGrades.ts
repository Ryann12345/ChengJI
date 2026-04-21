import { useState, useEffect, useCallback } from 'react';
import type { Grade } from '../types';
import { calculateTotalScore } from '../types';

const STORAGE_KEY = 'grade-dashboard-data';

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const useGrades = () => {
  const [grades, setGrades] = useState<Grade[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setGrades(JSON.parse(saved));
      } catch {
        setGrades([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(grades));
  }, [grades]);

  const addGrade = useCallback((grade: Omit<Grade, 'id' | 'totalScore'>) => {
    const newGrade: Grade = {
      ...grade,
      id: generateId(),
      totalScore: calculateTotalScore(
        grade.usualScore,
        grade.midtermScore,
        grade.finalScore
      ),
    };
    setGrades((prev) => [...prev, newGrade]);
  }, []);

  const updateGrade = useCallback(
    (id: string, updates: Partial<Omit<Grade, 'id' | 'totalScore'>>) => {
      setGrades((prev) =>
        prev.map((grade) => {
          if (grade.id === id) {
            const updated = { ...grade, ...updates };
            return {
              ...updated,
              totalScore: calculateTotalScore(
                updated.usualScore,
                updated.midtermScore,
                updated.finalScore
              ),
            };
          }
          return grade;
        })
      );
    },
    []
  );

  const deleteGrade = useCallback((id: string) => {
    setGrades((prev) => prev.filter((grade) => grade.id !== id));
  }, []);

  const getCourseNames = useCallback((): string[] => {
    const names = new Set(grades.map((g) => g.courseName));
    return Array.from(names).sort();
  }, [grades]);

  const getStudentNames = useCallback((): string[] => {
    const names = new Set(grades.map((g) => g.studentName));
    return Array.from(names).sort();
  }, [grades]);

  const getGradesByStudent = useCallback(
    (studentName: string): Grade[] => {
      return grades.filter((g) => g.studentName === studentName);
    },
    [grades]
  );

  const getCourseAverages = useCallback(
    (): { courseName: string; average: number }[] => {
      const courseMap = new Map<string, { total: number; count: number }>();

      grades.forEach((grade) => {
        const existing = courseMap.get(grade.courseName) || {
          total: 0,
          count: 0,
        };
        courseMap.set(grade.courseName, {
          total: existing.total + grade.totalScore,
          count: existing.count + 1,
        });
      });

      return Array.from(courseMap.entries())
        .map(([courseName, { total, count }]) => ({
          courseName,
          average: Math.round(total / count),
        }))
        .sort((a, b) => a.courseName.localeCompare(b.courseName));
    },
    [grades]
  );

  const getScoreDistribution = useCallback(
    (): { range: string; count: number }[] => {
      const ranges = [
        { range: '0-59', min: 0, max: 59, count: 0 },
        { range: '60-69', min: 60, max: 69, count: 0 },
        { range: '70-79', min: 70, max: 79, count: 0 },
        { range: '80-89', min: 80, max: 89, count: 0 },
        { range: '90-100', min: 90, max: 100, count: 0 },
      ];

      grades.forEach((grade) => {
        const range = ranges.find(
          (r) => grade.totalScore >= r.min && grade.totalScore <= r.max
        );
        if (range) range.count++;
      });

      return ranges.map(({ range, count }) => ({ range, count }));
    },
    [grades]
  );

  return {
    grades,
    setGrades,
    addGrade,
    updateGrade,
    deleteGrade,
    getCourseNames,
    getStudentNames,
    getGradesByStudent,
    getCourseAverages,
    getScoreDistribution,
  };
};
