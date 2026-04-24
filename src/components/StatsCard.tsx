import type { ReactNode } from 'react';

interface StatsCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  subtitle?: string;
  iconBgColor?: string;
  valueColor?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export const StatsCard = ({
  icon,
  title,
  value,
  subtitle,
  iconBgColor = 'bg-blue-500',
  valueColor = 'text-gray-900',
  trend,
}: StatsCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            {title}
          </p>
          <p className={`text-3xl font-extrabold ${valueColor} leading-tight`}>
            {value}
          </p>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-2 line-clamp-2">
              {subtitle}
            </p>
          )}
          {trend && (
            <div className={`flex items-center gap-1.5 mt-3 text-sm font-semibold ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              <span className="flex items-center gap-0.5">
                <span>{trend.isPositive ? '↑' : '↓'}</span>
                <span>{Math.abs(trend.value)}%</span>
              </span>
              <span className="text-gray-400 font-normal">较上周</span>
            </div>
          )}
        </div>
        <div className={`${iconBgColor} p-4 rounded-xl text-white shadow-md flex-shrink-0`}>
          {icon}
        </div>
      </div>
    </div>
  );
};
