import { motion } from 'framer-motion';
import { Card, CardContent } from '../../ui/Card';

interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  subtext?: string;
  color?: 'cyan' | 'indigo' | 'green' | 'yellow' | 'red';
  trend?: {
    direction: 'up' | 'down' | 'neutral';
    percent: number;
  };
}

const colorMap = {
  cyan: 'text-cyan-400',
  indigo: 'text-indigo-400',
  green: 'text-green-400',
  yellow: 'text-yellow-400',
  red: 'text-red-400',
};

export default function StatCard({
  icon,
  label,
  value,
  subtext,
  color = 'cyan',
  trend,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card variant="default" padding="md">
        <CardContent className="space-y-3">
          {/* Icon & Label */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-400">{label}</p>
            </div>
            <div className="text-2xl">{icon}</div>
          </div>

          {/* Value */}
          <motion.div
            key={value}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={`text-3xl font-bold font-display ${colorMap[color]}`}
          >
            {value}
          </motion.div>

          {/* Subtext & Trend */}
          <div className="flex items-center justify-between">
            {subtext && <p className="text-xs text-gray-500">{subtext}</p>}
            {trend && (
              <div
                className={`text-xs font-semibold ${
                  trend.direction === 'up'
                    ? 'text-green-400'
                    : trend.direction === 'down'
                      ? 'text-red-400'
                      : 'text-gray-400'
                }`}
              >
                {trend.direction === 'up' && '↑'}
                {trend.direction === 'down' && '↓'}
                {trend.direction === 'neutral' && '→'} {trend.percent}%
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
