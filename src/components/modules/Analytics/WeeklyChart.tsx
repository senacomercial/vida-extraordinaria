import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/Card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { AnalyticsData } from '../../../hooks/useAnalytics';

interface WeeklyChartProps {
  data: AnalyticsData['weeklyData'];
}

export default function WeeklyChart({ data }: WeeklyChartProps) {
  const getBarColor = (percentage: number): string => {
    if (percentage === 0) return '#666666';
    if (percentage < 50) return '#EF4444';
    if (percentage < 100) return '#F59E0B';
    return '#22D3EE';
  };

  const maxValue = Math.max(...data.map((d) => d.target), 1);

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle>Esta Semana</CardTitle>
      </CardHeader>
      <CardContent>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full h-80"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <XAxis
                dataKey="day"
                stroke="#666666"
                style={{ fontSize: '12px', fill: '#A1A1AA' }}
              />
              <YAxis
                stroke="#666666"
                style={{ fontSize: '12px', fill: '#A1A1AA' }}
                domain={[0, maxValue]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0A0A0A',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  padding: '8px 12px',
                }}
                labelStyle={{ color: '#FAFAFA' }}
                formatter={(value, name) => {
                  if (name === 'completions') return [value, 'Completados'];
                  if (name === 'target') return [value, 'Meta'];
                  return value;
                }}
                cursor={{ fill: 'rgba(34, 211, 238, 0.1)' }}
              />
              <Bar dataKey="completions" radius={[8, 8, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getBarColor(entry.percentage)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Legend */}
        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/[0.06]">
          <div>
            <div className="text-sm text-gray-400">Meta Diária</div>
            <div className="text-lg font-bold text-cyan-400">{data[0]?.target || 0}</div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Concluída</div>
            <div className="text-lg font-bold text-green-400">
              {data.filter((d) => d.percentage === 100).length}/7
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Média</div>
            <div className="text-lg font-bold text-yellow-400">
              {(data.reduce((sum, d) => sum + d.completions, 0) / 7).toFixed(1)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
