import { useCallback, useEffect, useState } from 'react';
import { useAppStore } from '../services/store';
import { supabase } from '../lib/supabase';
import type { User } from '../types';

export interface MentorMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface MentorSession {
  id?: string;
  type: 'daily' | 'weekly' | 'chat';
  messages: MentorMessage[];
  created_at?: string;
  updated_at?: string;
}

const API_ENDPOINT = 'https://api.anthropic.com/v1/messages';

export function useAIMentor() {
  const { user } = useAppStore();
  const [sessions, setSessions] = useState<MentorSession[]>([]);
  const [currentSession, setCurrentSession] = useState<MentorSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const fetchSessions = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('ai_mentor_logs')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;

      const sessionData: MentorSession[] = (data || []).map((log: any) => {
        const messages: MentorMessage[] = [
          { role: 'user', content: log.prompt },
          { role: 'assistant', content: log.response },
        ];
        return {
          id: log.id,
          type: log.type as 'daily' | 'weekly' | 'chat',
          messages,
          created_at: log.created_at,
        };
      });

      setSessions(sessionData);
    } catch (error) {
      console.error('Error fetching mentor sessions:', error);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  const buildContextPrompt = useCallback((userProfile: User, type: 'daily' | 'weekly') => {
    const baseContext = `Você é um mentor de excelência pessoal dedicado a ajudar ${userProfile.name} em sua jornada de transformação.

PERFIL DO USUÁRIO:
- Identidade Atual: ${userProfile.current_identity || 'Não preenchida'}
- Identidade Desejada: ${userProfile.future_identity || 'Não preenchida'}
- Áreas de Foco: ${userProfile.target_areas?.join(', ') || 'Não definidas'}

${userProfile.affirmations && userProfile.affirmations.length > 0 ? `AFIRMAÇÕES PODEROSAS:
${userProfile.affirmations.map((a) => `- ${a}`).join('\n')}` : ''}

${userProfile.manifesto ? `MANIFESTO PESSOAL:
${userProfile.manifesto}` : ''}

Forneça feedback genuíno, inspirador e acionável.`;

    if (type === 'daily') {
      return (
        baseContext +
        `\n\nProvidA um resumo das oportunidades de hoje, reflexões sobre o progresso pessoal e 3-5 ações recomendadas para manter o momentum.`
      );
    } else {
      return (
        baseContext +
        `\n\nForneça uma análise semanal completa: progresso alcançado, padrões identificados, áreas de crescimento e recomendações para a semana seguinte.`
      );
    }
  }, []);

  const generateResponse = useCallback(
    async (userMessage: string, sessionType: 'daily' | 'weekly' | 'chat') => {
      if (!user?.id) return null;

      try {
        setIsGenerating(true);

        const contextPrompt = buildContextPrompt(user, sessionType === 'chat' ? 'daily' : sessionType);

        const response = await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: 'claude-opus-4-1-20250805',
            max_tokens: 1024,
            system: contextPrompt,
            messages: [
              {
                role: 'user',
                content: userMessage,
              },
            ],
          }),
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error?.message || 'Failed to generate response');
        }

        const data = await response.json();
        const mentorResponse = data.content[0].text;

        // Save to database
        const { error: saveError } = await supabase.from('ai_mentor_logs').insert({
          user_id: user.id,
          type: sessionType,
          prompt: userMessage,
          response: mentorResponse,
          created_at: new Date().toISOString(),
        });

        if (saveError) throw saveError;

        return mentorResponse;
      } catch (error) {
        console.error('Error generating mentor response:', error);
        return null;
      } finally {
        setIsGenerating(false);
      }
    },
    [user?.id, buildContextPrompt]
  );

  const sendMessage = useCallback(
    async (content: string, sessionType: 'daily' | 'weekly' | 'chat' = 'chat') => {
      if (!content.trim()) return;

      // Add user message to current session
      const userMessage: MentorMessage = {
        role: 'user',
        content,
      };

      setCurrentSession((prev) => ({
        ...prev,
        type: sessionType,
        messages: [...(prev?.messages || []), userMessage],
      } as MentorSession));

      // Generate mentor response
      const response = await generateResponse(content, sessionType);

      if (response) {
        const assistantMessage: MentorMessage = {
          role: 'assistant',
          content: response,
        };

        setCurrentSession((prev) => ({
          ...prev,
          messages: [...(prev?.messages || []), assistantMessage],
        } as MentorSession));
      }
    },
    [generateResponse]
  );

  const getDailyInsight = useCallback(async () => {
    const insight = await generateResponse(
      'Me forneça um resumo breve das minhas oportunidades de hoje e 3 ações recomendadas.',
      'daily'
    );
    return insight;
  }, [generateResponse]);

  const getWeeklyAnalysis = useCallback(async () => {
    const analysis = await generateResponse(
      'Me forneça uma análise completa da minha semana: progresso, padrões e recomendações para próxima semana.',
      'weekly'
    );
    return analysis;
  }, [generateResponse]);

  const createNewSession = useCallback((type: 'daily' | 'weekly' | 'chat') => {
    const newSession: MentorSession = {
      type,
      messages: [],
      created_at: new Date().toISOString(),
    };
    setCurrentSession(newSession);
  }, []);

  return {
    sessions,
    currentSession,
    loading,
    isGenerating,
    sendMessage,
    getDailyInsight,
    getWeeklyAnalysis,
    createNewSession,
    refresh: fetchSessions,
  };
}
