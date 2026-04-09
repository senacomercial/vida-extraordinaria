import { motion } from 'framer-motion';
import { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAdmin } from '../hooks/useAdmin';
import { Trash2, RotateCcw, Edit2 } from 'lucide-react';

export default function Admin() {
  const { stats, users, loading, isSaving, updateUserCoins, resetUserData, deleteUser, refresh } =
    useAdmin();
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editingCoins, setEditingCoins] = useState<number>(0);

  const handleSaveCoins = async (userId: string) => {
    await updateUserCoins(userId, editingCoins);
    setEditingUserId(null);
  };

  const handleEditClick = (userId: string, currentCoins: number) => {
    setEditingUserId(userId);
    setEditingCoins(currentCoins);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Carregando painel admin...</p>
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
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8 pt-4">
          <h1 className="text-3xl font-bold text-gray-100 mb-2 font-display">Painel Admin</h1>
          <p className="text-gray-400">Gerenciamento da plataforma e dos usuários</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Card variant="elevated">
              <CardContent className="py-4">
                <p className="text-xs text-gray-500">Usuários</p>
                <p className="text-2xl font-bold text-cyan-400">{stats.totalUsers}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card variant="elevated">
              <CardContent className="py-4">
                <p className="text-xs text-gray-500">Hábitos</p>
                <p className="text-2xl font-bold text-green-400">{stats.totalHabits}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card variant="elevated">
              <CardContent className="py-4">
                <p className="text-xs text-gray-500">Recompensas</p>
                <p className="text-2xl font-bold text-indigo-400">{stats.totalRewards}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card variant="elevated">
              <CardContent className="py-4">
                <p className="text-xs text-gray-500">Vícios</p>
                <p className="text-2xl font-bold text-yellow-400">{stats.totalVices}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card variant="elevated">
              <CardContent className="py-4">
                <p className="text-xs text-gray-500">Moedas Distribuídas</p>
                <p className="text-2xl font-bold text-yellow-500">{stats.totalCoinsAwarded}</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Users Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-100">👥 Gerenciar Usuários</h2>
            <Button variant="secondary" size="sm" onClick={refresh} disabled={isSaving}>
              Atualizar
            </Button>
          </div>

          <Card variant="elevated">
            <CardContent className="py-6">
              {users.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-2 px-4 text-gray-400">Email</th>
                        <th className="text-left py-2 px-4 text-gray-400">Nome</th>
                        <th className="text-left py-2 px-4 text-gray-400">Moedas</th>
                        <th className="text-left py-2 px-4 text-gray-400">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id} className="border-b border-white/5 hover:bg-white/5 transition-all">
                          <td className="py-3 px-4">
                            <p className="text-gray-300">{u.email}</p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="text-gray-300">{u.name}</p>
                          </td>
                          <td className="py-3 px-4">
                            {editingUserId === u.id ? (
                              <div className="flex gap-2">
                                <input
                                  type="number"
                                  value={editingCoins}
                                  onChange={(e) => setEditingCoins(parseInt(e.target.value))}
                                  className="w-20 bg-white/10 border border-white/20 rounded px-2 py-1 text-sm text-cyan-400"
                                />
                                <Button
                                  variant="primary"
                                  size="sm"
                                  onClick={() => handleSaveCoins(u.id)}
                                  disabled={isSaving}
                                >
                                  ✓
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setEditingUserId(null)}
                                >
                                  ✕
                                </Button>
                              </div>
                            ) : (
                              <p className="text-yellow-400 font-semibold">{u.coins_total}</p>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEditClick(u.id, u.coins_total)}
                                className="p-1 text-cyan-400 hover:bg-cyan-500/20 rounded transition-all"
                                disabled={isSaving}
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => resetUserData(u.id)}
                                className="p-1 text-orange-400 hover:bg-orange-500/20 rounded transition-all"
                                disabled={isSaving}
                              >
                                <RotateCcw className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => deleteUser(u.id)}
                                className="p-1 text-red-400 hover:bg-red-500/20 rounded transition-all"
                                disabled={isSaving}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-center text-gray-500 py-8">Nenhum usuário encontrado</p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="mt-8"
        >
          <Card variant="elevated">
            <CardContent className="py-6 space-y-3">
              <p className="text-sm text-gray-300 leading-relaxed">
                <span className="font-semibold text-cyan-400">⚙️ Funções do Admin:</span>
              </p>
              <ul className="text-xs text-gray-400 space-y-2 ml-4">
                <li>• <strong>Editar Moedas:</strong> Ajuste o saldo de moedas de qualquer usuário</li>
                <li>• <strong>Resetar Dados:</strong> Limpe todos os dados de hábitos e atividades do usuário</li>
                <li>• <strong>Excluir Usuário:</strong> Remova um usuário permanentemente do sistema</li>
                <li>• <strong>Estatísticas:</strong> Veja o resumo geral da plataforma</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
