export interface Grade {
  id: string;
  studentName: string;
  courseName: string;
  usualScore: number;
  midtermScore: number;
  finalScore: number;
  totalScore: number;
}

export const calculateTotalScore = (
  usual: number,
  midterm: number,
  final: number
): number => {
  return Math.round(usual * 0.3 + midterm * 0.3 + final * 0.4);
};
