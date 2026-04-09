import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/Card';
import { getHeatmapColor } from '../../../lib/utils';
import type { AnalyticsData } from '../../../hooks/useAnalytics';

interface HeatmapProps {
  data: AnalyticsData['heatmapData'];
}

export default function Heatmap({ data }: HeatmapProps) {
  // Group data by weeks (7 days per row)
  const weeks = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const maxIntensity = 4;

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle>Atividade (90 dias)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Legend */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Menos</span>
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((intensity) => (
                <div
                  key={intensity}
                  className="w-3 h-3 rounded-sm"
                  style={{
                    backgroundColor:
                      intensity === 0
                        ? 'rgba(255, 255, 255, 0.05)'
                        : getHeatmapColor(intensity, maxIntensity),
                  }}
                />
              ))}
            </div>
            <span className="text-gray-400">Mais</span>
          </div>

          {/* Heatmap Grid */}
          <div className="space-y-1 overflow-x-auto">
            {weeks.map((week, weekIndex) => (
              <motion.div
                key={weekIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: weekIndex * 0.02 }}
                className="flex gap-1"
              >
                {week.map((day, dayIndex) => (
                  <motion.div
                    key={day.date}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      delay: (weekIndex * 7 + dayIndex) * 0.01,
                      duration: 0.3,
                    }}
                    className="group relative"
                  >
                    <div
                      className="w-4 h-4 rounded-sm transition-all hover:ring-2 hover:ring-cyan-400 cursor-pointer"
                      style={{
                        backgroundColor: getHeatmapColor(day.intensity, maxIntensity),
                      }}
                      title={`${day.date}: ${day.completions} hábitos`}
                    />

                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10 bg-dark-900 border border-white/[0.06] rounded-lg px-3 py-2 text-xs whitespace-nowrap text-gray-100 shadow-lg">
                      <div className="font-semibold">{day.date}</div>
                      <div className="text-gray-400">{day.completions} hábitos</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="pt-4 border-t border-white/[0.06] text-sm text-gray-400">
            <p>
              Cada quadrado representa um dia. A intensidade da cor indica quantos hábitos foram
              completados.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
