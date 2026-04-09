import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import RewardCard from '../components/modules/Shop/RewardCard';
import ViceCard from '../components/modules/Shop/ViceCard';
import RewardModal from '../components/modules/Shop/RewardModal';
import ViceModal from '../components/modules/Shop/ViceModal';
import { useRewards } from '../hooks/useRewards';
import { useVices } from '../hooks/useVices';
import { useAppStore } from '../services/store';

type TabType = 'rewards' | 'vices';

export default function Shop() {
  const coins = useAppStore((state) => state.coins);
  const setCoins = useAppStore((state) => state.setCoins);
  const [activeTab, setActiveTab] = useState<TabType>('rewards');
  const [isRewardModalOpen, setIsRewardModalOpen] = useState(false);
  const [isViceModalOpen, setIsViceModalOpen] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);
  const [selectedVice, setSelectedVice] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmingReward, setConfirmingReward] = useState<any>(null);

  const { rewards, createReward, updateReward, deleteReward, redeemReward } = useRewards();
  const { vices, createVice, updateVice, deleteVice, logViceConsumption, getAbstinenceStreak } =
    useVices();

  // Reward Actions
  const handleAddReward = () => {
    setSelectedReward(null);
    setIsRewardModalOpen(true);
  };

  const handleEditReward = (reward: any) => {
    setSelectedReward(reward);
    setIsRewardModalOpen(true);
  };

  const handleSaveReward = async (rewardData: any) => {
    setIsSaving(true);
    try {
      if (rewardData.id) {
        await updateReward(rewardData.id, rewardData);
      } else {
        await createReward(rewardData);
      }
    } catch (error) {
      console.error('Error saving reward:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmRedeem = async (reward: any) => {
    setConfirmingReward(reward);
    setShowConfirm(true);
  };

  const handleRedeemReward = async () => {
    if (!confirmingReward) return;

    setIsSaving(true);
    try {
      await redeemReward(confirmingReward.id);
      setCoins(coins - confirmingReward.coins_cost);
      setShowConfirm(false);
      setConfirmingReward(null);
    } catch (error) {
      console.error('Error redeeming reward:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Vice Actions
  const handleAddVice = () => {
    setSelectedVice(null);
    setIsViceModalOpen(true);
  };

  const handleEditVice = (vice: any) => {
    setSelectedVice(vice);
    setIsViceModalOpen(true);
  };

  const handleSaveVice = async (viceData: any) => {
    setIsSaving(true);
    try {
      if (viceData.id) {
        await updateVice(viceData.id, viceData);
      } else {
        await createVice(viceData);
      }
    } catch (error) {
      console.error('Error saving vice:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogViceConsumption = async (viceId: string) => {
    setIsSaving(true);
    try {
      await logViceConsumption(viceId);
      const vice = vices.find((v) => v.id === viceId);
      if (vice) {
        setCoins(Math.max(0, coins - vice.coins_cost));
      }
    } catch (error) {
      console.error('Error logging vice:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8 pt-4">
          <h1 className="text-3xl font-bold text-gray-100 mb-2 font-display">Loja de Recompensas</h1>
          <p className="text-gray-400">Resgate suas moedas ou registre seus vícios</p>
        </div>

        {/* Coin Balance */}
        <Card variant="elevated" className="mb-8 text-center">
          <CardContent className="py-6">
            <div className="text-5xl mb-2">💰</div>
            <motion.div
              key={coins}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-4xl font-bold text-cyan-400 font-display"
            >
              {coins}
            </motion.div>
            <p className="text-gray-400 mt-2">Moedas disponíveis</p>
          </CardContent>
        </Card>

        {/* Tab Buttons */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('rewards')}
            className={`flex-1 py-3 px-4 rounded-premium font-semibold transition-all ${
              activeTab === 'rewards'
                ? 'bg-cyan-400 text-dark-950 shadow-glow'
                : 'bg-white/[0.05] text-gray-300 hover:bg-white/[0.08]'
            }`}
          >
            🎁 Recompensas
          </button>
          <button
            onClick={() => setActiveTab('vices')}
            className={`flex-1 py-3 px-4 rounded-premium font-semibold transition-all ${
              activeTab === 'vices'
                ? 'bg-red-500 text-white shadow-glow'
                : 'bg-white/[0.05] text-gray-300 hover:bg-white/[0.08]'
            }`}
          >
            ⚠️ Vícios
          </button>
        </div>

        {/* Rewards Tab */}
        <AnimatePresence mode="wait">
          {activeTab === 'rewards' && (
            <motion.div
              key="rewards"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Add Reward Button */}
              <Button
                variant="primary"
                fullWidth
                icon={<Plus size={20} />}
                onClick={handleAddReward}
              >
                Criar Nova Recompensa
              </Button>

              {/* Rewards Grid */}
              {rewards.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {rewards.map((reward) => (
                    <RewardCard
                      key={reward.id}
                      reward={reward}
                      userCoins={coins}
                      onRedeem={() => handleConfirmRedeem(reward)}
                      onEdit={() => handleEditReward(reward)}
                      onDelete={() => deleteReward(reward.id)}
                      isLoading={isSaving}
                    />
                  ))}
                </div>
              ) : (
                <Card variant="elevated" className="text-center py-12">
                  <p className="text-gray-400">Nenhuma recompensa criada ainda</p>
                </Card>
              )}
            </motion.div>
          )}

          {/* Vices Tab */}
          {activeTab === 'vices' && (
            <motion.div
              key="vices"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Add Vice Button */}
              <Button
                variant="secondary"
                fullWidth
                icon={<Plus size={20} />}
                onClick={handleAddVice}
              >
                Registrar Novo Vício
              </Button>

              {/* Vices Grid */}
              {vices.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {vices.map((vice) => (
                    <ViceCard
                      key={vice.id}
                      vice={vice}
                      abstinenceStreak={getAbstinenceStreak(vice.id)}
                      onConsume={() => handleLogViceConsumption(vice.id)}
                      onEdit={() => handleEditVice(vice)}
                      onDelete={() => deleteVice(vice.id)}
                      isLoading={isSaving}
                    />
                  ))}
                </div>
              ) : (
                <Card variant="elevated" className="text-center py-12">
                  <p className="text-gray-400">Nenhum vício registrado ainda</p>
                </Card>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reward Modal */}
        <RewardModal
          isOpen={isRewardModalOpen}
          reward={selectedReward}
          onClose={() => {
            setIsRewardModalOpen(false);
            setSelectedReward(null);
          }}
          onSave={handleSaveReward}
          isLoading={isSaving}
        />

        {/* Vice Modal */}
        <ViceModal
          isOpen={isViceModalOpen}
          vice={selectedVice}
          onClose={() => {
            setIsViceModalOpen(false);
            setSelectedVice(null);
          }}
          onSave={handleSaveVice}
          isLoading={isSaving}
        />

        {/* Confirmation Modal */}
        <AnimatePresence>
          {showConfirm && confirmingReward && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowConfirm(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Card className="w-full max-w-sm">
                  <CardHeader>
                    <CardTitle>Confirmar Resgate</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-300">
                      Deseja resgatar <strong>{confirmingReward.name}</strong>?
                    </p>
                    <p className="text-yellow-400 font-semibold">
                      Custo: {confirmingReward.coins_cost} moedas
                    </p>
                    <div className="flex gap-3">
                      <Button
                        variant="ghost"
                        fullWidth
                        onClick={() => setShowConfirm(false)}
                        disabled={isSaving}
                      >
                        Cancelar
                      </Button>
                      <Button
                        variant="primary"
                        fullWidth
                        onClick={handleRedeemReward}
                        loading={isSaving}
                      >
                        Confirmar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
