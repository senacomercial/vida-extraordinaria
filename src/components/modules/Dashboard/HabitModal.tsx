import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input, Select } from '../../ui/Input';
import type { Habit, RitualBlock } from '../../../types';
import { RITUAL_BLOCKS, HABIT_TYPES } from '../../../lib/constants';

interface HabitModalProps {
  isOpen: boolean;
  habit?: Habit | null;
  onClose: () => void;
  onSave: (habitData: any) => Promise<void>;
  isLoading?: boolean;
}

const RITUAL_OPTIONS = Object.entries(RITUAL_BLOCKS).map(([key, value]) => ({
  value: key,
  label: value.label,
}));

const HABIT_TYPE_OPTIONS = Object.entries(HABIT_TYPES).map(([key, value]) => ({
  value: key,
  label: value.label,
}));

const CATEGORIES = [
  { value: 'saude', label: '💪 Saúde' },
  { value: 'mente', label: '🧠 Mente' },
  { value: 'produtividade', label: '📊 Produtividade' },
  { value: 'aprendizado', label: '📚 Aprendizado' },
  { value: 'espiritualidade', label: '✨ Espiritualidade' },
  { value: 'relacionamentos', label: '👥 Relacionamentos' },
];

export default function HabitModal({
  isOpen,
  habit,
  onClose,
  onSave,
  isLoading = false,
}: HabitModalProps) {
  const [formData, setFormData] = useState({
    name: habit?.name || '',
    category: habit?.category || 'saude',
    ritual_block: habit?.ritual_block || ('morning' as RitualBlock),
    coins_reward: habit?.coins_reward || 10,
    type: habit?.type || 'standard',
    icon: habit?.icon || 'CheckCircle2',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório';
    if (formData.coins_reward < 1) newErrors.coins_reward = 'Mínimo 1 moeda';
    if (formData.coins_reward > 1000) newErrors.coins_reward = 'Máximo 1000 moedas';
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
        id: habit?.id,
      });
      onClose();
    } catch (error) {
      console.error('Error saving habit:', error);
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
        <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
          <CardHeader className="flex-row items-center justify-between sticky top-0 bg-dark-950 border-b border-white/[0.06]">
            <CardTitle>{habit ? 'Editar Hábito' : 'Novo Hábito'}</CardTitle>
            <button
              onClick={onClose}
              className="p-1 hover:bg-white/[0.05] rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </CardHeader>

          <CardContent className="space-y-4 pt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <Input
                label="Nome do Hábito"
                placeholder="Ex: Meditação matinal"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                error={errors.name}
                required
              />

              {/* Category */}
              <Select
                label="Categoria"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                options={CATEGORIES}
              />

              {/* Ritual Block */}
              <Select
                label="Período do Dia"
                value={formData.ritual_block}
                onChange={(e) =>
                  setFormData({ ...formData, ritual_block: e.target.value as RitualBlock })
                }
                options={RITUAL_OPTIONS}
              />

              {/* Type */}
              <Select
                label="Tipo de Hábito"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                options={HABIT_TYPE_OPTIONS}
              />

              {/* Coins Reward */}
              <Input
                label="Moedas de Recompensa"
                type="number"
                min="1"
                max="1000"
                value={formData.coins_reward}
                onChange={(e) =>
                  setFormData({ ...formData, coins_reward: parseInt(e.target.value) || 10 })
                }
                error={errors.coins_reward}
                hint="Valor base (será multiplicado por streak)"
              />

              {/* Actions */}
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
                  {habit ? 'Atualizar' : 'Criar'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
