import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import MentorChat from '../components/modules/Mentor/MentorChat';
import { useAIMentor } from '../hooks/useAIMentor';
import { Sparkles, TrendingUp } from 'lucide-react';

export default function Mentor() {
  const {
    sessions,
    currentSession,
    loading,
    isGenerating,
    sendMessage,
    getDailyInsight,
    getWeeklyAnalysis,
    createNewSession,
  } = useAIMentor();
  const [sessionType, setSessionType] = useState<'daily' | 'weekly' | 'chat'>('chat');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  useEffect(() => {
    if (!currentSession) {
      createNewSession(sessionType);
    }
  }, [sessionType, currentSession, createNewSession]);

  const handleDailyInsight = async () => {
    setIsLoadingInsight(true);
    createNewSession('daily');
    const insight = await getDailyInsight();
    if (insight) {
      // The message is added automatically by getDailyInsight
    }
    setIsLoadingInsight(false);
  };

  const handleWeeklyAnalysis = async () => {
    setIsLoadingInsight(true);
    createNewSession('weekly');
    const analysis = await getWeeklyAnalysis();
    if (analysis) {
      // The message is added automatically by getWeeklyAnalysis
    }
    setIsLoadingInsight(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Carregando mentor...</p>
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
        className="max-w-3xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8 pt-4">
          <h1 className="text-3xl font-bold text-gray-100 mb-2 font-display flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-cyan-400" />
            Seu Mentor de Excelência
          </h1>
          <p className="text-gray-400">Orientação inteligente alimentada por Claude AI</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant={sessionType === 'daily' ? 'primary' : 'secondary'}
              onClick={() => {
                setSessionType('daily');
                createNewSession('daily');
              }}
              className="w-full flex flex-col items-center gap-2 py-4"
            >
              <span className="text-lg">🌅</span>
              <span className="text-sm">Insight Diário</span>
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant={sessionType === 'weekly' ? 'primary' : 'secondary'}
              onClick={() => {
                setSessionType('weekly');
                createNewSession('weekly');
              }}
              className="w-full flex flex-col items-center gap-2 py-4"
            >
              <span className="text-lg">📊</span>
              <span className="text-sm">Análise Semanal</span>
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant={sessionType === 'chat' ? 'primary' : 'secondary'}
              onClick={() => {
                setSessionType('chat');
                createNewSession('chat');
              }}
              className="w-full flex flex-col items-center gap-2 py-4"
            >
              <span className="text-lg">💬</span>
              <span className="text-sm">Chat Livre</span>
            </Button>
          </motion.div>
        </div>

        {/* Chat Interface */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mb-8"
        >
          <MentorChat
            session={currentSession || null}
            isGenerating={isGenerating || isLoadingInsight}
            onSendMessage={(msg) => sendMessage(msg, sessionType)}
            sessionType={sessionType}
          />
        </motion.div>

        {/* Pre-filled Insights */}
        {sessionType === 'daily' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mb-8"
          >
            <Button
              variant="secondary"
              onClick={handleDailyInsight}
              disabled={isLoadingInsight}
              className="w-full flex items-center justify-center gap-2"
            >
              {isLoadingInsight ? (
                <>
                  <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                  Gerando insight...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Gerar Insight Diário
                </>
              )}
            </Button>
          </motion.div>
        )}

        {sessionType === 'weekly' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mb-8"
          >
            <Button
              variant="secondary"
              onClick={handleWeeklyAnalysis}
              disabled={isLoadingInsight}
              className="w-full flex items-center justify-center gap-2"
            >
              {isLoadingInsight ? (
                <>
                  <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                  Gerando análise...
                </>
              ) : (
                <>
                  <TrendingUp className="w-4 h-4" />
                  Gerar Análise Semanal
                </>
              )}
            </Button>
          </motion.div>
        )}

        {/* Recent Sessions */}
        {sessions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <h2 className="text-lg font-semibold text-gray-100 mb-4">📚 Sessões Anteriores</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {sessions.slice(0, 5).map((session, idx) => (
                <Card key={idx} variant="default">
                  <CardContent className="py-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-xs text-gray-500">
                          {session.created_at ? new Date(session.created_at).toLocaleDateString('pt-BR') : ''}
                        </p>
                        <p className="text-sm text-gray-300 line-clamp-2 mt-1">
                          {session.messages[0]?.content || 'Sessão anterior'}
                        </p>
                      </div>
                      <span className="text-xs bg-cyan-500/20 px-2 py-1 rounded whitespace-nowrap ml-2">
                        {session.type}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="mt-8"
        >
          <Card variant="elevated">
            <CardContent className="py-6 space-y-3">
              <p className="text-sm text-gray-300 leading-relaxed">
                <span className="font-semibold text-cyan-400">✨ Seu Mentor Pessoal:</span> Claude AI
                está aqui para fornecer orientação inteligente e personalizada com base em sua
                identidade, afirmações e contexto pessoal.
              </p>
              <ul className="text-xs text-gray-400 space-y-1 ml-4">
                <li>• 🌅 <strong>Insight Diário:</strong> Oportunidades e ações para hoje</li>
                <li>• 📊 <strong>Análise Semanal:</strong> Progresso, padrões e recomendações</li>
                <li>• 💬 <strong>Chat Livre:</strong> Faça qualquer pergunta que desejar</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
