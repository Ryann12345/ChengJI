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
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 flex flex-col min-h-[120px]">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
            {title}
          </p>
          <p className={`text-2xl font-bold ${valueColor} leading-none`}>
            {value}
          </p>
        </div>
        <div className={`${iconBgColor} p-2.5 rounded-lg text-white shadow-sm flex-shrink-0 ml-4`}>
          {icon}
        </div>
      </div>
      {subtitle && (
        <p className="text-xs text-gray-400 mt-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      {trend && (
        <div className={`flex items-center gap-1 mt-auto pt-2 text-xs font-medium ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
          <span className="flex items-center gap-0.5">
            <span>{trend.isPositive ? '↑' : '↓'}</span>
            <span>{Math.abs(trend.value)}%</span>
          </span>
          <span className="text-gray-400 font-normal">较上周</span>
        </div>
      )}
    </div>
  );
};
