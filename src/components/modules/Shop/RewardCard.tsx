import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { Card, CardContent } from '../../ui/Card';
import { Button } from '../../ui/Button';
import type { Reward } from '../../../types';
import { Trash2, Edit2 } from 'lucide-react';

interface RewardCardProps {
  reward: Reward;
  userCoins: number;
  onRedeem: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isLoading?: boolean;
}

export default function RewardCard({
  reward,
  userCoins,
  onRedeem,
  onEdit,
  onDelete,
  isLoading = false,
}: RewardCardProps) {
  const Icon = (LucideIcons as any)[reward.icon] || LucideIcons.Gift;
  const canAfford = userCoins >= reward.coins_cost;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        variant={canAfford ? 'interactive' : 'default'}
        padding="md"
        className={`transition-all ${!canAfford ? 'opacity-60' : ''}`}
      >
        <CardContent className="space-y-4">
          {/* Icon & Name */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3 flex-1">
              <div className={`p-3 rounded-lg ${canAfford ? 'bg-cyan-400/20' : 'bg-white/[0.05]'}`}>
                <Icon
                  size={24}
                  className={canAfford ? 'text-cyan-400' : 'text-gray-500'}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-100 truncate">{reward.name}</h4>
                <p className="text-xs text-gray-500 mt-1">{reward.category}</p>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="bg-white/[0.02] rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-yellow-400 font-display">
              {reward.coins_cost}
            </div>
            <div className="text-xs text-gray-500 mt-1">moedas</div>
          </div>

          {/* Description */}
          {reward.description && (
            <p className="text-sm text-gray-400">{reward.description}</p>
          )}

          {/* Stock */}
          {reward.stock && (
            <div className="text-xs text-gray-500">
              Estoque: <span className="font-semibold text-gray-300">{reward.stock}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2 pt-2">
            <Button
              variant={canAfford ? 'primary' : 'ghost'}
              size="sm"
              fullWidth
              onClick={onRedeem}
              disabled={!canAfford || isLoading}
              loading={isLoading}
            >
              {canAfford ? '💰 Resgatar' : 'Moedas insuficientes'}
            </Button>

            {reward.is_custom && (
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
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
