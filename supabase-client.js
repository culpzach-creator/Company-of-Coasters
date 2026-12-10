// supabase-client.js
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://bnmlxnxrphbkheecxndn.supabase.co';
const SUPABASE_KEY = 'sb_publishable_bnT8RcfC_ugut0_h9-1nQg_zsbWxWvE';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// --- 1. PLAYER ACCOUNTS ---
export async function signUp(email, password, username) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  if (data.user) {
    await supabase.from('profiles').insert({ id: data.user.id, username });
  }
  return data.user;
}

export async function logIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data.user;
}

export async function getCurrentUser() {
  const { data } = await supabase.auth.getUser();
  return data?.user || null;
}

// --- 2. SOLO CLOUD SAVES ---
export async function saveSoloPark(parkName, parkStateObj, saveId = null) {
  const user = await getCurrentUser();
  if (!user) throw new Error('Must be logged in to cloud save');

  if (saveId) {
    const { data, error } = await supabase
      .from('solo_saves')
      .update({ park_name: parkName, park_state: parkStateObj, updated_at: new Date().toISOString() })
      .eq('id', saveId)
      .select()
      .single();
    if (error) throw error;
    return data;
  } else {
    const { data, error } = await supabase
      .from('solo_saves')
      .insert({ user_id: user.id, park_name: parkName, park_state: parkStateObj })
      .select()
      .single();
    if (error) throw error;
    return data;
  }
}

export async function loadSoloParks() {
  const { data, error } = await supabase
    .from('solo_saves')
    .select('*')
    .order('updated_at', { ascending: false });
  if (error) throw error;
  return data;
}

// --- 3. TURN-BASED MULTIPLAYER (LIVE, 12H, OR 24H) ---
function getNextDeadline(turnMode) {
  if (turnMode === 'live') return null;
  const hours = turnMode === '12h' ? 12 : 24;
  return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}

export async function createMultiplayerMatch(turnMode = '24h', initialGameState = {}) {
  const user = await getCurrentUser();
  if (!user) throw new Error('Must be logged in to host a match');

  const inviteCode = Math.random().toString(36).substring(2, 7).toUpperCase();
  const { data, error } = await supabase
    .from('matches')
    .insert({
      invite_code: inviteCode,
      host_id: user.id,
      player_ids: [user.id],
      current_turn_player_id: user.id,
      turn_mode: turnMode,
      turn_expires_at: getNextDeadline(turnMode),
      status: 'waiting',
      game_state: initialGameState
    })
    .select()
    .single();

  if (error) throw error;
  return data; // Share data.invite_code with friends!
}

export async function joinMatchByCode(inviteCode) {
  const user = await getCurrentUser();
  if (!user) throw new Error('Must be logged in to join');

  const { data: match, error } = await supabase
    .from('matches')
    .select('*')
    .eq('invite_code', inviteCode.toUpperCase())
    .single();

  if (error || !match) throw new Error('Match code not found');

  if (!match.player_ids.includes(user.id)) {
    const updatedPlayers = [...match.player_ids, user.id];
    const { data: updated, error: updateErr } = await supabase
      .from('matches')
      .update({ player_ids: updatedPlayers, status: 'active' })
      .eq('id', match.id)
      .select()
      .single();
    if (updateErr) throw updateErr;
    return updated;
  }
  return match;
}

export async function endMyTurn(match, newGameState) {
  const currentIndex = match.player_ids.indexOf(match.current_turn_player_id);
  const nextIndex = (currentIndex + 1) % match.player_ids.length;
  const nextPlayerId = match.player_ids[nextIndex];

  const { data, error } = await supabase
    .from('matches')
    .update({
      game_state: newGameState,
      current_turn_player_id: nextPlayerId,
      turn_expires_at: getNextDeadline(match.turn_mode),
      updated_at: new Date().toISOString()
    })
    .eq('id', match.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Listens for live updates when another player joins or finishes their turn
export function subscribeToMatch(matchId, onMatchUpdated) {
  return supabase
    .channel(`match-${matchId}`)
    .on(
      'postgres_changes',
      { event: 'UPDATE', schema: 'public', table: 'matches', filter: `id=eq.${matchId}` },
      (payload) => onMatchUpdated(payload.new)
    )
    .subscribe();
}
