import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';

interface ChartsSectionProps {
  courseAverages: { courseName: string; average: number }[];
  scoreDistribution: { range: string; count: number }[];
}

const COLORS = [
  '#ef4444',
  '#f59e0b',
  '#10b981',
  '#3b82f6',
  '#8b5cf6',
];

const RANGE_LABELS: Record<string, string> = {
  '0-59': '不及格 (0-59)',
  '60-69': '及格 (60-69)',
  '70-79': '良好 (70-79)',
  '80-89': '良好 (80-89)',
  '90-100': '优秀 (90-100)',
};

export const ChartsSection = ({
  courseAverages,
  scoreDistribution,
}: ChartsSectionProps) => {
  const hasData =
    courseAverages.length > 0 ||
    scoreDistribution.some((d) => d.count > 0);

  if (!hasData) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">暂无统计数据</h3>
          <p className="text-gray-400 text-sm">请先添加成绩记录以查看统计图表</p>
        </div>
      </div>
    );
  }

  const totalCount = scoreDistribution.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-gray-800">各课程平均分统计</h2>
          </div>
          <span className="text-xs text-gray-400">
            共 {courseAverages.length} 门课程
          </span>
        </div>
        <div className="p-6">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={courseAverages}
                margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="courseName"
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickCount={6}
                />
                <Tooltip
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                    padding: '12px 16px',
                  }}
                  formatter={(value) => [`${typeof value === 'number' ? value : 0}分`, '平均分']}
                  labelStyle={{
                    color: '#374151',
                    fontWeight: 600,
                    marginBottom: '4px',
                  }}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  formatter={() => '平均分'}
                />
                <Bar
                  dataKey="average"
                  name="平均分"
                  fill="url(#colorGradient)"
                  radius={[6, 6, 0, 0]}
                  barSize={40}
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.8} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <div className="flex items-center gap-2">
            <PieChartIcon className="w-5 h-5 text-purple-600" />
            <h2 className="text-base font-bold text-gray-800">总评分数段分布</h2>
          </div>
          <span className="text-xs text-gray-400">
            共 {totalCount} 人
          </span>
        </div>
        <div className="p-6">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={scoreDistribution.filter((d) => d.count > 0)}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="count"
                  nameKey="range"
                >
                  {scoreDistribution.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                    padding: '12px 16px',
                  }}
                  formatter={(value, _name, props) => {
                    const payload = props as { payload?: { range?: string } };
                    const range = payload?.payload?.range || '';
                    const numValue = typeof value === 'number' ? value : 0;
                    const percent = totalCount > 0 ? (numValue / totalCount) * 100 : 0;
                    return [`${numValue}人 (${percent.toFixed(1)}%)`, RANGE_LABELS[range] || range];
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="px-6 pb-6">
          <div className="grid grid-cols-2 gap-2">
            {scoreDistribution.map((item, index) => (
              <div
                key={item.range}
                className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-600 truncate">
                    {RANGE_LABELS[item.range] || item.range}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-gray-800">
                    {item.count}人
                  </p>
                  <p className="text-xs text-gray-400">
                    {totalCount > 0 ? ((item.count / totalCount) * 100).toFixed(1) : 0}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
