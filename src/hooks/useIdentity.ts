import { useCallback, useEffect, useState } from 'react';
import { useAppStore } from '../services/store';
import { supabase } from '../lib/supabase';
import type { User } from '../types';

export interface IdentityData {
  current_identity: string;
  future_identity: string;
  affirmations: string[];
  manifesto: string;
}

export function useIdentity() {
  const { user, setUser } = useAppStore();
  const [identity, setIdentity] = useState<IdentityData>({
    current_identity: '',
    future_identity: '',
    affirmations: [],
    manifesto: '',
  });
  const [loading, setLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const fetchIdentity = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('users')
        .select('current_identity, future_identity, affirmations, manifesto')
        .eq('id', user.id)
        .single();

      if (error) throw error;

      setIdentity({
        current_identity: data?.current_identity || '',
        future_identity: data?.future_identity || '',
        affirmations: data?.affirmations || [],
        manifesto: data?.manifesto || '',
      });
    } catch (error) {
      console.error('Error fetching identity:', error);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchIdentity();
  }, [fetchIdentity]);

  const saveIdentity = useCallback(
    async (
      currentIdentity: string,
      futureIdentity: string,
      affirmations: string[],
      manifesto: string
    ) => {
      if (!user?.id) return;

      try {
        setIsSaving(true);

        const { error } = await supabase
          .from('users')
          .update({
            current_identity: currentIdentity,
            future_identity: futureIdentity,
            affirmations: affirmations.filter((a) => a.trim().length > 0),
            manifesto,
            updated_at: new Date().toISOString(),
          })
          .eq('id', user.id);

        if (error) throw error;

        setIdentity({
          current_identity: currentIdentity,
          future_identity: futureIdentity,
          affirmations: affirmations.filter((a) => a.trim().length > 0),
          manifesto,
        });

        // Update store user
        const updatedUser: User = {
          ...user,
          current_identity: currentIdentity,
          future_identity: futureIdentity,
          affirmations: affirmations.filter((a) => a.trim().length > 0),
          manifesto,
        };
        setUser(updatedUser);
      } catch (error) {
        console.error('Error saving identity:', error);
      } finally {
        setIsSaving(false);
      }
    },
    [user, setUser]
  );

  const addAffirmation = useCallback(
    async (affirmation: string) => {
      const updated = [...identity.affirmations, affirmation];
      await saveIdentity(
        identity.current_identity,
        identity.future_identity,
        updated,
        identity.manifesto
      );
    },
    [identity, saveIdentity]
  );

  const removeAffirmation = useCallback(
    async (index: number) => {
      const updated = identity.affirmations.filter((_, i) => i !== index);
      await saveIdentity(
        identity.current_identity,
        identity.future_identity,
        updated,
        identity.manifesto
      );
    },
    [identity, saveIdentity]
  );

  const speakText = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;

      window.speechSynthesis.speak(utterance);
    }
  }, []);

  return {
    identity,
    loading,
    isSaving,
    saveIdentity,
    addAffirmation,
    removeAffirmation,
    speakText,
  };
}
