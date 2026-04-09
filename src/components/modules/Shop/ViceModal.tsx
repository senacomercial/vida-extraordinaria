import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import type { Vice } from '../../../types';

interface ViceModalProps {
  isOpen: boolean;
  vice?: Vice | null;
  onClose: () => void;
  onSave: (viceData: any) => Promise<void>;
  isLoading?: boolean;
}

export default function ViceModal({
  isOpen,
  vice,
  onClose,
  onSave,
  isLoading = false,
}: ViceModalProps) {
  const [formData, setFormData] = useState({
    name: vice?.name || '',
    coins_cost: vice?.coins_cost || 10,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório';
    if (formData.coins_cost < 1) newErrors.coins_cost = 'Mínimo 1 moeda';
    if (formData.coins_cost > 1000) newErrors.coins_cost = 'Máximo 1000 moedas';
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
        id: vice?.id,
      });
      onClose();
    } catch (error) {
      console.error('Error saving vice:', error);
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
            <CardTitle>{vice ? 'Editar Vício' : 'Novo Vício'}</CardTitle>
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
                label="Nome do Vício"
                placeholder="Ex: Comer junk food"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                error={errors.name}
                required
              />

              <Input
                label="Custo em Moedas (ao consumir)"
                type="number"
                min="1"
                max="1000"
                value={formData.coins_cost}
                onChange={(e) =>
                  setFormData({ ...formData, coins_cost: parseInt(e.target.value) || 10 })
                }
                error={errors.coins_cost}
                hint="Moedas perdidas quando consumir este vício"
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
                  {vice ? 'Atualizar' : 'Criar'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
