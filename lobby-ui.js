// lobby-ui.js
import {
  signUp,
  logIn,
  getCurrentUser,
  saveSoloPark,
  loadSoloParks,
  createMultiplayerMatch,
  joinMatchByCode,
  endMyTurn,
  subscribeToMatch,
  supabase
} from './supabase-client.js';

const ACTIVE_MATCH_STORAGE_KEY = 'coc_active_match_id';
let currentUser = null;
let activeMatch = null;
let matchSubscription = null;
let matchPollTimerId = null;
let modalInjected = false;
let profileNamesById = {};
let bannerTimerId = null;

async function ensureUserProfile(user, preferredUsername = null) {
  if (!user || !user.id) return;
  try {
    const { data: existing } = await supabase
      .from('profiles')
      .select('id, username')
      .eq('id', user.id)
      .maybeSingle();
    if (existing && existing.username) {
      profileNamesById[user.id] = existing.username;
      return;
    }
    const fallbackName = preferredUsername || user.email?.split('@')[0] || `Player-${user.id.slice(0, 5)}`;
    await supabase.from('profiles').upsert({ id: user.id, username: fallbackName });
    profileNamesById[user.id] = fallbackName;
  } catch (_) {
    // Non-fatal if profiles table is unreachable
  }
}

function isMultiplayerTurnLocked() {
  if (!activeMatch || !currentUser) return false;
  return activeMatch.current_turn_player_id !== currentUser.id;
}

function notifyGameTurnLock() {
  if (window.CoasterGameBridge && typeof window.CoasterGameBridge.refreshTurnLockUI === 'function') {
    window.CoasterGameBridge.refreshTurnLockUI();
  }
}

function formatTurnCountdown(expiresAt) {
  if (!expiresAt) return '';
  const diffMs = new Date(expiresAt).getTime() - Date.now();
  if (!Number.isFinite(diffMs) || diffMs <= 0) return 'Turn expired';
  const totalMins = Math.floor(diffMs / 60000);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  return hrs > 0 ? `${hrs}h ${mins}m left` : `${mins}m left`;
}

function getTurnPlayerLabel(match) {
  if (!match) return '';
  if (currentUser && match.current_turn_player_id === currentUser.id) return 'Your Turn!';
  const name = profileNamesById[match.current_turn_player_id];
  return name ? `Waiting for ${name}'s turn (Board Locked)` : 'Waiting for other player (Board Locked)';
}

async function refreshMatchProfileNames(match) {
  if (!match || !Array.isArray(match.player_ids) || !match.player_ids.length) return;
  try {
    const { data } = await supabase
      .from('profiles')
      .select('id, username')
      .in('id', match.player_ids);
    if (Array.isArray(data)) {
      for (const row of data) {
        if (row.id && row.username) profileNamesById[row.id] = row.username;
      }
      updateMultiplayerBanner();
      if (document.getElementById('coasterLobbyModal')?.classList.contains('active')) {
        renderLobbyBody();
      }
    }
  } catch (_) {
    // Non-fatal if profiles lookup fails
  }
}

function updateMultiplayerBanner() {
  const banner = document.getElementById('lobbyMatchBanner');
  if (!banner) return;
  if (!activeMatch) {
    banner.style.display = 'none';
    banner.innerHTML = '';
    if (bannerTimerId) {
      clearInterval(bannerTimerId);
      bannerTimerId = null;
    }
    return;
  }
  const locked = isMultiplayerTurnLocked();
  const countdown = formatTurnCountdown(activeMatch.turn_expires_at);
  banner.style.display = 'flex';
  banner.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:.75rem;width:100%;flex-wrap:wrap;">
      <div>
        <strong>Multiplayer Match: ${activeMatch.invite_code}</strong>
        <span style="margin-left:.5rem;color:${locked ? '#f87171' : '#4ade80'};">
          ${getTurnPlayerLabel(activeMatch)}
        </span>
        ${countdown ? `<span style="margin-left:.5rem;opacity:.8;font-size:.78rem;">(${countdown})</span>` : ''}
      </div>
      <div style="display:flex;gap:.4rem;">
        <button type="button" class="btn-outline btn-sm" id="btnLobbyCopyCode">Copy Code</button>
        <button type="button" class="btn-outline btn-sm" id="btnLobbyLeaveMatch">Leave Match</button>
      </div>
    </div>
  `;
  document.getElementById('btnLobbyCopyCode')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(activeMatch.invite_code);
  });
  document.getElementById('btnLobbyLeaveMatch')?.addEventListener('click', leaveMatch);
  if (activeMatch.turn_expires_at && !bannerTimerId) {
    bannerTimerId = setInterval(updateMultiplayerBanner, 30000);
  }
}

function handleMatchUpdate(updatedMatch) {
  if (!updatedMatch) return;
  const prevTurnPlayer = activeMatch?.current_turn_player_id;
  const prevCount = Array.isArray(activeMatch?.player_ids) ? activeMatch.player_ids.length : 0;
  const nextCount = Array.isArray(updatedMatch.player_ids) ? updatedMatch.player_ids.length : 0;
  const changed = !activeMatch ||
    prevTurnPlayer !== updatedMatch.current_turn_player_id ||
    prevCount !== nextCount ||
    activeMatch.updated_at !== updatedMatch.updated_at;
  if (!changed) return;

  activeMatch = updatedMatch;
  refreshMatchProfileNames(updatedMatch);

  if (nextCount > prevCount && prevCount > 0) {
    setLobbyStatus(`Player joined match ${updatedMatch.invite_code}! (${nextCount} players in lobby)`);
  }

  if (
    updatedMatch.game_state &&
    Object.keys(updatedMatch.game_state).length > 0 &&
    updatedMatch.current_turn_player_id !== prevTurnPlayer &&
    updatedMatch.current_turn_player_id === currentUser?.id
  ) {
    const alreadyInGame = !!(window.CoasterGameBridge && window.CoasterGameBridge.getParkState());
    window.CoasterGameBridge?.loadParkState(updatedMatch.game_state, {
      preserveActivePlayer: true,
      preserveView: alreadyInGame
    });
  }
  updateMultiplayerBanner();
  notifyGameTurnLock();
  if (document.getElementById('coasterLobbyModal')?.classList.contains('active')) {
    renderLobbyBody();
  }
}

function subscribeToActiveMatch(match) {
  if (matchSubscription) {
    supabase.removeChannel(matchSubscription);
    matchSubscription = null;
  }
  if (matchPollTimerId) {
    clearInterval(matchPollTimerId);
    matchPollTimerId = null;
  }
  activeMatch = match;
  if (match?.id) {
    try { localStorage.setItem(ACTIVE_MATCH_STORAGE_KEY, match.id); } catch (_) {}
    refreshMatchProfileNames(match);
  }
  updateMultiplayerBanner();
  notifyGameTurnLock();

  if (!match) return;
  matchSubscription = subscribeToMatch(match.id, handleMatchUpdate);
  matchPollTimerId = setInterval(async () => {
    if (!activeMatch) return;
    try {
      const { data } = await supabase
        .from('matches')
        .select('*')
        .eq('id', activeMatch.id)
        .single();
      if (data) handleMatchUpdate(data);
    } catch (_) {}
  }, 5000);
}

function leaveMatch() {
  if (matchSubscription) {
    supabase.removeChannel(matchSubscription);
    matchSubscription = null;
  }
  if (matchPollTimerId) {
    clearInterval(matchPollTimerId);
    matchPollTimerId = null;
  }
  activeMatch = null;
  try { localStorage.removeItem(ACTIVE_MATCH_STORAGE_KEY); } catch (_) {}
  updateMultiplayerBanner();
  notifyGameTurnLock();
  renderLobbyBody();
}

function injectLobbyModal() {
  if (modalInjected) return;
  modalInjected = true;

  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.id = 'coasterLobbyModal';
  modal.style.zIndex = '130';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'coasterLobbyTitle');
  modal.innerHTML = `
    <div class="modal-content" style="max-width:540px;">
      <div class="modal-header" style="display:flex;justify-content:space-between;align-items:center;">
        <span id="coasterLobbyTitle">Online Account &amp; Multiplayer</span>
        <button type="button" class="btn-outline btn-sm" id="btnCloseLobbyModal" aria-label="Close">✕</button>
      </div>
      <div class="modal-body" id="coasterLobbyBody" style="max-height:70vh;overflow-y:auto;"></div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('btnCloseLobbyModal').addEventListener('click', closeLobby);

  const banner = document.createElement('div');
  banner.id = 'lobbyMatchBanner';
  banner.style.cssText = 'display:none;position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:1200;background:rgba(15,23,42,.95);color:#f8fafc;border:1px solid rgba(250,204,21,.5);border-radius:8px;padding:.5rem .85rem;font-size:.82rem;box-shadow:0 8px 24px rgba(0,0,0,.4);max-width:92vw;';
  document.body.appendChild(banner);
}

function setLobbyStatus(msg, isError = false) {
  const el = document.getElementById('lobbyStatusMsg');
  if (!el) return;
  el.textContent = msg || '';
  el.style.color = isError ? '#f87171' : '#4ade80';
}

async function renderLobbyBody() {
  const body = document.getElementById('coasterLobbyBody');
  if (!body) return;

  if (!currentUser) {
    const inputStyle = 'width:100%;box-sizing:border-box;background:#071724;color:#f5e8c1;border:1px solid #a78338;padding:.45rem .6rem;border-radius:4px;';
    body.innerHTML = `
      <p style="margin-bottom:.75rem;">Sign in or create an account to use Solo Cloud Saves and Turn-Based Multiplayer.</p>
      <div class="form-group">
        <label for="lobbyEmail">Email</label>
        <input type="email" id="lobbyEmail" placeholder="you@example.com" style="${inputStyle}">
      </div>
      <div class="form-group">
        <label for="lobbyPassword">Password</label>
        <input type="password" id="lobbyPassword" placeholder="Password (6+ chars)" style="${inputStyle}">
      </div>
      <div class="form-group">
        <label for="lobbyUsername">Username (for Sign Up)</label>
        <input type="text" id="lobbyUsername" placeholder="ParkCEO" style="${inputStyle}">
      </div>
      <div id="lobbyStatusMsg" style="min-height:1.2rem;font-size:.82rem;margin-bottom:.6rem;"></div>
      <div style="display:flex;gap:.5rem;flex-wrap:wrap;">
        <button type="button" class="btn-gold" id="btnLobbyLogin">Log In</button>
        <button type="button" class="btn-outline" id="btnLobbySignup">Sign Up</button>
      </div>
    `;

    document.getElementById('btnLobbyLogin').addEventListener('click', async () => {
      const email = document.getElementById('lobbyEmail').value.trim();
      const password = document.getElementById('lobbyPassword').value;
      try {
        setLobbyStatus('Logging in...');
        currentUser = await logIn(email, password);
        await ensureUserProfile(currentUser);
        renderLobbyBody();
      } catch (err) {
        setLobbyStatus(err.message || 'Login failed', true);
      }
    });

    document.getElementById('btnLobbySignup').addEventListener('click', async () => {
      const email = document.getElementById('lobbyEmail').value.trim();
      const password = document.getElementById('lobbyPassword').value;
      const username = document.getElementById('lobbyUsername').value.trim() || 'CEO';
      try {
        setLobbyStatus('Creating account...');
        currentUser = await signUp(email, password, username);
        await ensureUserProfile(currentUser, username);
        setLobbyStatus('Account created! Check email if confirmation is required.');
        if (currentUser) renderLobbyBody();
      } catch (err) {
        setLobbyStatus(err.message || 'Sign up failed', true);
      }
    });
    return;
  }

  const hasActiveGame = !!(window.CoasterGameBridge && window.CoasterGameBridge.getParkState());
  body.innerHTML = `
    <div class="card" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem;">
      <div>
        <div style="font-size:.75rem;opacity:.75;">Signed in as</div>
        <strong>${currentUser.email || currentUser.id}</strong>
      </div>
      <button type="button" class="btn-outline btn-sm" id="btnLobbyLogout">Log Out</button>
    </div>

    <div id="lobbyStatusMsg" style="min-height:1.2rem;font-size:.82rem;margin-bottom:.6rem;"></div>

    <div class="card" style="margin-bottom:.75rem;">
      <h4 style="margin-top:0;">Turn-Based Multiplayer</h4>
      ${activeMatch ? `
        <p style="margin:.35rem 0;">Active Match: <strong>${activeMatch.invite_code}</strong> (${activeMatch.turn_mode})</p>
        <p style="margin:.35rem 0;">Status: <strong>${getTurnPlayerLabel(activeMatch)}</strong></p>
        <div style="margin:.45rem 0;font-size:.82rem;">
          <strong>Players in Lobby (${(activeMatch.player_ids || []).length}):</strong>
          <ul style="margin:.25rem 0 0 1.1rem;padding:0;">
            ${(activeMatch.player_ids || []).map((pid, idx) => {
              const name = profileNamesById[pid] || (pid === currentUser?.id ? (currentUser.email || 'You') : `Player ${idx + 1}`);
              const role = pid === activeMatch.host_id ? ' (Host)' : '';
              const turnTag = pid === activeMatch.current_turn_player_id ? ' — <em>Current Turn</em>' : '';
              return `<li>${name}${role}${turnTag}</li>`;
            }).join('')}
          </ul>
        </div>
        <div style="display:flex;gap:.5rem;margin-top:.5rem;flex-wrap:wrap;">
          ${!hasActiveGame && !isMultiplayerTurnLocked() ? '<button type="button" class="btn-gold btn-sm" id="btnLobbyStartSetup">Set Up &amp; Start Match</button>' : ''}
          ${activeMatch.game_state && Object.keys(activeMatch.game_state).length > 0 ? '<button type="button" class="btn-gold btn-sm" id="btnLobbyLoadMatchState">Load Match State</button>' : ''}
          <button type="button" class="btn-outline btn-sm" id="btnLobbyCopyCodeModal">Copy Code</button>
          <button type="button" class="btn-outline btn-sm" id="btnLobbyLeaveInside">Leave Match</button>
        </div>
      ` : `
        <div style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;margin-bottom:.6rem;">
          <select id="lobbyTurnMode" style="width:auto;">
            <option value="live">Live Turns</option>
            <option value="12h">12h Turns</option>
            <option value="24h" selected>24h Turns</option>
          </select>
          <button type="button" class="btn-gold btn-sm" id="btnLobbyCreateMatch">Create Match</button>
        </div>
        <div style="display:flex;gap:.5rem;align-items:center;">
          <input type="text" id="lobbyInviteCode" placeholder="5-letter code" style="text-transform:uppercase;">
          <button type="button" class="btn-primary btn-sm" id="btnLobbyJoinMatch">Join</button>
        </div>
      `}
    </div>

    <div class="card">
      <h4 style="margin-top:0;">Solo Cloud Saves</h4>
      <div style="display:flex;gap:.5rem;margin-bottom:.6rem;">
        <input type="text" id="lobbyCloudSaveName" placeholder="Park save name">
        <button type="button" class="btn-primary btn-sm" id="btnLobbySaveCloud" ${hasActiveGame ? '' : 'disabled'}>Save Current</button>
      </div>
      <div id="lobbyCloudSavesList" style="font-size:.82rem;">Loading cloud saves...</div>
    </div>
  `;

  document.getElementById('btnLobbyLogout').addEventListener('click', async () => {
    await supabase.auth.signOut();
    currentUser = null;
    leaveMatch();
    renderLobbyBody();
  });

  if (activeMatch) {
    document.getElementById('btnLobbyStartSetup')?.addEventListener('click', () => {
      closeLobby();
      if (typeof window.openSetupModal === 'function') {
        window.openSetupModal();
      }
    });
    document.getElementById('btnLobbyCopyCodeModal')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(activeMatch.invite_code);
      setLobbyStatus(`Copied invite code: ${activeMatch.invite_code}`);
    });
    document.getElementById('btnLobbyLeaveInside')?.addEventListener('click', leaveMatch);
    document.getElementById('btnLobbyLoadMatchState')?.addEventListener('click', () => {
      if (window.CoasterGameBridge?.loadParkState(activeMatch.game_state, { preserveActivePlayer: true })) {
        closeLobby();
      } else {
        setLobbyStatus('No saved board state in this match yet.', true);
      }
    });
  } else {
    document.getElementById('btnLobbyCreateMatch').addEventListener('click', async () => {
      const turnMode = document.getElementById('lobbyTurnMode').value;
      const initialState = window.CoasterGameBridge?.getParkState() || {};
      try {
        setLobbyStatus('Creating match...');
        const match = await createMultiplayerMatch(turnMode, initialState);
        subscribeToActiveMatch(match);
        setLobbyStatus(`Match created! Invite code: ${match.invite_code}`);
        renderLobbyBody();
      } catch (err) {
        setLobbyStatus(err.message || 'Could not create match', true);
      }
    });

    document.getElementById('btnLobbyJoinMatch').addEventListener('click', async () => {
      const code = document.getElementById('lobbyInviteCode').value.trim();
      if (!code) return;
      try {
        setLobbyStatus('Joining match...');
        const match = await joinMatchByCode(code);
        subscribeToActiveMatch(match);
        if (match.game_state && Object.keys(match.game_state).length > 0) {
          window.CoasterGameBridge?.loadParkState(match.game_state, { preserveActivePlayer: true });
        }
        setLobbyStatus(`Joined match ${match.invite_code}!`);
        renderLobbyBody();
      } catch (err) {
        setLobbyStatus(err.message || 'Could not join match', true);
      }
    });
  }

  document.getElementById('btnLobbySaveCloud').addEventListener('click', async () => {
    const state = window.CoasterGameBridge?.getParkState();
    if (!state) return;
    const name = document.getElementById('lobbyCloudSaveName').value.trim() || `Cloud Save (Yr ${window.gameState?.year || 1})`;
    try {
      setLobbyStatus('Saving to cloud...');
      await saveSoloPark(name, state);
      setLobbyStatus('Saved to cloud!');
      loadCloudSavesIntoList();
    } catch (err) {
      setLobbyStatus(err.message || 'Cloud save failed', true);
    }
  });

  loadCloudSavesIntoList();
}

async function loadCloudSavesIntoList() {
  const listEl = document.getElementById('lobbyCloudSavesList');
  if (!listEl) return;
  try {
    const saves = await loadSoloParks();
    if (!saves || !saves.length) {
      listEl.textContent = 'No cloud saves found.';
      return;
    }
    listEl.innerHTML = saves.map(save => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:.35rem 0;border-top:1px solid rgba(255,255,255,.1);">
        <div>
          <strong>${save.park_name || 'Untitled Park'}</strong>
          <div style="font-size:.72rem;opacity:.7;">${new Date(save.updated_at || save.created_at).toLocaleString()}</div>
        </div>
        <button type="button" class="btn-outline btn-sm" data-load-save-id="${save.id}">Load</button>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-load-save-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const save = saves.find(s => String(s.id) === btn.dataset.loadSaveId);
        if (save && window.CoasterGameBridge?.loadParkState(save.park_state)) {
          closeLobby();
        } else {
          setLobbyStatus('Could not restore this cloud save.', true);
        }
      });
    });
  } catch (err) {
    listEl.textContent = `Could not load cloud saves: ${err.message}`;
  }
}

export async function openLobby() {
  injectLobbyModal();
  try {
    currentUser = await getCurrentUser();
  } catch (_) {
    currentUser = null;
  }
  document.getElementById('coasterLobbyModal').classList.add('active');
  renderLobbyBody();
}

export function closeLobby() {
  document.getElementById('coasterLobbyModal')?.classList.remove('active');
}

window.CoasterLobby = { open: openLobby, close: closeLobby };

window.CoasterMultiplayer = {
  get activeMatch() {
    return activeMatch;
  },
  isLocked() {
    return isMultiplayerTurnLocked();
  },
  async onLocalTurnEnded() {
    if (!activeMatch || !currentUser || isMultiplayerTurnLocked()) return;
    const state = window.CoasterGameBridge?.getParkState();
    if (!state) return;
    try {
      const updated = await endMyTurn(activeMatch, state);
      activeMatch = updated;
      updateMultiplayerBanner();
      notifyGameTurnLock();
    } catch (err) {
      console.error('Failed to sync multiplayer turn:', err);
      alert(`Could not sync turn to multiplayer server: ${err.message}`);
    }
  }
};

async function initLobby() {
  injectLobbyModal();
  try {
    currentUser = await getCurrentUser();
    if (currentUser) {
      await ensureUserProfile(currentUser);
      const savedMatchId = localStorage.getItem(ACTIVE_MATCH_STORAGE_KEY);
      if (savedMatchId) {
        const { data: match } = await supabase
          .from('matches')
          .select('*')
          .eq('id', savedMatchId)
          .single();
        if (match && Array.isArray(match.player_ids) && match.player_ids.includes(currentUser.id)) {
          subscribeToActiveMatch(match);
          if (match.game_state && Object.keys(match.game_state).length > 0) {
            window.CoasterGameBridge?.loadParkState(match.game_state, { preserveActivePlayer: true });
          }
        } else {
          localStorage.removeItem(ACTIVE_MATCH_STORAGE_KEY);
        }
      }
    }
  } catch (_) {
    currentUser = null;
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initLobby);
} else {
  initLobby();
}
