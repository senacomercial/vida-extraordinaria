import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import StatCard from '../components/modules/Analytics/StatCard';
import Heatmap from '../components/modules/Analytics/Heatmap';
import WeeklyChart from '../components/modules/Analytics/WeeklyChart';
import { useHabits } from '../hooks/useHabits';
import { useAnalytics } from '../hooks/useAnalytics';

export default function Analytics() {
  const { habits, completions, loading } = useHabits();
  const analytics = useAnalytics(completions, habits.length);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Calculando estatísticas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8 pt-4">
          <h1 className="text-3xl font-bold text-gray-100 mb-2 font-display">Análise & Progresso</h1>
          <p className="text-gray-400">Visualize seu desenvolvimento em 90 dias</p>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8 md:grid-cols-4">
          <StatCard
            icon="🔥"
            label="Streak Atual"
            value={analytics.currentStreak}
            subtext="dias consecutivos"
            color="cyan"
          />
          <StatCard
            icon="🏆"
            label="Melhor Streak"
            value={analytics.longestStreak}
            subtext="na história"
            color="indigo"
          />
          <StatCard
            icon="✅"
            label="Este Mês"
            value={analytics.completionsThisMonth}
            subtext="hábitos completos"
            color="green"
          />
          <StatCard
            icon="📊"
            label="Consistência"
            value={`${analytics.consistencyPercentage}%`}
            subtext="da meta"
            color="yellow"
          />
        </div>

        {/* Weekly Chart */}
        <div className="mb-8">
          <WeeklyChart data={analytics.weeklyData} />
        </div>

        {/* Heatmap */}
        <div className="mb-8">
          <Heatmap data={analytics.heatmapData} />
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Completions */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-lg">Total de Completções</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-4xl font-bold text-cyan-400 font-display">
                {analytics.totalCompletions}
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Esta semana:</span>
                <span className="text-cyan-400 font-semibold">{analytics.completionsThisWeek}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Média/dia:</span>
                <span className="text-cyan-400 font-semibold">{analytics.averageCompletionsPerDay}</span>
              </div>
            </CardContent>
          </Card>

          {/* Best Day */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-lg">Melhor Dia da Semana</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-4xl font-bold text-green-400 font-display">
                {analytics.bestDay}
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Completados:</span>
                <span className="text-green-400 font-semibold">{analytics.bestDayCount}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Você é mais produtivo neste dia. Mantenha o ritmo!
              </p>
            </CardContent>
          </Card>

          {/* Progress Ring */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-lg">Progresso do Mês</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center">
                <div className="relative w-24 h-24">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="45"
                      stroke="#22D3EE"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 45}`}
                      initial={{ strokeDashoffset: `${2 * Math.PI * 45}` }}
                      animate={{
                        strokeDashoffset: `${2 * Math.PI * 45 * (1 - analytics.consistencyPercentage / 100)}`,
                      }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-cyan-400">
                        {analytics.consistencyPercentage}%
                      </div>
                      <div className="text-xs text-gray-500">do mês</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Insights */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>💡 Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {analytics.currentStreak > 0 && (
              <p className="text-sm text-cyan-400">
                ✨ <strong>Parabéns!</strong> Você está há {analytics.currentStreak} dias mantendo seus
                hábitos. Continue assim!
              </p>
            )}

            {analytics.currentStreak === 0 && (
              <p className="text-sm text-yellow-400">
                ⚠️ Você ainda não tem uma sequência ativa. Comece hoje e construa um novo momentum!
              </p>
            )}

            {analytics.consistencyPercentage >= 80 && (
              <p className="text-sm text-green-400">
                🎯 Sua consistência está excelente! {analytics.consistencyPercentage}% é uma marca
                impressionante.
              </p>
            )}

            {analytics.averageCompletionsPerDay > 5 && (
              <p className="text-sm text-indigo-400">
                💪 Você está completando em média {analytics.averageCompletionsPerDay} hábitos por dia. Você é
                dedicado!
              </p>
            )}

            {analytics.longestStreak > 30 && (
              <p className="text-sm text-purple-400">
                👑 Seu melhor streak foi de {analytics.longestStreak} dias. Você tem tudo para conseguir
                novamente!
              </p>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
