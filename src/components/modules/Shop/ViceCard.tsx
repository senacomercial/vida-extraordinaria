import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { Card, CardContent } from '../../ui/Card';
import { Button } from '../../ui/Button';
import type { Vice } from '../../../types';
import { Trash2, Edit2 } from 'lucide-react';

interface ViceCardProps {
  vice: Vice;
  abstinenceStreak?: number;
  totalConsumptions?: number;
  onConsume: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isLoading?: boolean;
}

export default function ViceCard({
  vice,
  abstinenceStreak = 0,
  totalConsumptions = 0,
  onConsume,
  onEdit,
  onDelete,
  isLoading = false,
}: ViceCardProps) {
  const Icon = (LucideIcons as any)[vice.icon] || LucideIcons.AlertCircle;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
    >
      <Card variant="default" padding="md" className="border-red-500/20 hover:border-red-500/40">
        <CardContent className="space-y-4">
          {/* Icon & Name */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3 flex-1">
              <div className="p-3 rounded-lg bg-red-500/10">
                <Icon size={24} className="text-red-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-100 truncate">{vice.name}</h4>
                <p className="text-xs text-red-400 mt-1">⚠️ Vício a evitar</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-white/[0.02] rounded-lg p-2">
              <div className="text-lg font-bold text-green-400">{abstinenceStreak}</div>
              <div className="text-xs text-gray-500">Dias livre</div>
            </div>
            <div className="bg-white/[0.02] rounded-lg p-2">
              <div className="text-lg font-bold text-red-400">{totalConsumptions}</div>
              <div className="text-xs text-gray-500">Consumido</div>
            </div>
            <div className="bg-white/[0.02] rounded-lg p-2">
              <div className="text-lg font-bold text-yellow-400">-{vice.coins_cost}</div>
              <div className="text-xs text-gray-500">Moedas</div>
            </div>
          </div>

          {/* Warning */}
          {totalConsumptions === 0 && abstinenceStreak > 0 && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-center">
              <p className="text-sm font-semibold text-green-400">🎉 Mantendo a abstinência!</p>
            </div>
          )}

          {abstinenceStreak === 0 && totalConsumptions > 0 && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-center">
              <p className="text-sm text-red-400">⚠️ Resete o contador volte aos dias livres</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2 pt-2">
            <Button
              variant="danger"
              size="sm"
              fullWidth
              onClick={onConsume}
              disabled={isLoading}
              loading={isLoading}
            >
              Registrar Consumo
            </Button>

            <div className="flex gap-2">
              <button
                onClick={onEdit}
                className="flex-1 p-2 hover:bg-white/[0.05] rounded-lg transition-colors text-sm text-gray-400 hover:text-gray-300"
              >
                <Edit2 size={16} className="mx-auto" />
              </button>
              <button
                onClick={onDelete}
                className="flex-1 p-2 hover:bg-red-500/10 rounded-lg transition-colors text-sm text-red-400"
              >
                <Trash2 size={16} className="mx-auto" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
