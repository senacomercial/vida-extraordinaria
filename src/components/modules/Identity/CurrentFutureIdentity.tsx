import { motion } from 'framer-motion';
import { Card, CardContent } from '../../ui/Card';

interface CurrentFutureIdentityProps {
  currentIdentity: string;
  futureIdentity: string;
  onCurrentChange: (value: string) => void;
  onFutureChange: (value: string) => void;
}

export default function CurrentFutureIdentity({
  currentIdentity,
  futureIdentity,
  onCurrentChange,
  onFutureChange,
}: CurrentFutureIdentityProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Eu Atual */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card variant="elevated">
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl">👤</span>
              <div>
                <p className="text-sm text-gray-400">Você agora é</p>
                <h3 className="text-lg font-semibold text-gray-100">Eu Atual</h3>
              </div>
            </div>

            <textarea
              value={currentIdentity}
              onChange={(e) => onCurrentChange(e.target.value)}
              placeholder="Descreva quem você é neste momento. Suas características, hábitos, crenças limitantes..."
              className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all resize-none"
              rows={6}
            />

            <div className="text-xs text-gray-500">
              {currentIdentity.length} caracteres
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Eu Futuro */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card variant="elevated">
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl">✨</span>
              <div>
                <p className="text-sm text-gray-400">Você será</p>
                <h3 className="text-lg font-semibold text-gray-100">Eu Futuro</h3>
              </div>
            </div>

            <textarea
              value={futureIdentity}
              onChange={(e) => onFutureChange(e.target.value)}
              placeholder="Descreva quem você quer ser. Suas qualidades desejadas, crenças empoderadoras, o melhor de si..."
              className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-sm text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:bg-white/10 transition-all resize-none"
              rows={6}
            />

            <div className="text-xs text-gray-500">
              {futureIdentity.length} caracteres
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
