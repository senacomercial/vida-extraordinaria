import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth functions
export async function signUp(email: string, password: string, name: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name },
    },
  });
  if (error) throw error;
  return data;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

// User profile functions
export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();
  if (error) throw error;
  return data;
}

export async function createUserProfile(userId: string, profile: any) {
  const { data, error } = await supabase
    .from('users')
    .insert([{
      id: userId,
      email: profile.email,
      name: profile.name,
      current_identity: profile.current_identity || '',
      future_identity: profile.future_identity || '',
      target_areas: profile.target_areas || [],
      coins_total: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateUserProfile(userId: string, updates: any) {
  const { data, error } = await supabase
    .from('users')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// Habit functions
export async function createHabit(habitData: any) {
  const { data, error } = await supabase
    .from('habits')
    .insert([habitData])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getHabits(userId: string) {
  const { data, error } = await supabase
    .from('habits')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true)
    .order('ritual_block');
  if (error) throw error;
  return data;
}

export async function updateHabit(habitId: string, updates: any) {
  const { data, error } = await supabase
    .from('habits')
    .update(updates)
    .eq('id', habitId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteHabit(habitId: string) {
  const { error } = await supabase
    .from('habits')
    .update({ is_active: false })
    .eq('id', habitId);
  if (error) throw error;
}

// Habit completion functions
export async function logHabitCompletion(completionData: any) {
  const { data, error } = await supabase
    .from('habit_completions')
    .insert([completionData])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getHabitCompletions(habitId: string, days = 90) {
  const fromDate = new Date();
  fromDate.setDate(fromDate.getDate() - days);

  const { data, error } = await supabase
    .from('habit_completions')
    .select('*')
    .eq('habit_id', habitId)
    .gte('date', fromDate.toISOString().split('T')[0])
    .order('date');
  if (error) throw error;
  return data;
}

// Vice functions
export async function createVice(viceData: any) {
  const { data, error } = await supabase
    .from('vices')
    .insert([viceData])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getVices(userId: string) {
  const { data, error } = await supabase
    .from('vices')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true);
  if (error) throw error;
  return data;
}

export async function updateVice(viceId: string, updates: any) {
  const { data, error } = await supabase
    .from('vices')
    .update(updates)
    .eq('id', viceId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// Coin transaction functions
export async function recordCoinTransaction(transactionData: any) {
  const { data, error } = await supabase
    .from('coins_transactions')
    .insert([transactionData])
    .select()
    .single();
  if (error) throw error;

  // Update user total coins
  const user = transactionData.user_id;
  const { data: transactions } = await supabase
    .from('coins_transactions')
    .select('amount, type')
    .eq('user_id', user);

  const total = (transactions || []).reduce((acc: number, t: any) => {
    return t.type === 'earned' ? acc + t.amount : acc - t.amount;
  }, 0);

  await updateUserProfile(user, { coins_total: total });

  return data;
}

export async function getCoinTransactions(userId: string, limit = 100) {
  const { data, error } = await supabase
    .from('coins_transactions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

// Reward functions
export async function createReward(rewardData: any) {
  const { data, error } = await supabase
    .from('rewards')
    .insert([rewardData])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getRewards(userId: string) {
  const { data, error } = await supabase
    .from('rewards')
    .select('*')
    .eq('user_id', userId)
    .order('coins_cost');
  if (error) throw error;
  return data;
}

export async function updateReward(rewardId: string, updates: any) {
  const { data, error } = await supabase
    .from('rewards')
    .update(updates)
    .eq('id', rewardId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// Journal functions
export async function createJournalEntry(entryData: any) {
  const { data, error } = await supabase
    .from('journal_entries')
    .insert([entryData])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getJournalEntries(userId: string, limit = 30) {
  const { data, error } = await supabase
    .from('journal_entries')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

// Mentor log functions
export async function recordMentorInteraction(logData: any) {
  const { data, error } = await supabase
    .from('ai_mentor_logs')
    .insert([logData])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getMentorLogs(userId: string, type?: string) {
  let query = supabase
    .from('ai_mentor_logs')
    .select('*')
    .eq('user_id', userId);

  if (type) {
    query = query.eq('type', type);
  }

  const { data, error } = await query.order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}
