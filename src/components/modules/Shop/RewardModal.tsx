import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input, Textarea } from '../../ui/Input';
import type { Reward } from '../../../types';

interface RewardModalProps {
  isOpen: boolean;
  reward?: Reward | null;
  onClose: () => void;
  onSave: (rewardData: any) => Promise<void>;
  isLoading?: boolean;
}


export default function RewardModal({
  isOpen,
  reward,
  onClose,
  onSave,
  isLoading = false,
}: RewardModalProps) {
  const [formData, setFormData] = useState({
    name: reward?.name || '',
    category: reward?.category || 'experience',
    coins_cost: reward?.coins_cost || 100,
    description: reward?.description || '',
    stock: reward?.stock || undefined,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório';
    if (formData.coins_cost < 1) newErrors.coins_cost = 'Mínimo 1 moeda';
    if (formData.coins_cost > 5000) newErrors.coins_cost = 'Máximo 5000 moedas';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await onSave({
        ...formData,
        id: reward?.id,
      });
      onClose();
    } catch (error) {
      console.error('Error saving reward:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <Card className="w-full max-w-md">
          <CardHeader className="flex-row items-center justify-between sticky top-0 bg-dark-950 border-b border-white/[0.06]">
            <CardTitle>{reward ? 'Editar Recompensa' : 'Nova Recompensa'}</CardTitle>
            <button
              onClick={onClose}
              className="p-1 hover:bg-white/[0.05] rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </CardHeader>

          <CardContent className="space-y-4 pt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Nome da Recompensa"
                placeholder="Ex: Jantar especial"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                error={errors.name}
                required
              />

              <Input
                label="Moedas Necessárias"
                type="number"
                min="1"
                max="5000"
                value={formData.coins_cost}
                onChange={(e) =>
                  setFormData({ ...formData, coins_cost: parseInt(e.target.value) || 100 })
                }
                error={errors.coins_cost}
              />

              <Textarea
                label="Descrição (opcional)"
                placeholder="Descreva a recompensa..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />

              <div className="flex gap-3 pt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  fullWidth
                  onClick={onClose}
                  disabled={isLoading}
                >
                  Cancelar
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  fullWidth
                  type="submit"
                  loading={isLoading}
                >
                  {reward ? 'Atualizar' : 'Criar'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
