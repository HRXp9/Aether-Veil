(() => {
  const MAX_PLAYERS = 8;
  const MATCH_DURATION = 150;
  const SEEKER_VIEW_RANGE = 13.5;
  const PULSE_WAVE_RANGE = 35.5;
  const WORLD = { halfW: 36, halfD: 28 };
  const PLAYER_RADIUS = 0.65;

  const THEMES = {
    1: {
      id: 1, name: "Ashen Manor", tag: "SCARY REALM",
      desc: "Single & multi-storey manor wings with stairs, flowing river & tombstones.",
      sky: 0x4b3360, fog: 0x5d4175, sunColor: 0xffb366, sunIntensity: 3.3,
      hemiSky: 0xd8b4fe, hemiGround: 0x3f294d, groundHex: "#5c4c70",
      waterColor: 0x7c3aed, bridgeColor: 0x78350f, treeLeaf: 0x1b4d3e, mtnColor: 0x5b4a78,
      houseHex: 0x4c3a69, roofHex: 0xea580c, doorHex: 0xf59e0b, lampColor: 0xfb923c,
      propStyle: "manor",
      river: { axis: "z", pos: 0, width: 6.2 },
      bridges: [{ x: 0, z: -14, w: 9.0, d: 5.4, h: 1.0 }, { x: 0, z: 0, w: 9.0, d: 5.4, h: 1.0 }, { x: 0, z: 14, w: 9.0, d: 5.4, h: 1.0 }],
      houses: [
        { x: -20, z: -12, w: 12, d: 10, storeys: 1, doors: ["south", "east"] },
        { x: 20, z: -12, w: 12, d: 10, storeys: 2, doors: ["south", "west"] },
        { x: -20, z: 12, w: 12, d: 10, storeys: 3, doors: ["north", "east"] },
        { x: 20, z: 12, w: 12, d: 10, storeys: 2, doors: ["north", "west"] }
      ],
      towers: [
        { x: -10, z: -2, w: 5.0, d: 5.0, h: 6.2, color: 0x7a5c78 },
        { x: 10, z: 2, w: 5.0, d: 5.0, h: 7.4, color: 0x7a5c78 }
      ],
      trees: [[-30, -21], [-10, -22], [11, -22], [30, -21], [-30, 21], [-10, 22], [11, 22], [30, 21], [-29, 0], [29, 0]]
    },
    2: {
      id: 2, name: "Dreamland Citadel", tag: "DREAM REALM",
      desc: "Horizontal crystal stream, 1–3 storey pastel manors, stairs & blossom meadows.",
      sky: 0xcfe8ff, fog: 0xe9d8fd, sunColor: 0xfff3b0, sunIntensity: 3.0,
      hemiSky: 0xfde2f3, hemiGround: 0x86efac, groundHex: "#86d9b4",
      waterColor: 0x7dd3fc, bridgeColor: 0xf9a8d4, treeLeaf: 0xf472b6, mtnColor: 0xa5b4fc,
      houseHex: 0xfff1f7, roofHex: 0xc084fc, doorHex: 0xfde047, lampColor: 0xfef08a,
      propStyle: "dream",
      river: { axis: "x", pos: 0, width: 6.0 },
      bridges: [{ x: -18, z: 0, w: 5.8, d: 8.8, h: 1.0 }, { x: 18, z: 0, w: 5.8, d: 8.8, h: 1.0 }],
      houses: [
        { x: 0, z: -14, w: 14, d: 9.5, storeys: 3, doors: ["west", "east", "south"] },
        { x: -24, z: 13, w: 11, d: 9.5, storeys: 1, doors: ["north", "east"] },
        { x: 24, z: 13, w: 11, d: 9.5, storeys: 2, doors: ["north", "west"] }
      ],
      towers: [
        { x: 0, z: 14, w: 5.4, d: 5.4, h: 7.8, color: 0x8b5cf6 },
        { x: -24, z: -14, w: 4.8, d: 4.8, h: 5.6, color: 0x8b5cf6 },
        { x: 24, z: -14, w: 4.8, d: 4.8, h: 6.6, color: 0x8b5cf6 }
      ],
      trees: [[-13, -15], [13, -15], [-31, -6], [31, -6], [-12, 14], [12, 14], [-30, 22], [30, 22]]
    },
    3: {
      id: 3, name: "Neon Grid Hub", tag: "FUTURE REALM",
      desc: "Flowing coolant canal, single & multi-storey cyber blocks, stairs & holo-pylons.",
      sky: 0x07132b, fog: 0x0f2547, sunColor: 0xd9f4ff, sunIntensity: 2.8,
      hemiSky: 0x99e6ff, hemiGround: 0x3a546e, groundHex: "#436373",
      waterColor: 0x06b6d4, bridgeColor: 0x38bdf8, treeLeaf: 0x2dd4bf, mtnColor: 0x36506b,
      houseHex: 0x1e293b, roofHex: 0x0ea5e9, doorHex: 0x38bdf8, lampColor: 0x67e8f9,
      propStyle: "neon",
      river: { axis: "z", pos: 10, width: 6.0 },
      bridges: [{ x: 10, z: -10, w: 8.8, d: 5.2, h: 1.0 }, { x: 10, z: 10, w: 8.8, d: 5.2, h: 1.0 }],
      houses: [
        { x: -19, z: -13, w: 13, d: 9.5, storeys: 2, doors: ["south", "east"] },
        { x: -19, z: 13, w: 13, d: 9.5, storeys: 1, doors: ["north", "east"] },
        { x: 24, z: 0, w: 11.5, d: 12, storeys: 3, doors: ["north", "south", "west"] }
      ],
      towers: [
        { x: -4, z: 0, w: 5.4, d: 5.4, h: 7.5, color: 0x0284c7 },
        { x: 24, z: -17, w: 4.8, d: 4.8, h: 5.8, color: 0x0ea5e9 }
      ],
      trees: [[-31, -21], [-31, 0], [-31, 21], [-4, -18], [-4, 18], [24, 19], [28, -21]]
    }
  };

  const HERO_PRESETS = [
    { armor: 0x3b82f6, trim: 0x93c5fd, cape: 0x1d4ed8, hair: 0x1e3a8a, labelHex: "#60a5fa" }, // Player 1 - Blue
    { armor: 0x10b981, trim: 0x6ee7b7, cape: 0x047857, hair: 0x064e3b, labelHex: "#34d399" }, // Player 2 - Emerald
    { armor: 0xa855f7, trim: 0xd8b4fe, cape: 0x7e22ce, hair: 0x581c87, labelHex: "#c084fc" }, // Player 3 - Purple
    { armor: 0xf59e0b, trim: 0xfde68a, cape: 0xb45309, hair: 0x78350f, labelHex: "#fbbf24" }  // Player 4 - Amber
  ];

    function updateNameLabelSprite(sprite, text, isSeeker, isCaught, accentHex) {
    if (!sprite || !sprite.material || !sprite.material.map) return;
    const canvas = sprite.material.map.image;
    if (!canvas) return;
    if (canvas.width !== 512 || canvas.height !== 128) {
      canvas.width = 512;
      canvas.height = 128;
    }
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = isCaught
      ? "rgba(88, 28, 135, 0.94)"
      : (isSeeker ? "rgba(185, 28, 28, 0.92)" : "rgba(15, 23, 42, 0.88)");
    ctx.beginPath();
    ctx.roundRect(18, 16, 476, 96, 48);
    ctx.fill();

    ctx.lineWidth = 6;
    ctx.strokeStyle = isCaught ? "#fb7185" : (isSeeker ? "#fbbf24" : (accentHex || "#38bdf8"));
    ctx.stroke();

    ctx.font = "900 46px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isCaught ? "#fecdd3" : "#ffffff";
    const prefix = isCaught ? "✕ " : (isSeeker ? "★ " : "");
    const display = prefix + String(text || "Player").slice(0, 13);
    ctx.fillText(display, 256, 66);
    sprite.scale.set(7.6, 1.9, 1);
    sprite.material.map.needsUpdate = true;
  }

  function createNameLabelSprite(text, isSeeker, accentHex) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = isSeeker ? "rgba(185, 28, 28, 0.92)" : "rgba(15, 23, 42, 0.88)";
    ctx.beginPath();
    ctx.roundRect(18, 16, 476, 96, 48);
    ctx.fill();

    ctx.lineWidth = 6;
    ctx.strokeStyle = isSeeker ? "#fbbf24" : (accentHex || "#38bdf8");
    ctx.stroke();

    ctx.font = "900 48px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    const display = (isSeeker ? "★ " : "") + String(text || "Player").slice(0, 14);
    ctx.fillText(display, 256, 66);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(7.6, 1.9, 1);
    sprite.position.set(0, 4.95, 0);
    return sprite;
  }

  const channel = ("BroadcastChannel" in window) ? new BroadcastChannel("aether_veil_realms_v1") : null;
  const clientId = "p_" + Math.random().toString(36).slice(2, 8);
  const SYNC_STORAGE_KEY = "aether_veil_room_state_v1";

  const SUPABASE_URL = "https://jnirsxpldfnwjlaijncz.supabase.co";
  // Paste your Supabase Publishable / anon key from Project Settings -> API:
  const SUPABASE_ANON_KEY = "sb_publishable_UMrqQzxJ4yVcoXbftbai-w_gWLMJD9Q";

  function normalizeRoomId(raw) {
    const cleaned = (raw || "").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 16);
    return cleaned || "";
  }

  function getInitialRoomId() {
    const qMatch = (window.location.search || "").match(/[?&]room=([A-Za-z0-9_-]{2,16})/i);
    if (qMatch) return normalizeRoomId(qMatch[1]);
    const hMatch = (window.location.hash || "").match(/(?:room|party)=([A-Za-z0-9_-]{2,16})/i);
    if (hMatch) return normalizeRoomId(hMatch[1]);
    const saved = normalizeRoomId(localStorage.getItem("aether_veil_room_id") || "");
    return saved || "AEG-" + Math.random().toString(36).slice(2, 5).toUpperCase();
  }

  let partyCode = getInitialRoomId();
  function setPartyCode(newId, updateUrl = true) {
    const norm = normalizeRoomId(newId) || ("AEG-" + Math.random().toString(36).slice(2, 5).toUpperCase());
    partyCode = norm;
    try { localStorage.setItem("aether_veil_room_id", partyCode); } catch (_) {}
    const inp = document.getElementById("room-id-input");
    if (inp && inp.value.toUpperCase() !== partyCode) inp.value = partyCode;
    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("room", partyCode);
        history.replaceState(null, "", url.toString());
      } catch (_) {}
    }
    connectSupabaseRoom(partyCode);
  }

  let supaClient = null;
  let roomChannel = null;
  let supaOnline = false;

  function updateSyncPill(online, detail = "") {
    supaOnline = !!online;
    const pill = document.querySelector(".sync-pill");
    if (!pill) return;
    const dot = pill.querySelector(".pulse-dot");
    if (dot) dot.style.background = online ? "#34d399" : "#f59e0b";
    let lbl = pill.querySelector(".sync-detail");
    if (!lbl) {
      lbl = document.createElement("span");
      lbl.className = "sync-detail";
      lbl.style.opacity = "0.85";
      lbl.style.fontSize = "10px";
      pill.appendChild(lbl);
    }
    lbl.textContent = detail ? "· " + detail : "";
    pill.title = "Room ID: " + partyCode + (detail ? " (" + detail + ")" : "");
  }

  function hasValidSupabaseConfig() {
    return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_ANON_KEY !== "PASTE_YOUR_SUPABASE_ANON_KEY_HERE" && !SUPABASE_ANON_KEY.includes("PASTE_") && window.supabase && typeof window.supabase.createClient === "function");
  }

  function trackPresenceState() {
    if (!roomChannel || !supaOnline) return;
    roomChannel.track({
      id: clientId,
      name: state.playerName,
      preferredRole: state.preferredRole,
      roomId: state.currentRoomId || null,
      matchDuration: (() => {
        const r = state.rooms.find(x => x.id === state.currentRoomId);
        return r && typeof r.matchDuration === "number" ? r.matchDuration : MATCH_DURATION;
      })(),
      durTs: (() => {
        const r = state.rooms.find(x => x.id === state.currentRoomId);
        return (r && r._durTs) || 0;
      })(),
      joinedAt: state.currentRoomId ? (state.joinedRoomAt || Date.now()) : 0,
      status: state.match && !state.match.ended ? "playing" : "waiting",
      ts: Date.now()
    }).catch(() => {});
  }

  function syncLobbyFromPresence(presenceObj) {
    if (!presenceObj || typeof presenceObj !== "object") return;
    const entries = [];
    Object.values(presenceObj).forEach(list => {
      if (Array.isArray(list)) list.forEach(item => { if (item && item.id) entries.push(item); });
    });
    // Keep any local bots in current room
    state.rooms.forEach(r => {
      const capCandidates = entries.filter(e => e.roomId === r.id && typeof e.maxPlayers === "number");
      if (capCandidates.length) {
        const bestCap = capCandidates.sort((a, b) => (b.capTs || 0) - (a.capTs || 0))[0];
        if ((bestCap.capTs || 0) >= (r._capTs || 0) || r._capTs === undefined) {
          r.maxPlayers = Math.max(2, Math.min(MAX_PLAYERS, Number(bestCap.maxPlayers) || MAX_PLAYERS));
          r._capTs = bestCap.capTs || 0;
        }
      }
            const durCandidates = entries.filter(e => e.roomId === r.id && typeof e.matchDuration === "number");
      if (durCandidates.length) {
        const bestDur = durCandidates.sort((a, b) => (b.durTs || 0) - (a.durTs || 0))[0];
        if ((bestDur.durTs || 0) >= (r._durTs || 0) || r._durTs === undefined) {
          r.matchDuration = Number(bestDur.matchDuration);
          r._durTs = bestDur.durTs || 0;
        }
      }
      const cap = Math.max(2, Math.min(MAX_PLAYERS, Number(r.maxPlayers) || MAX_PLAYERS));
      const bots = r.players.filter(p => p.isBot);
      const humans = entries.filter(e => e.roomId === r.id).sort((a, b) => String(a.id).localeCompare(String(b.id))).slice(0, Math.max(0, cap - bots.length));
      r.players = humans.concat(bots).slice(0, cap);
      if (humans.length) {
        const byJoin = [...humans].sort((a, b) => {
          const ja = Number(a.joinedAt || a.ts || 0);
          const jb = Number(b.joinedAt || b.ts || 0);
          if (ja !== jb) return ja - jb;
          return String(a.id).localeCompare(String(b.id));
        });
        r.hostId = byJoin[0].id;
      } else {
        r.hostId = null;
      }
      const seekerHumans = humans.filter(h => h.preferredRole === "seeker").sort((a, b) => String(a.id).localeCompare(String(b.id)));
      const canonicalClaim = seekerHumans.length ? seekerHumans[0].id : null;
      r.seekerTakenBy = canonicalClaim;
      if (r.players.length >= cap && humans.some(h => h.status === "playing")) {
        r.status = "playing";
      }
    });
    ensureUniquePlayerNames(entries);
    syncRoleButtons();
    if (state.screen === "lobby") renderLobby();
    if (state.currentRoomId) {
      syncWaitingOverlay();
      // Auto-start disabled: host manually triggers Start Match.
    }
  }

  function sendNetPacket(kind, payload) {
    const msg = JSON.stringify({ kind, party: partyCode, sender: clientId, ts: Date.now(), payload });
    if (channel) { try { channel.postMessage({ type: "net_pkt", raw: msg }); } catch (_) {} }
    try { localStorage.setItem(SYNC_STORAGE_KEY + "_pkt_" + partyCode, msg); } catch (_) {}
    if (roomChannel && supaOnline) {
      try {
        roomChannel.send({ type: "broadcast", event: "game", payload: { kind, sender: clientId, payload } });
      } catch (_) {}
    }
  }

  function handleNetPacket(raw) {
    try {
      const pkt = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (!pkt || pkt.sender === clientId) return;
      if (pkt.kind === "rooms_sync" && pkt.payload && Array.isArray(pkt.payload.rooms)) {
        applyRemoteRooms(pkt.payload.rooms);
      } else if (pkt.kind === "match_countdown" && pkt.payload) {
        const { roomId } = pkt.payload;
        const room = state.rooms.find(r => r.id === roomId);
        if (room && state.currentRoomId === roomId && (!state.match || state.match.ended)) {
          scheduleMatchStart(room);
        }
      } else if (pkt.kind === "match_start" && pkt.payload) {
        const { roomId, players, seekerId, spawns, durationSec, endsAt } = pkt.payload;
        const room = state.rooms.find(r => r.id === roomId);
        if (room && state.currentRoomId === roomId && (!state.match || state.match.ended)) {
          clearStartCountdown();
          startMatch(room, { players, seekerId, spawns, durationSec, endsAt });
        }
      } else if (pkt.kind === "player_state" && state.match && pkt.payload) {
        let ps = pkt.payload;
        const mCur = state.match;
        const curRoomId = (mCur.room && mCur.room.id) || state.currentRoomId;
        if (ps.roomId && curRoomId && ps.roomId !== curRoomId) return;
        const matchCap = Math.max(2, Math.min(MAX_PLAYERS, Number(mCur.room && mCur.room.maxPlayers) || MAX_PLAYERS));
        let target = mCur.players.find(p => p.id === ps.id);
        if (!target && ps.id) {
          if (mCur.players.length >= matchCap) {
            const botIdx = mCur.players.findIndex(p => p.isBot);
            if (botIdx !== -1) {
              const evicted = mCur.players[botIdx];
              mCur.players.splice(botIdx, 1);
              const bMesh = playerMeshes.get(evicted.id);
              if (bMesh) { scene.remove(bMesh); playerMeshes.delete(evicted.id); }
            } else {
              return;
            }
          }
          target = {
            id: ps.id, name: ps.name || "Ally", isBot: false, role: ps.role || "hider",
            x: ps.x, y: ps.y, z: ps.z, tx: ps.x, ty: ps.y, tz: ps.z, tyaw: ps.yaw || 0,
            vy: 0, grounded: true, yaw: ps.yaw || 0, caught: !!ps.caught,
            dashCd: 0, dashTimer: 0, skillCd: 0, veilTimer: ps.veilTimer || 0, scanTimer: 0, botTimer: 0, botAngle: 0,
            _lastPktTs: Date.now()
          };
          mCur.players.push(target);
          rebuildPlayerMeshes();
        }
        if (target) target._lastPktTs = Date.now();
        if (target && target.id === clientId && ps.hooked) {
          target.x = ps.x; target.z = ps.z; target.y = ps.y ?? target.y;
          target.tx = ps.x; target.tz = ps.z;
          target._hookLockTimer = 0.6;
        }
        if (target && target.id !== clientId) {
          const m = state.match;
          if (ps.role === "seeker") {
            if (!m.seekerId) {
              m.seekerId = target.id;
            } else if (m.seekerId !== target.id) {
              ps = { ...ps, role: "hider" };
            }
          }
          const dtNet = Math.max(0.016, (Date.now() - (target._lastPktTs || Date.now())) / 1000);
          if (target._lastPktTs) {
            target.vx = Math.max(-18, Math.min(18, (ps.x - (target.tx ?? ps.x)) / dtNet));
            target.vz = Math.max(-18, Math.min(18, (ps.z - (target.tz ?? ps.z)) / dtNet));
          }
          target._lastPktTs = Date.now();
          if (ps.hooked) {
            target.tx = ps.x; target.ty = ps.y; target.tz = ps.z; target.tyaw = ps.yaw || 0;
            target.x = ps.x; target.y = ps.y; target.z = ps.z;
            target._hookLockTimer = 0.6;
          } else if (!target._hookLockTimer || target._hookLockTimer <= 0) {
            target.tx = ps.x; target.ty = ps.y; target.tz = ps.z; target.tyaw = ps.yaw || 0;
          }
          if (target._netInit === undefined) {
            if (ps.hooked || !target._hookLockTimer || target._hookLockTimer <= 0) {
              target.x = ps.x; target.y = ps.y; target.z = ps.z; target.yaw = ps.yaw || 0;
            }
            target._netInit = true;
          }
          if (ps.caught) target.caught = true; target.veilTimer = ps.veilTimer || 0;
          if ((ps.scanTimer || 0) > (target.scanTimer || 0)) { target.scanTimer = ps.scanTimer; pulseWaveTimer = 1.35; }
        }
      } else if (pkt.kind === "player_caught" && state.match && pkt.payload) {
        const { roomId, targetId } = pkt.payload;
        const mCur = state.match;
        const curRoomId = (mCur.room && mCur.room.id) || state.currentRoomId;
        if (roomId && curRoomId && roomId !== curRoomId) return;
        const target = mCur.players.find(pl => pl.id === targetId);
        if (target && target.role === "hider" && !target.caught) {
          target.caught = true;
          playSfx("caught");
          showBanner(tStr("found_msg", { name: target.name }), 1800);
          renderResultBoard();
        }
      } else if (pkt.kind === "door_toggle" && pkt.payload) {
        const d = doors.find(x => x.id === pkt.payload.id);
        if (d) d.open = !!pkt.payload.open;
      } else if (pkt.kind === "post_game_choice" && pkt.payload) {
        const { playerId, choice } = pkt.payload;
        if (playerId && choice) applyPostGameChoice(playerId, choice);
      } else if (pkt.kind === "player_leave" && pkt.payload) {
        const pid = pkt.payload.playerId || pkt.sender;
        if (pid && pid !== clientId) removePlayerFromMatch(pid, "broadcast_leave");
      } else if (pkt.kind === "bot_states" && state.match && pkt.payload && Array.isArray(pkt.payload.bots)) {
        const m = state.match;
        const curRoomId = (m.room && m.room.id) || state.currentRoomId;
        if (pkt.payload.roomId && curRoomId && pkt.payload.roomId !== curRoomId) return;
        const matchCap = Math.max(2, Math.min(MAX_PLAYERS, Number(m.room && m.room.maxPlayers) || MAX_PLAYERS));
        const humans = m.players.filter(p => !p.isBot).map(p => p.id).sort();
        const hostId = humans[0];
        const senderIsEarlierHuman = !hostId || (pkt.sender && pkt.sender < clientId && (!hostId || pkt.sender <= hostId));
        if ((hostId && hostId !== clientId && pkt.sender === hostId) || (!hostId && senderIsEarlierHuman)) {
          let rebuilt = false;
          for (const bs of pkt.payload.bots) {
            if (!bs || !bs.id) continue;
            let bot = m.players.find(p => p.id === bs.id);
            if (!bot) {
              if (m.players.length >= matchCap) continue;
              bot = {
                id: bs.id, name: bs.name || "Spirit", isBot: true, role: bs.role || "hider",
                x: bs.x, y: bs.y, z: bs.z, tx: bs.x, ty: bs.y, tz: bs.z, tyaw: bs.yaw || 0,
                vy: 0, grounded: true, yaw: bs.yaw || 0, caught: !!bs.caught,
                dashCd: 0, dashTimer: 0, skillCd: 0, veilTimer: bs.veilTimer || 0, scanTimer: bs.scanTimer || 0,
                botTimer: 0, botAngle: 0, _netInit: true
              };
              m.players.push(bot);
              rebuilt = true;
            }
            const nowMs = Date.now();
            const dtNet = Math.max(0.016, (nowMs - (bot._lastPktTs || nowMs)) / 1000);
            if (bot._lastPktTs && bot._prevBsX !== undefined) {
              bot.vx = Math.max(-16, Math.min(16, (bs.x - bot._prevBsX) / dtNet));
              bot.vz = Math.max(-16, Math.min(16, (bs.z - bot._prevBsZ) / dtNet));
            }
            bot._prevBsX = bs.x;
            bot._prevBsZ = bs.z;
            bot._lastPktTs = nowMs;
            bot._lastBotSyncMs = nowMs;
            bot.tx = bs.x; bot.ty = bs.y ?? 0; bot.tz = bs.z; bot.tyaw = bs.yaw || 0;
            if (!bot._netInit) {
              bot.x = bs.x; bot.y = bs.y ?? 0; bot.z = bs.z; bot.yaw = bs.yaw || 0;
              bot._netInit = true;
            }
            bot.role = bs.role || bot.role;
            bot.caught = !!bs.caught;
            bot.veilTimer = bs.veilTimer || 0;
            bot.scanTimer = bs.scanTimer || 0;
          }
          // Enforce single seeker after bot sync
          if (enforceSingleSeeker(m, m.seekerId)) {
            rebuilt = true;
          }
          if (rebuilt) rebuildPlayerMeshes();
        }
      }
    } catch (_) {}
  }

  let connectSeq = 0;
  let reconnectTimer = null;
  function connectSupabaseRoom(roomId) {
    if (!hasValidSupabaseConfig()) {
      updateSyncPill(false, "Add anon key");
      return;
    }
    const seq = ++connectSeq;
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    try {
      if (!supaClient) supaClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      const prevChannel = roomChannel;
      roomChannel = null;
      supaOnline = false;
      updateSyncPill(false, "Connecting");
      if (prevChannel) {
        prevChannel.unsubscribe().catch(() => {});
        try { supaClient.removeChannel(prevChannel); } catch (_) {}
      }
      const ch = supaClient.channel("aether-veil:" + roomId, {
        config: { broadcast: { self: false }, presence: { key: clientId } }
      });
      ch
        .on("presence", { event: "sync" }, () => {
          if (seq !== connectSeq) return;
          syncLobbyFromPresence(ch.presenceState());
        })
        .on("broadcast", { event: "game" }, ({ payload }) => {
          if (seq !== connectSeq || !payload) return;
          handleNetPacket({ kind: payload.kind, sender: payload.sender, payload: payload.payload });
        })
        .subscribe(async (status, err) => {
          if (seq !== connectSeq) return;
          if (status === "SUBSCRIBED") {
            roomChannel = ch;
            updateSyncPill(true, "Online");
            await trackPresenceState();
          } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
            const msg = (err && err.message) ? err.message : status;
            updateSyncPill(false, msg.slice(0, 18));
            reconnectTimer = setTimeout(() => {
              if (seq === connectSeq && partyCode === roomId) connectSupabaseRoom(roomId);
            }, 2000);
          } else if (status === "CLOSED") {
            // If we were previously online on this same room, auto-rejoin instead of staying stuck on CLOSED
            if (roomChannel === ch) {
              roomChannel = null;
              supaOnline = false;
              updateSyncPill(false, "Reconnecting");
              reconnectTimer = setTimeout(() => {
                if (seq === connectSeq && partyCode === roomId) connectSupabaseRoom(roomId);
              }, 1200);
            }
          }
        });
    } catch (_) {
      updateSyncPill(false, "Offline");
    }
  }

  function initOnlineRelays() {
    const inp = document.getElementById("room-id-input");
    if (inp) {
      inp.value = partyCode;
      inp.addEventListener("change", () => setPartyCode(inp.value, true));
      inp.addEventListener("keydown", e => {
        if (e.key === "Enter") { e.preventDefault(); setPartyCode(inp.value, true); }
      });
    }
    const createBtn = document.getElementById("btn-create-room");
    if (createBtn) {
      createBtn.addEventListener("click", () => {
        const fresh = "AEG-" + Math.random().toString(36).slice(2, 5).toUpperCase();
        setPartyCode(fresh, true);
        showBanner("Created Room ID: " + partyCode, 2200);
        playSfx("click");
      });
    }
    const copyBtn = document.getElementById("btn-copy-room");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const url = new URL(window.location.href);
        url.searchParams.set("room", partyCode);
        const shareText = url.toString();
        try { await navigator.clipboard.writeText(shareText); } catch (_) {}
        showBanner("Copied invite for Room " + partyCode, 2200);
        playSfx("click");
      });
    }
    const refreshBtn = document.getElementById("btn-refresh-lobby");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => refreshLobbyNow(true));
    }
    setPartyCode(partyCode, true);
  }

  const LANGS = ["en", "zh-TW", "vi"];
  const LANG_LABELS = { en: "EN", "zh-TW": "繁中", vi: "VI" };
  const I18N = {
    en: {
      crest_kicker: "THREE REALMS • SINGLE-LAYER 3D",
      game_title: "Aether Veil",
      hero_label: "Player",
      role_auto: "AUTO", role_hider: "HIDER", role_seeker: "SEEKER",
      realm_sync: "Realm Sync", fullscreen: "Fullscreen", fullscreen_short: "FULLSCREEN",
      lobby_foot: "Enterable Houses • Interior Staircases • Smooth Flowing Rivers • Themed Ground Props",
      lobby_btn: "LOBBY", lobby_btn_cap: "Lobby",
      gate_assembly: "GATE ASSEMBLY", your_role: "Your Role:",
      summon_bots: "Summon Spirit Allies", return_lobby: "Return to Lobby",
      chronicle: "CHRONICLE", reenter_gate: "Re-Enter Gate",
      rotate_title: "Rotate to Landscape",
      rotate_desc: "Aether Veil 3D is tuned for landscape Fullscreen play. Tap below to continue in portrait.",
      continue_anyway: "Continue Anyway",
      btn_door: "DOOR", btn_door: "USE", shrine_used: "Sanctuary Shrine attuned — cooldowns reduced!", beacon_used: "Aether Beacon fired — Hiders revealed briefly!", portal_used: "Rift Portal warped you across the realm!", crate_used: "Hid inside cover crate — Veil active!", btn_jump: "JUMP", btn_dash: "DASH",
      skill_veil: "VEIL", skill_pulse: "PULSE", skill_veil_cap: "PRISM VEIL", skill_pulse_cap: "AETHER PULSE",
      ready: "Ready", near: "Near", toggle: "Toggle", roof: "Roof", air: "Air", tower: "Tower",
      hidden_suffix: "Hidden",
      floor_ground: "G", floor_level: "F{n}", floor_roof: "R",
      enter_gate: "Enter Gate", gate_sealed: "Gate Sealed",
      wait_subtitle: "Heroes Assembled: {n}/{max}",
      slot_label: "Slot {n}", empty_slot: "Empty", spirit_tag: " (Spirit)",
      match_hint: "{room}: Open doors to enter houses; use interior stairs for upper storeys!",
      door_walk_hint: "Walk up to a ground door to open/close it.",
      door_opened: "Door opened — walk straight inside!", door_closed: "Door closed.",
      veil_active: "Prism Veil active!", pulse_active: "Aether Pulse — Hiders briefly revealed!",
      found_msg: "{name} was found!",
      win_seeker: "The Seeker caught every Hider!", win_hider: "{n} Hider(s) stayed hidden until dawn!",
      victory: "Victory!", match_complete: "Match Complete", hunter: "Hunter", found: "Found", hidden: "Hidden",
      cam_prefix: "CAM: ", cam_follow: "FOLLOW", cam_still: "STILL",
      room_1_name: "Ashen Manor", room_1_tag: "SCARY REALM",
      room_1_desc: "Single & multi-storey manor wings with interior stairs, flowing river & tombstones.",
      room_2_name: "Dreamland Citadel", room_2_tag: "DREAM REALM",
      room_2_desc: "Horizontal crystal stream, 1–3 storey pastel manors, interior stairs & blossoms.",
      room_3_name: "Neon Grid Hub", room_3_tag: "FUTURE REALM",
      room_3_desc: "Flowing coolant canal, single & multi-storey cyber blocks, stairs & holo-pylons.",
      room_label: "ROOM", new_id: "New ID", copy_link: "Copy Link", refresh_btn: "↻ Refresh",
      match_time: "Match Time:", unlimited: "∞ Unlimited",
      leave_realm_crest: "LEAVE REALM", return_lobby_q: "Return to Lobby?",
      leave_desc: "Your current match progress and gate slot will be released.",
      leave_match: "Leave Match", stay_btn: "Stay",
      result_sync_note: "Choose your next action — status syncs for all players.",
      replay_btn: "Replay", back_to_gate: "Back to Gate",
      waiting_replay: "Waiting for other players to choose Replay...",
      waiting_gate: "Waiting for other players to return to Gate..."
    },
    "zh-TW": {
      crest_kicker: "三大秘境 • 單層 3D",
      game_title: "以太面紗",
      hero_label: "勇者",
      role_auto: "自動", role_hider: "躲藏者", role_seeker: "尋找者",
      realm_sync: "秘境同步", fullscreen: "全螢幕", fullscreen_short: "全螢幕",
      lobby_foot: "可進入房屋 • 室內樓梯 • 平滑流動河川 • 主題地表物件",
      lobby_btn: "大廳", lobby_btn_cap: "返回大廳",
      gate_assembly: "傳送門集結", your_role: "你的身分：",
      summon_bots: "召喚靈魂夥伴", return_lobby: "返回大廳",
      chronicle: "戰績紀錄", reenter_gate: "重新進場",
      rotate_title: "請轉為橫向",
      rotate_desc: "以太面紗 3D 針對橫向全螢幕最佳化；點擊下方可繼續直向遊玩。",
      continue_anyway: "仍要繼續",
      btn_door: "開門", btn_door: "互動", shrine_used: "聖壇共鳴 — 冷卻時間縮短！", beacon_used: "以太信標啟動 — 短暫標記躲藏者！", portal_used: "裂隙傳送門已將你傳送！", crate_used: "躲入掩體箱 — 隱匿啟動！", btn_jump: "跳躍", btn_dash: "衝刺",
      skill_veil: "隱匿", skill_pulse: "脈衝", skill_veil_cap: "稜鏡隱匿", skill_pulse_cap: "以太脈衝",
      ready: "就緒", near: "靠近", toggle: "切換", roof: "屋頂", air: "空中", tower: "高塔",
      hidden_suffix: "未尋獲",
      floor_ground: "1F", floor_level: "{n}F", floor_roof: "頂樓",
      enter_gate: "進入傳送門", gate_sealed: "已滿員",
      wait_subtitle: "已集結 {n}/{max} 位勇者",
      slot_label: "席次 {n}", empty_slot: "空缺", spirit_tag: " (靈魂)",
      match_hint: "{room}：開門進入房屋，走室內樓梯前往樓層！",
      door_walk_hint: "靠近一樓大門即可開關。",
      door_opened: "大門已開 — 直接走進去！", door_closed: "大門已關。",
      veil_active: "稜鏡隱匿啟動！", pulse_active: "以太脈衝 — 短暫標記躲藏者！",
      found_msg: "{name} 被找到了！",
      win_seeker: "尋找者已抓到所有躲藏者！", win_hider: "{n} 位躲藏者撐到破曉！",
      victory: "勝利！", match_complete: "對局結束", hunter: "獵手", found: "已尋獲", hidden: "存活",
      cam_prefix: "鏡頭：", cam_follow: "跟隨", cam_still: "固定",
      room_1_name: "灰燼莊園", room_1_tag: "詭譎秘境",
      room_1_desc: "單層與多層莊園翼樓、室內樓梯、流動河川與墓碑。",
      room_2_name: "夢境堡壘", room_2_tag: "夢幻秘境",
      room_2_desc: "橫向晶流、1–3 層粉彩莊園、室內樓梯與花海。",
      room_3_name: "霓虹網格樞紐", room_3_tag: "未來秘境",
      room_3_desc: "冷卻運河、單多層賽博建築、樓梯與全息尖碑。",
      room_label: "房間", new_id: "新編號", copy_link: "複製連結", refresh_btn: "↻ 重新整理",
      match_time: "對局時間：", unlimited: "∞ 無限",
      leave_realm_crest: "離開秘境", return_lobby_q: "返回大廳？",
      leave_desc: "目前的對局進度與傳送門席次將會釋出。",
      leave_match: "離開對局", stay_btn: "留下",
      result_sync_note: "請選擇下一步行動 — 狀態會同步給所有玩家。",
      replay_btn: "再玩一次", back_to_gate: "返回傳送門",
      waiting_replay: "等待其他玩家選擇再玩一次...",
      waiting_gate: "等待其他玩家返回傳送門..."
    },
    vi: {
      crest_kicker: "BA CÕI • 3D MỘT TẦNG",
      game_title: "Màn Sương Aether",
      hero_label: "Anh hùng",
      role_auto: "TỰ ĐỘNG", role_hider: "ẨN NÁU", role_seeker: "TÌM KIẾM",
      realm_sync: "Đồng bộ cõi", fullscreen: "Toàn màn hình", fullscreen_short: "TOÀN MÀN HÌNH",
      lobby_foot: "Nhà vào được • Cầu thang trong nhà • Sông chảy mượt • Đạo cụ theo chủ đề",
      lobby_btn: "SẢNH", lobby_btn_cap: "Sảnh",
      gate_assembly: "TẬP HỢP CỔNG", your_role: "Vai trò:",
      summon_bots: "Triệu hồi đồng minh", return_lobby: "Về sảnh",
      chronicle: "BIÊN NIÊN", reenter_gate: "Vào lại cổng",
      rotate_title: "Xoay ngang màn hình",
      rotate_desc: "Màn Sương Aether 3D tối ưu cho chế độ ngang toàn màn hình. Chạm để tiếp tục dọc.",
      continue_anyway: "Vẫn tiếp tục",
      btn_door: "CỬA", btn_door: "TÁC", shrine_used: "Đền thờ cộng hưởng — giảm hồi chiêu!", beacon_used: "Hiệu lệnh Aether — lộ diện tạm thời!", portal_used: "Cổng dịch chuyển đã đưa bạn đi!", crate_used: "Nấp trong thùng — bật ẩn thân!", btn_jump: "NHẢY", btn_dash: "LƯỚT",
      skill_veil: "ẨN", skill_pulse: "XUNG", skill_veil_cap: "MÀN ẨN", skill_pulse_cap: "XUNG AETHER",
      ready: "Sẵn sàng", near: "Gần", toggle: "Đóng/Mở", roof: "Mái", air: "Bay", tower: "Tháp",
      hidden_suffix: "Đang ẩn",
      floor_ground: "T0", floor_level: "T{n}", floor_roof: "Mái",
      enter_gate: "Vào cổng", gate_sealed: "Đã đầy",
      wait_subtitle: "Đã tập hợp {n}/{max} anh hùng — Tự bắt đầu khi đủ.",
      slot_label: "Ô {n}", empty_slot: "Trống", spirit_tag: " (Linh hồn)",
      match_hint: "{room}: Mở cửa vào nhà; dùng cầu thang trong nhà lên tầng!",
      door_walk_hint: " lại gần cửa tầng trệt để đóng/mở.",
      door_opened: "Đã mở cửa — đi thẳng vào!", door_closed: "Đã đóng cửa.",
      veil_active: "Màn ẩn lăng kính bật!", pulse_active: "Xung Aether — Lộ diện tạm thời!",
      found_msg: "{name} đã bị phát hiện!",
      win_seeker: "Người tìm đã bắt hết người ẩn!", win_hider: "{n} người ẩn sống sót tới bình minh!",
      victory: "Chiến thắng!", match_complete: "Kết thúc trận", hunter: "Thợ săn", found: "Bị bắt", hidden: "An toàn",
      cam_prefix: "CAM: ", cam_follow: "THEO", cam_still: "TĨNH",
      room_1_name: "Trang Viên Tro", room_1_tag: "CÕI U ÁM",
      room_1_desc: "Nhà 1–3 tầng, cầu thang trong nhà, sông chảy mượt và bia mộ.",
      room_2_name: "Thành Mộng Ảo", room_2_tag: "CÕI MỘNG",
      room_2_desc: "Suối pha lê ngang, biệt thự pastel, cầu thang trong nhà & hoa.",
      room_3_name: "Trung Tâm Lưới", room_3_tag: "CÕI TƯƠNG LAI",
      room_3_desc: "Kênh làm mát, khối cyber nhiều tầng, cầu thang & cột sáng.",
      room_label: "PHÒNG", new_id: "ID mới", copy_link: "Sao chép", refresh_btn: "↻ Làm mới",
      match_time: "Thời gian:", unlimited: "∞ Vô hạn",
      leave_realm_crest: "RỜI CÕI", return_lobby_q: "Quay về sảnh?",
      leave_desc: "Tiến độ trận hiện tại và chỗ ở cổng sẽ được giải phóng.",
      leave_match: "Rời trận", stay_btn: "Ở lại",
      result_sync_note: "Chọn bước tiếp theo — trạng thái đồng bộ cho mọi người.",
      replay_btn: "Chơi lại", back_to_gate: "Về cổng",
      waiting_replay: "Đang chờ người chơi khác chọn Chơi lại...",
      waiting_gate: "Đang chờ người chơi khác về cổng..."
    }
  };
  let currentLang = "en";
  function tStr(key, vars = {}) {
    const dict = I18N[currentLang] || I18N.en;
    let s = dict[key] ?? I18N.en[key] ?? key;
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
    return s;
  }
  function applyLanguage() {
    document.documentElement.lang = currentLang;
    const lbl = LANG_LABELS[currentLang] || "EN";
    const lt = document.getElementById("lang-toggle"); if (lt) lt.textContent = lbl;
    const gl = document.getElementById("btn-game-lang"); if (gl) gl.textContent = lbl;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (k) el.textContent = tStr(k);
    });
    state.rooms.forEach(r => {
      r.name = tStr(`room_${r.id}_name`);
      r.tag = tStr(`room_${r.id}_tag`);
      r.desc = tStr(`room_${r.id}_desc`);
    });
    if (state.screen === "lobby") renderLobby();
    if (state.currentRoomId) {
      const room = state.rooms.find(r => r.id === state.currentRoomId);
      if (room) {
        document.getElementById("hud-room-name").textContent = room.name;
        document.getElementById("wait-room-title").textContent = room.name;
      }
      syncWaitingOverlay();
    }
    const camBtn = document.getElementById("btn-cam-mode");
    if (camBtn) camBtn.textContent = tStr("cam_prefix") + tStr(state.cameraMode === "follow" ? "cam_follow" : "cam_still");
    const activeRoom = state.currentRoomId ? state.rooms.find(r => r.id === state.currentRoomId) : null;
    if (activeRoom && state.match && !state.match.ended) randomizeMatchInteractives(activeRoom.id);
    const me = getMe();
    if (me) {
      document.getElementById("hud-role-badge").textContent = tStr("role_" + me.role);
      document.getElementById("skill-title").textContent = me.role === "seeker" ? tStr("skill_pulse_cap") : tStr("skill_veil_cap");
    }
  }
  function cycleLanguage() {
    const idx = LANGS.indexOf(currentLang);
    currentLang = LANGS[(idx + 1) % LANGS.length];
    applyLanguage();
    playSfx("click");
  }

  const state = {
    screen: "lobby", cameraMode: "follow", playerName: "Player 1", preferredRole: "auto",
    bgmOn: true, sfxOn: true, soundOn: true, currentRoomId: null, joinedRoomAt: 0,
    rooms: [1, 2, 3].map(id => ({ ...THEMES[id], players: [], status: "waiting", maxPlayers: 4, matchDuration: MATCH_DURATION, hostId: null, seekerTakenBy: null })),
    match: null, keys: new Set(), joy: { active: false, dx: 0, dy: 0, pointerId: null }, time: 0
  };

  let audioCtx = null;
  function ensureAudioCtx() {
    try {
      if (window.__aetherAudioCtx && !audioCtx) audioCtx = window.__aetherAudioCtx;
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
        window.__aetherAudioCtx = audioCtx;
      }
      if (audioCtx.state === "suspended" || audioCtx.state === "interrupted") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (_) {
      return null;
    }
  }
  ["pointerdown", "touchstart", "keydown"].forEach(ev => {
    document.addEventListener(ev, () => {
      const ctx = ensureAudioCtx();
      if (ctx && state.bgmOn && state.screen === "game" && state.match && !state.match.ended && !bgmTimer) {
        startBgm(state.match.room.id);
      }
    }, { passive: true });
  });
  let bgmTimer = null;
  let bgmStep = 0;
  let bgmMaster = null;

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function startBgm(themeId = 1) {
    stopBgm();
    if (!state.bgmOn) return;
    try {
      audioCtx = ensureAudioCtx();
      if (!audioCtx) return;
      if (bgmMaster && bgmMaster.context !== audioCtx) bgmMaster = null;
      if (!bgmMaster) {
        bgmMaster = audioCtx.createGain();
        bgmMaster.gain.value = 0.075;
        bgmMaster.connect(audioCtx.destination);
      }
      // Original procedural realm scores: each realm has its own scale, rhythm,
      // bass movement and sustained harmonic bed; no external/copyrighted tracks.
      const scores = {
        1: { // Ashen Manor — eerie D-minor bell motif, low drone and sparse pulse
          melody: [293.66, 220.00, 261.63, 196.00, 174.61, 220.00, 146.83, 196.00],
          bass: [73.42, 87.31, 65.41, 98.00], chord: [146.83, 174.61, 220.00],
          wave: "sine", beat: 610, echo: 0.24
        },
        2: { // Dreamland — warm, floating C-major seventh / pentatonic theme
          melody: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 493.88, 587.33],
          bass: [130.81, 164.81, 196.00, 146.83], chord: [261.63, 329.63, 392.00],
          wave: "sine", beat: 570, echo: 0.38
        },
        3: { // Neon Grid — pulsing G-minor synth arpeggio with a firmer electronic bass
          melody: [392.00, 466.16, 587.33, 698.46, 587.33, 466.16, 349.23, 466.16],
          bass: [98.00, 116.54, 146.83, 87.31], chord: [196.00, 233.08, 293.66],
          wave: "triangle", beat: 390, echo: 0.12
        }
      };
      const score = scores[themeId] || scores[1];
      bgmStep = 0;
      const note = (freq, wave, peak, duration, attack = 0.035, detune = 0) => {
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const env = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        osc.type = wave; osc.frequency.setValueAtTime(freq, now); osc.detune.value = detune;
        filter.type = "lowpass"; filter.frequency.setValueAtTime(themeId === 3 ? 2400 : 1500, now);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(peak, now + attack);
        env.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(filter); filter.connect(env); env.connect(bgmMaster);
        osc.start(now); osc.stop(now + duration + 0.03);
      };
      bgmTimer = setInterval(() => {
        if (!state.bgmOn || state.screen !== "game" || !state.match || state.match.ended) return;
        if (!audioCtx || audioCtx.state === "suspended") return;
        const step = bgmStep++;
        const f = score.melody[step % score.melody.length];
        // Main motif: gentle bell-like tone in the haunted/dream realms, sharper synth in Neon.
        note(f, score.wave, themeId === 3 ? 0.16 : 0.12, themeId === 1 ? 0.58 : 0.48, 0.045);
        if (themeId === 1 && step % 4 === 2) note(f * 0.5, "triangle", 0.035, 0.82, 0.12, -4);
        if (themeId === 2 && step % 2 === 0) note(f * 2, "sine", 0.025, 0.72, 0.18, 3);
        if (themeId === 3 && step % 2 === 0) note(f * 0.5, "square", 0.045, 0.22, 0.008);
        if (step % 4 === 0) {
          const bass = score.bass[(step / 4) % score.bass.length];
          note(bass, themeId === 3 ? "sawtooth" : "triangle", themeId === 3 ? 0.11 : 0.075, 1.55, 0.12);
        }
        if (step % 8 === 0) {
          score.chord.forEach((hz, i) => note(hz, "sine", themeId === 1 ? 0.018 : 0.025, 3.5, 0.55, (i - 1) * 4));
        }
        if (themeId === 3 && step % 4 === 2) note(55, "sine", 0.035, 0.16, 0.006);
      }, score.beat);
    } catch (_) {}
  }

  function playSfx(kind) {
    if (!state.sfxOn) return;
    try {
      audioCtx = ensureAudioCtx(); if (!audioCtx) return;
      const now = audioCtx.currentTime, osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.connect(gain); gain.connect(audioCtx.destination);
      if (kind === "door_open") { osc.type = "triangle"; osc.frequency.setValueAtTime(280, now); osc.frequency.exponentialRampToValueAtTime(620, now + 0.16); gain.gain.setValueAtTime(0.08, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18); osc.start(now); osc.stop(now + 0.19); }
      else if (kind === "door_close") { osc.type = "triangle"; osc.frequency.setValueAtTime(520, now); osc.frequency.exponentialRampToValueAtTime(210, now + 0.15); gain.gain.setValueAtTime(0.08, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16); osc.start(now); osc.stop(now + 0.17); }
      else if (kind === "jump") { osc.type = "sine"; osc.frequency.setValueAtTime(240, now); osc.frequency.exponentialRampToValueAtTime(640, now + 0.14); gain.gain.setValueAtTime(0.07, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15); osc.start(now); osc.stop(now + 0.16); }
      else if (kind === "dash") { osc.type = "sawtooth"; osc.frequency.setValueAtTime(760, now); osc.frequency.exponentialRampToValueAtTime(260, now + 0.12); gain.gain.setValueAtTime(0.06, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13); osc.start(now); osc.stop(now + 0.14); }
      else if (kind === "skill") { osc.type = "sine"; osc.frequency.setValueAtTime(480, now); osc.frequency.exponentialRampToValueAtTime(920, now + 0.24); gain.gain.setValueAtTime(0.08, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25); osc.start(now); osc.stop(now + 0.26); }
      else if (kind === "caught") { osc.type = "sawtooth"; osc.frequency.setValueAtTime(340, now); osc.frequency.exponentialRampToValueAtTime(110, now + 0.32); gain.gain.setValueAtTime(0.09, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34); osc.start(now); osc.stop(now + 0.35); }
      else { osc.type = "sine"; osc.frequency.setValueAtTime(620, now); gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09); osc.start(now); osc.stop(now + 0.1); }
    } catch (_) {}
  }

  const lobbyCanvas = document.getElementById("lobby-canvas"), lctx = lobbyCanvas.getContext("2d");
  function drawLobbyValley() {
    const w = lobbyCanvas.clientWidth || window.innerWidth, h = lobbyCanvas.clientHeight || window.innerHeight;
    const gfx = (typeof graphicsQuality !== "undefined" && graphicsQuality) || "balanced";
    const dprCap = gfx === "high" ? 2 : (gfx === "performance" ? 0.85 : 1.25);
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    if (lobbyCanvas.width !== Math.floor(w * dpr) || lobbyCanvas.height !== Math.floor(h * dpr)) { lobbyCanvas.width = Math.floor(w * dpr); lobbyCanvas.height = Math.floor(h * dpr); }
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sky = lctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#2d4c6e"); sky.addColorStop(0.55, "#6998a8"); sky.addColorStop(1, "#335458");
    lctx.fillStyle = sky; lctx.fillRect(0, 0, w, h);
  }

  function makeFloorTexture(hex, style) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const g = c.getContext("2d"); g.fillStyle = hex; g.fillRect(0, 0, 256, 256);
    
    
    if (style === "neon") {
      const hullMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.8 });
      const glowMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
      for (let di = 0; di < 10; di++) {
        const dx = (Math.random() - 0.5) * 52;
        const dz = (Math.random() - 0.5) * 42;
        const dy = 3.8 + Math.random() * 4.2;
        const dr = new THREE.Group();
        dr.position.set(dx, dy, dz);
        const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), glowMat);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.06, 6, 18), hullMat);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        eye.position.set(0, -0.18, 0.22);
        const coneMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false });
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.55, 4.2, 16, 1, true), coneMat);
        cone.position.set(0, -2.2, 0.45);
        cone.rotation.x = -0.18;
        dr.add(core, ring, eye, cone);
        mapGroup.add(dr);
        neonDrones.push({ group: dr, ring, bx: dx, bz: dz, by: dy, phase: di * 1.35, radius: 3.2 + (di % 4) * 1.6 });
      }
    }

    if (style === "manor") {
      const batMat = new THREE.MeshBasicMaterial({ color: 0x1a1026, side: THREE.DoubleSide });
      const bBodyGeo = new THREE.SphereGeometry(0.14, 6, 6);
      const bwShape = new THREE.Shape();
      bwShape.moveTo(0, 0.06);
      bwShape.quadraticCurveTo(0.26, 0.24, 0.48, 0.08);
      bwShape.quadraticCurveTo(0.34, -0.06, 0.28, -0.14);
      bwShape.quadraticCurveTo(0.16, -0.04, 0.08, -0.14);
      bwShape.quadraticCurveTo(0.02, -0.04, 0, -0.06);
      const bwGeo = new THREE.ShapeGeometry(bwShape);
      for (let bi = 0; bi < 14; bi++) {
        const bx = (Math.random() - 0.5) * 56;
        const bz = (Math.random() - 0.5) * 44;
        const by = 4.2 + Math.random() * 4.5;
        const bat = new THREE.Group();
        bat.position.set(bx, by, bz);
        const body = new THREE.Mesh(bBodyGeo, batMat);
        body.scale.set(0.85, 0.85, 1.5);
        const wL = new THREE.Group();
        const wLMesh = new THREE.Mesh(bwGeo, batMat);
        wLMesh.rotation.x = -Math.PI / 2;
        wLMesh.scale.x = -1;
        wL.add(wLMesh);
        const wR = new THREE.Group();
        const wRMesh = new THREE.Mesh(bwGeo, batMat);
        wRMesh.rotation.x = -Math.PI / 2;
        wR.add(wRMesh);
        bat.add(body, wL, wR);
        mapGroup.add(bat);
        manorBats.push({ group: bat, wL, wR, bx, bz, by, phase: bi * 1.1, radius: 3.5 + (bi % 4) * 1.8 });
      }
    }

    if (style === "dream") {
      c.width = 512; c.height = 512;
      g.fillStyle = hex; g.fillRect(0, 0, 512, 512);
      const dRand = (s) => { const v = Math.sin(s * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
      // Soft dappled meadow patches (light mint, clover green, subtle sunny highlight)
      for (let i = 0; i < 180; i++) {
        const rx = dRand(i * 3.1) * 512;
        const ry = dRand(i * 5.7) * 512;
        const radX = 12 + dRand(i * 2.3) * 32;
        const radY = 10 + dRand(i * 4.9) * 24;
        const pick = i % 3;
        g.fillStyle = pick === 0 ? "rgba(110, 231, 183, 0.44)" : (pick === 1 ? "rgba(16, 185, 129, 0.28)" : "rgba(253, 224, 71, 0.26)");
        g.beginPath();
        g.ellipse(rx, ry, radX, radY, dRand(i * 7.3) * Math.PI, 0, Math.PI * 2);
        g.fill();
      }
      // Subtle scattered grass tufts & tiny pastel blossom specks
      for (let p = 0; p < 220; p++) {
        const px = dRand(p * 11.3 + 40) * 512;
        const py = dRand(p * 13.7 + 70) * 512;
        const pr = 1.6 + dRand(p * 17.1) * 2.8;
        g.fillStyle = p % 5 === 0 ? "rgba(236, 72, 153, 0.56)" : (p % 7 === 0 ? "rgba(250, 204, 21, 0.52)" : "rgba(255, 255, 255, 0.45)");
        g.beginPath();
        g.arc(px, py, pr, 0, Math.PI * 2);
        g.fill();
      }
    } else if (style === "neon") {
      c.width = 512; c.height = 512;
      const ng = c.getContext("2d");
      ng.fillStyle = "#060d1a";
      ng.fillRect(0, 0, 512, 512);
      const pRand = (s) => { const v = Math.sin(s * 91.7 + 173.3) * 43758.5453; return v - Math.floor(v); };

      // Subtle PCB substrate blocks (kept quiet so chipsets & traces lead)
      for (let i = 0; i < 24; i++) {
        const bx = Math.floor(pRand(i * 3.1) * 8) * 64;
        const by = Math.floor(pRand(i * 5.7) * 8) * 64;
        ng.fillStyle = i % 3 === 0 ? "rgba(14, 165, 233, 0.04)" : "rgba(15, 23, 42, 0.18)";
        ng.fillRect(bx + 3, by + 3, 58, 58);
      }

      // Less crowded, clean orthogonal bus traces + precomputed pulse paths
      window._neonTraces = [];
      for (let tIdx = 0; tIdx < 13; tIdx++) {
        let x = Math.floor(pRand(tIdx * 11.3 + 1) * 15) * 32 + 16;
        let y = Math.floor(pRand(tIdx * 17.9 + 2) * 15) * 32 + 16;
        const isCyan = tIdx % 3 !== 0;
        const pts = [{ x, y }];
        ng.strokeStyle = isCyan ? "rgba(34, 211, 238, 0.17)" : "rgba(251, 146, 60, 0.34)";
        ng.lineWidth = isCyan ? 1.25 : 1.9;
        ng.beginPath();
        ng.moveTo(x, y);
        const segs = 2 + Math.floor(pRand(tIdx * 7.1) * 3);
        let prevDir = -1;
        for (let s = 0; s < segs; s++) {
          let dir = Math.floor(pRand(tIdx * 13.7 + s * 29.3) * 4);
          if (prevDir !== -1 && (dir === (prevDir ^ 1))) dir = (dir + 1) % 4;
          const prevX = x, prevY = y;
          const len = (1 + Math.floor(pRand(tIdx * 19.1 + s * 5.3) * 3)) * 32;
          if (dir === 0) x += len;
          else if (dir === 1) x -= len;
          else if (dir === 2) y += len;
          else y -= len;
          x = Math.max(16, Math.min(496, x));
          y = Math.max(16, Math.min(496, y));
          if (x !== prevX || y !== prevY) {
            ng.lineTo(x, y);
            pts.push({ x, y });
            prevDir = dir;
          }
        }
        ng.stroke();
        if (pts.length >= 2) {
          const lens = [];
          let totalLen = 0;
          for (let i = 0; i < pts.length - 1; i++) {
            const segLen = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
            lens.push(segLen);
            totalLen += segLen;
          }
          if (totalLen > 1) {
            window._neonTraces.push({ pts, lens, totalLen, isCyan, speed: 0.24 + pRand(tIdx * 5.9) * 0.24, phase: pRand(tIdx * 8.3) });
          }
        }
        // Subtle via pad & terminal dot
        ng.fillStyle = isCyan ? "rgba(103, 232, 249, 0.18)" : "rgba(253, 186, 116, 0.15)";
        ng.beginPath(); ng.arc(x, y, 2.0, 0, Math.PI * 2); ng.fill();
      }

      // Softer IC microchip silhouettes so pulses & entities stay legible (v131: fewer ground chipsets)
      for (let mIdx = 0; mIdx < 1; mIdx++) {
        const mx = 40 + Math.floor(pRand(mIdx * 23.1 + 9) * 7) * 60;
        const my = 40 + Math.floor(pRand(mIdx * 31.7 + 5) * 7) * 60;
        ng.fillStyle = "rgba(8, 22, 38, 0.56)";
        ng.strokeStyle = "rgba(103, 232, 249, 0.36)";
        ng.lineWidth = 1.5;
        ng.fillRect(mx, my, 42, 32);
        ng.strokeRect(mx, my, 42, 32);
        ng.strokeStyle = "rgba(34, 211, 238, 0.22)";
        ng.lineWidth = 1.0;
        ng.strokeRect(mx + 7, my + 6, 28, 20);
        ng.fillStyle = "rgba(224, 242, 254, 0.95)";
        for (let pin = 4; pin < 38; pin += 7) {
          ng.fillRect(mx + pin, my - 5, 3.5, 5);
          ng.fillRect(mx + pin, my + 32, 3.5, 5);
        }
      }
    } else {
      // Irregular multi-layered organic manor ground (damp earth, moss, fallen leaves, pebbles)
      c.width = 512; c.height = 512;
      g.fillStyle = hex; g.fillRect(0, 0, 512, 512);
      const rand = (seed) => { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
      for (let i = 0; i < 240; i++) {
        const rx = rand(i * 3.1) * 512;
        const ry = rand(i * 5.7) * 512;
        const radX = 10 + rand(i * 2.3) * 34;
        const radY = 8 + rand(i * 4.9) * 26;
        const ang = rand(i * 7.3) * Math.PI;
        const pick = i % 4;
        g.fillStyle = pick === 0 ? "rgba(32, 22, 46, 0.22)" : (pick === 1 ? "rgba(92, 68, 108, 0.14)" : (pick === 2 ? "rgba(38, 66, 52, 0.20)" : "rgba(58, 42, 34, 0.18)"));
        g.beginPath();
        g.ellipse(rx, ry, radX, radY, ang, 0, Math.PI * 2);
        g.fill();
      }
      // Subtle scattered pebbles & fallen autumn leaves
      for (let p = 0; p < 160; p++) {
        const px = rand(p * 11.3 + 50) * 512;
        const py = rand(p * 13.7 + 90) * 512;
        const pr = 1.5 + rand(p * 17.1) * 3.8;
        g.fillStyle = p % 5 === 0 ? "rgba(180, 92, 38, 0.32)" : "rgba(130, 122, 142, 0.26)";
        g.beginPath();
        g.ellipse(px, py, pr * 1.3, pr * 0.85, rand(p * 19.9) * Math.PI, 0, Math.PI * 2);
        g.fill();
      }
    }
    const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(16, 14); return tex;
  }

  function makeRiverTexture(colorHex) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const g = c.getContext("2d");
    const col = new THREE.Color(colorHex);
    const deep = "#" + col.clone().multiplyScalar(0.58).getHexString();
    const mid = "#" + col.clone().multiplyScalar(0.88).getHexString();
    const bright = "#" + col.clone().lerp(new THREE.Color(0xe0f2fe), 0.34).getHexString();

    const grad = g.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0.0, "#d8f0ff");
    grad.addColorStop(0.06, bright);
    grad.addColorStop(0.22, mid);
    grad.addColorStop(0.5, deep);
    grad.addColorStop(0.78, mid);
    grad.addColorStop(0.94, bright);
    grad.addColorStop(1.0, "#d8f0ff");
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 512);

    // Consistent organic caustic ribbons across all realms
    for (let layer = 0; layer < 3; layer++) {
      g.strokeStyle = layer === 0 ? "rgba(224,242,254,0.30)" : (layer === 1 ? "rgba(186,230,253,0.24)" : "rgba(255,255,255,0.38)");
      g.lineWidth = layer === 2 ? 2.0 : 3.6;
      for (let y = 0; y < 512; y += (layer === 2 ? 40 : 28)) {
        g.beginPath();
        for (let x = 0; x <= 512; x += 12) {
          const wave = Math.sin((x / 512) * Math.PI * (2 + layer) + y * 0.04 + layer) * (5 + layer * 2);
          const yy = y + wave;
          if (x === 0) g.moveTo(x, yy); else g.lineTo(x, yy);
        }
        g.stroke();
      }
    }

    // Shore foam streaks along left and right edges
    g.fillStyle = "rgba(240, 249, 255, 0.32)";
    for (let i = 0; i < 42; i++) {
      const sy = (i * 37) % 512;
      const sh = 10 + (i % 4) * 6;
      g.fillRect(4 + (i % 3) * 4, sy, 6 + (i % 5), sh);
      g.fillRect(500 - (i % 3) * 4, (sy + 19) % 512, 6 + (i % 5), sh);
    }

    // Subtle water sparkles
    g.fillStyle = "rgba(255, 255, 255, 0.48)";
    for (let i = 0; i < 55; i++) {
      const sx = 64 + ((i * 73) % 384);
      const sy = (i * 97) % 512;
      g.beginPath();
      g.arc(sx, sy, 1.1 + (i % 3) * 0.65, 0, Math.PI * 2);
      g.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 3.5);
    tex.needsUpdate = true;
    return tex;
  }

  
  const lobbyScreen = document.getElementById("lobby-screen"), gameScreen = document.getElementById("game-screen");
  const roomsGrid = document.getElementById("rooms-grid"), nameInput = document.getElementById("player-name");
  const soundToggle = document.getElementById("sound-toggle"), waitingOverlay = document.getElementById("waiting-overlay");
  const resultOverlay = document.getElementById("result-overlay"), statusBanner = document.getElementById("status-banner");
  const rotateHint = document.getElementById("rotate-hint");

  const mount = document.getElementById("three-mount");
  const GRAPHICS_PRESETS = {
    high: { pixelRatio: 2, shadowSize: 2048, shadowType: THREE.PCFSoftShadowMap, shadows: true },
    balanced: { pixelRatio: 1.25, shadowSize: 1024, shadowType: THREE.PCFShadowMap, shadows: true },
    performance: { pixelRatio: 0.85, shadowSize: 512, shadowType: THREE.PCFShadowMap, shadows: false }
  };
  let graphicsQuality = "balanced";
  try { const savedQuality = localStorage.getItem("aether_veil_graphics_quality"); if (GRAPHICS_PRESETS[savedQuality]) graphicsQuality = savedQuality; } catch (_) {}
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, GRAPHICS_PRESETS[graphicsQuality].pixelRatio));
  renderer.shadowMap.enabled = GRAPHICS_PRESETS[graphicsQuality].shadows; renderer.shadowMap.type = GRAPHICS_PRESETS[graphicsQuality].shadowType;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.24;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.5, 420);
  camera.position.set(0, 56, 46);

  const hemiLight = new THREE.HemisphereLight(0xe6f4ff, 0x5c6970, 1.05); scene.add(hemiLight);
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.7);
  sun.position.set(44, 42, 28); sun.castShadow = true;
  sun.shadow.mapSize.set(GRAPHICS_PRESETS[graphicsQuality].shadowSize, GRAPHICS_PRESETS[graphicsQuality].shadowSize); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.035;
  const sd = 52; sun.shadow.camera.left = -sd; sun.shadow.camera.right = sd; sun.shadow.camera.top = sd; sun.shadow.camera.bottom = -sd;
  sun.shadow.camera.near = 6; sun.shadow.camera.far = 160; scene.add(sun);

  function applyGraphicsQuality(mode, persist = true) {
    if (!GRAPHICS_PRESETS[mode]) mode = "balanced";
    graphicsQuality = mode;
    const preset = GRAPHICS_PRESETS[mode];
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.pixelRatio));
    renderer.shadowMap.enabled = preset.shadows;
    renderer.shadowMap.type = preset.shadowType;
    sun.shadow.mapSize.set(preset.shadowSize, preset.shadowSize);
    sun.shadow.needsUpdate = true;
    if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    renderer.shadowMap.needsUpdate = true;
    const w = mount.clientWidth || window.innerWidth, h = mount.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    document.querySelectorAll(".graphics-choice").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.quality === mode)));
    if (persist) { try { localStorage.setItem("aether_veil_graphics_quality", mode); } catch (_) {} }
    if (typeof drawLobbyValley === "function") drawLobbyValley();
  }
  document.querySelectorAll(".graphics-choice").forEach(btn => btn.addEventListener("click", () => {
    applyGraphicsQuality(btn.dataset.quality);
    playSfx("click");
  }));
  applyGraphicsQuality(graphicsQuality, false);

  const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(5.5, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfff3c4 }));
  sunOrb.visible = false; // hidden to prevent camera-blocking disc in top-down/follow views
  scene.add(sunOrb);

  let mapGroup = new THREE.Group(); scene.add(mapGroup);
  let wallColliders = [];
  let occluders = [];
  let stairRamps = [];
  let roofPlatforms = [];
  let houseZones = [];
  let doors = [];
  let riverZone = { axis: "z", pos: 0, halfW: 3.1 };
  let riverTex = null;
  let riverMesh = null;
  let riverFlowBands = [];
  let stairOccludeMats = [];
  let windTrees = [];
  let grassTufts = [];
  let dreamButterflies = [];
  let manorBats = [];
  let neonDrones = [];
  let windMotes = null;
  let sunShafts = [];
  let accentRings = [];
  let interactives = [];
  let hidingProps = [];

  function addTree(x, z, leafColor, scale = 1, collide = true) {
    if (typeof currentThemeId !== "undefined" && currentThemeId === 1) {
      const deadMat = new THREE.MeshStandardMaterial({ color: 0x2a1f36, roughness: 0.95, transparent: true, opacity: 1 });
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.45 * scale, 0.85 * scale, 0.8 * scale, 6), deadMat);
      root.position.set(x, 0.4 * scale, z); root.castShadow = true;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * scale, 0.48 * scale, 4.2 * scale, 6), deadMat);
      trunk.position.set(x, 2.1 * scale, z); trunk.rotation.z = 0.08 * ((x > 0) ? 1 : -1); trunk.castShadow = true;
      const crown = new THREE.Group();
      crown.position.set(x, 3.6 * scale, z);
      for (let bi = 0; bi < 8; bi++) {
        const ang = (bi / 8) * Math.PI * 2 + (bi % 2) * 0.25;
        const isUpper = bi % 2 === 1;
        const len = (isUpper ? 2.2 : 3.0) * scale;
        const br = new THREE.Mesh(new THREE.ConeGeometry(0.15 * scale, len, 5), deadMat); br.castShadow = true;
        const rad = (isUpper ? 0.65 : 1.05) * scale;
        const by = (isUpper ? 1.55 : 0.65) * scale;
        br.position.set(Math.cos(ang) * rad, by, Math.sin(ang) * rad);
        br.rotation.z = -Math.cos(ang) * (isUpper ? 0.72 : 1.02);
        br.rotation.x = Math.sin(ang) * (isUpper ? 0.72 : 1.02);
        crown.add(br);
        // Sub-twig fork
        const twig = new THREE.Mesh(new THREE.ConeGeometry(0.08 * scale, len * 0.55, 4), deadMat); twig.castShadow = true;
        twig.position.set(Math.cos(ang) * (rad + 0.55 * scale), by + 0.55 * scale, Math.sin(ang) * (rad + 0.55 * scale));
        twig.rotation.z = -Math.cos(ang) * 0.45;
        twig.rotation.x = Math.sin(ang) * 0.45;
        crown.add(twig);
      }
      mapGroup.add(root, trunk, crown);
      windTrees.push({ crown, phase: (x * 0.37 + z * 0.29) });
      occluders.push({ cx: x, cz: z, mats: [deadMat], topY: 5.8 * scale, radius: 4.5 });
      if (collide) wallColliders.push({ minX: x - 0.65 * scale, maxX: x + 0.65 * scale, minZ: z - 0.65 * scale, maxZ: z + 0.65 * scale, minY: 0, topY: 4.5 * scale, blocksLOS: true });
      return;
    }
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b442a, roughness: 0.88, transparent: true, opacity: 1 });
    const rootMat = new THREE.MeshStandardMaterial({ color: 0x54351f, roughness: 0.92, transparent: true, opacity: 1 });
    const baseCol = new THREE.Color(leafColor);
    const leafMat = new THREE.MeshStandardMaterial({ color: baseCol, roughness: 0.72, transparent: true, opacity: 1 });
    const leafDarkMat = new THREE.MeshStandardMaterial({ color: baseCol.clone().multiplyScalar(0.82), roughness: 0.76, transparent: true, opacity: 1 });
    const leafLightMat = new THREE.MeshStandardMaterial({ color: baseCol.clone().lerp(new THREE.Color(0xffffff), 0.14), roughness: 0.68, transparent: true, opacity: 1 });

    const root = new THREE.Mesh(new THREE.CylinderGeometry(0.48 * scale, 0.78 * scale, 0.65 * scale, 7), rootMat);
    root.position.set(x, 0.32 * scale, z); root.castShadow = true; root.receiveShadow = true;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32 * scale, 0.50 * scale, 2.7 * scale, 7), trunkMat);
    trunk.position.set(x, 1.45 * scale, z); trunk.castShadow = true; trunk.receiveShadow = true;

    const crown = new THREE.Group();
    crown.position.set(x, 2.55 * scale, z);
    const tier1 = new THREE.Mesh(new THREE.ConeGeometry(2.35 * scale, 2.3 * scale, 8), leafDarkMat);
    tier1.position.y = 0.85 * scale; tier1.castShadow = true; tier1.receiveShadow = true;
    const tier2 = new THREE.Mesh(new THREE.ConeGeometry(1.85 * scale, 2.2 * scale, 8), leafMat);
    tier2.position.y = 2.05 * scale; tier2.castShadow = true; tier2.receiveShadow = true;
    const tier3 = new THREE.Mesh(new THREE.ConeGeometry(1.2 * scale, 1.9 * scale, 8), leafLightMat);
    tier3.position.y = 3.25 * scale; tier3.castShadow = true; tier3.receiveShadow = true;
    crown.add(tier1, tier2, tier3);

    mapGroup.add(root, trunk, crown);
    windTrees.push({ crown, phase: (x * 0.37 + z * 0.29) });
    occluders.push({ cx: x, cz: z, mats: [trunkMat, rootMat, leafMat, leafDarkMat, leafLightMat], topY: 6.4 * scale, radius: 5.5 });
    if (collide) wallColliders.push({ minX: x - 0.65 * scale, maxX: x + 0.65 * scale, minZ: z - 0.65 * scale, maxZ: z + 0.65 * scale, minY: 0, topY: 2.2 * scale, blocksLOS: false });
  }

  function addMountain(x, z, radius, height, color) {
    const baseCol = new THREE.Color(color);
    const bodyMat = new THREE.MeshStandardMaterial({ color: baseCol, roughness: 0.86, flatShading: true });
    const darkMat = new THREE.MeshStandardMaterial({ color: baseCol.clone().multiplyScalar(0.72), roughness: 0.90, flatShading: true });
    const lightMat = new THREE.MeshStandardMaterial({ color: baseCol.clone().lerp(new THREE.Color(0xffffff), 0.16), roughness: 0.82, flatShading: true });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.72, flatShading: true });

    const grp = new THREE.Group();
    grp.position.set(x, 0, z);
    const rotY = ((x * 0.7 + z * 0.5) % (Math.PI * 2));
    grp.rotation.y = rotY;

    // Stepped broad rocky base
    const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.78, radius * 1.18, height * 0.28, 6), darkMat);
    base.position.y = height * 0.14;
    base.castShadow = true; base.receiveShadow = true;
    grp.add(base);

    // Primary sharp spire peak
    const peak = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.82, height * 0.86, 6), bodyMat);
    peak.position.y = height * 0.58;
    peak.castShadow = true; peak.receiveShadow = true;
    grp.add(peak);

    // Two flanking shoulder peaks for a natural silhouette
    const flankA = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.56, height * 0.62, 5), typeof currentThemeId !== "undefined" && currentThemeId === 1 ? bodyMat : lightMat);
    flankA.position.set(radius * 0.52, height * 0.34, radius * 0.20);
    flankA.rotation.z = -0.10;
    flankA.castShadow = true; flankA.receiveShadow = true;
    grp.add(flankA);

    const flankB = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.48, height * 0.52, 5), darkMat);
    flankB.position.set(-radius * 0.46, height * 0.28, -radius * 0.24);
    flankB.rotation.z = 0.08;
    flankB.castShadow = true; flankB.receiveShadow = true;
    grp.add(flankB);

    // Small foothill boulder collar around the base for natural grounding
    const b1 = new THREE.Mesh(new THREE.DodecahedronGeometry(radius * 0.28, 0), darkMat);
    b1.scale.set(1.2, 0.68, 1.0); b1.position.set(radius * 0.68, height * 0.07, -radius * 0.45);
    const b2 = new THREE.Mesh(new THREE.DodecahedronGeometry(radius * 0.22, 0), lightMat);
    b2.scale.set(1.1, 0.6, 1.15); b2.position.set(-radius * 0.62, height * 0.06, radius * 0.50);
    grp.add(b1, b2);

    // Clean crisp snow/frost crown on Dream & Future realms (aligned snugly to main peak)
    if (typeof currentThemeId === "undefined" || currentThemeId !== 1) {
      const cap = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.28, height * 0.28, 6), capMat);
      cap.position.y = height * 0.875;
      grp.add(cap);
    } else {
      // Clean lighter rocky peak matching Dream & Future mountain silhouette (no pencil-tip cone)
      const crest = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.28, height * 0.28, 6), new THREE.MeshStandardMaterial({ color: 0x6b5f85, roughness: 0.84, flatShading: true }));
      crest.position.y = height * 0.875;
      grp.add(crest);
    }

    mapGroup.add(grp);
  }
  function addGroundProps(style, river) {
    const grassMat = new THREE.MeshStandardMaterial({
      color: style === "dream" ? 0x5eead4 : (style === "neon" ? 0x2dd4bf : 0x52795a),
      roughness: 0.78,
      side: THREE.DoubleSide
    });
    const grassTipMat = new THREE.MeshStandardMaterial({
      color: style === "dream" ? 0xa7f3d0 : (style === "neon" ? 0x67e8f9 : 0x84a98c),
      roughness: 0.72,
      side: THREE.DoubleSide
    });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x646c78, roughness: 0.9 });
    const crystalMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 1.2, roughness: 0.25 });
    const flowerMat = new THREE.MeshStandardMaterial({ color: 0xf9a8d4, emissive: 0xec4899, emissiveIntensity: 0.35 });
    const bladeGeo = new THREE.ConeGeometry(0.24, 1.25, 4);
    bladeGeo.translate(0, 0.625, 0);

    const randDeco = () => Math.random();
    const cols = style === "dream" ? 18 : 14;
    const rows = style === "dream" ? 14 : 11;
    const cellW = (WORLD.halfW * 2 - 6) / cols;
    const cellD = (WORLD.halfD * 2 - 6) / rows;
    const decoCount = cols * rows;
    for (let i = 0; i < decoCount; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const gx = -(WORLD.halfW - 3) + (col + 0.15 + randDeco() * 0.70) * cellW;
      const gz = -(WORLD.halfD - 3) + (row + 0.15 + randDeco() * 0.70) * cellD;
      const nearRiver = river.axis === "z" ? Math.abs(gx - river.pos) < river.width * 0.65 : Math.abs(gz - river.pos) < river.width * 0.65;
      const onHouse = houseZones.some(h => gx >= h.minX - 1.8 && gx <= h.maxX + 1.8 && gz >= h.minZ - 1.8 && gz <= h.maxZ + 1.8) || (typeof currentThemeTowers !== "undefined" && currentThemeTowers.some(tw => Math.abs(gx - tw.x) < tw.w * 0.5 + 1.8 && Math.abs(gz - tw.z) < tw.d * 0.5 + 1.8));
      if (nearRiver || onHouse) continue;

      const rRoll = randDeco();
      if (style === "manor" && rRoll < 0.14) {
        // Jack-o'-lantern pumpkin with glowing eyes
        const pGroup = new THREE.Group();
        pGroup.position.set(gx, 0, gz);
        pGroup.rotation.y = (i * 1.3) % (Math.PI * 2);
        const pBodyMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.55 });
        const pGlowMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
        const pStemMat = new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.9 });
        const pBody = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), pBodyMat);
        pBody.scale.set(1.18, 0.85, 1.18);
        pBody.position.y = 0.42;
        pBody.castShadow = true;
        const pStem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.28, 6), pStemMat);
        pStem.position.y = 0.92;
        const eyeL = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.26, 3), pGlowMat);
        eyeL.position.set(-0.24, 0.54, 0.60);
        eyeL.rotation.x = Math.PI * 0.5;
        const eyeR = eyeL.clone();
        eyeR.position.x = 0.24;
        const nose = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.14, 3), pGlowMat);
        nose.position.set(0, 0.41, 0.63);
        nose.rotation.x = -Math.PI * 0.5;
        const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.15, 0.12), pGlowMat);
        mouth.position.set(0, 0.24, 0.61);
        pGroup.add(pBody, pStem, eyeL, eyeR, nose, mouth);
        mapGroup.add(pGroup);
      } else if (style === "manor" && rRoll >= 0.14 && rRoll < 0.28) {
        const tGroup = new THREE.Group();
        tGroup.position.set(gx, 0, gz);
        tGroup.rotation.y = (randDeco() - 0.5) * 0.6;
        tGroup.rotation.z = (randDeco() - 0.5) * 0.16;
        const tBase = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.24, 0.58), stoneMat);
        tBase.position.y = 0.12;
        const tSlab = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.96, 0.28), stoneMat);
        tSlab.position.y = 0.72; tSlab.castShadow = true;
        const tArch = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.28, 12, 1, false, 0, Math.PI), stoneMat);
        tArch.rotation.z = Math.PI / 2;
        tArch.rotation.y = Math.PI / 2;
        tArch.position.y = 1.20; tArch.castShadow = true;
        const tCrossV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.32), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 }));
        tCrossV.position.set(0, 0.92, 0.02);
        const tCrossH = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.32), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 }));
        tCrossH.position.set(0, 1.00, 0.02);
        tGroup.add(tBase, tSlab, tArch, tCrossV, tCrossH);
        mapGroup.add(tGroup);
      } else if (style === "neon" && rRoll < 0.12) {
        // Secondary futuristic ground prop: low-profile cyber bollard lamp
        const bGroup = new THREE.Group();
        bGroup.position.set(gx, 0, gz);
        bGroup.rotation.y = randDeco() * Math.PI * 2;
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.82, roughness: 0.28 });
        const glowStripMat = new THREE.MeshBasicMaterial({ color: i % 38 === 0 ? 0xa78bfa : 0x22d3ee });
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.14, 6), bodyMat);
        foot.position.y = 0.07;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.96, 0.22), bodyMat);
        post.position.y = 0.54; post.castShadow = true;
        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.14, 0.26), glowStripMat);
        visor.position.y = 0.86;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.10, 0.30), bodyMat);
        cap.position.y = 1.04; cap.rotation.x = 0.18;
        bGroup.add(foot, post, visor, cap);
        mapGroup.add(bGroup);
      } else if (style === "neon" && rRoll >= 0.12 && rRoll < 0.26) {
        // Futuristic crystalline energy cluster & angled metallic fin
        const tGroup = new THREE.Group();
        tGroup.position.set(gx, 0, gz);
        tGroup.rotation.y = randDeco() * Math.PI * 2;
        const finMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.25 });
        const cryMatA = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.9, roughness: 0.15, metalness: 0.4 });
        const cryMatB = new THREE.MeshStandardMaterial({ color: 0x818cf8, emissive: 0x4f46e5, emissiveIntensity: 0.75, roughness: 0.18, metalness: 0.4 });
        const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.62, 0.24, 5), finMat);
        plinth.position.y = 0.12; plinth.castShadow = true;
        const shard1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), cryMatA);
        shard1.scale.set(0.75, 2.2, 0.75);
        shard1.position.set(0, 0.82, 0); shard1.rotation.z = 0.12; shard1.castShadow = true;
        const shard2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), cryMatB);
        shard2.scale.set(0.7, 1.85, 0.7);
        shard2.position.set(0.28, 0.56, 0.14); shard2.rotation.z = -0.35; shard2.castShadow = true;
        const shard3 = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), cryMatA);
        shard3.scale.set(0.65, 1.5, 0.65);
        shard3.position.set(-0.24, 0.48, -0.16); shard3.rotation.x = -0.32; shard3.castShadow = true;
        tGroup.add(plinth, shard1, shard2, shard3);
        mapGroup.add(tGroup);
      } else if (style === "dream" && rRoll < 0.16) {
        // Fairy-tale mushroom toadstool cluster (randomized per match)
        const mGroup = new THREE.Group();
        mGroup.position.set(gx, 0, gz);
        const stalkMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.8 });
        const capColors = [0xf472b6, 0xc084fc, 0xfb7185, 0x38bdf8];
        const capMat = new THREE.MeshStandardMaterial({ color: capColors[i % capColors.length], roughness: 0.5 });
        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.58, 7), stalkMat);
        stalk.position.y = 0.29; stalk.castShadow = true;
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), capMat);
        cap.position.y = 0.52; cap.castShadow = true;
        const spotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        [[0.0, 0.91, 0.0], [0.22, 0.78, 0.14], [-0.22, 0.78, 0.12], [0.16, 0.76, -0.20], [-0.16, 0.76, -0.18]].forEach(([sx, sy, sz]) => {
          const sp = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 6), spotMat);
          sp.scale.set(1.1, 0.45, 1.1);
          sp.position.set(sx, sy, sz);
          mGroup.add(sp);
        });
        mGroup.add(stalk, cap);
        mapGroup.add(mGroup);
      } else if (style === "dream" && rRoll >= 0.16 && rRoll < 0.34) {
        // Multi-petal fairy-tale flower cluster
        const flColors = [0xf472b6, 0xfde047, 0xc084fc, 0x38bdf8, 0xfb7185];
        const flCol = flColors[i % flColors.length];
        const fGroup = new THREE.Group();
        fGroup.position.set(gx, 0, gz);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.65, 5), grassMat);
        stem.position.y = 0.32;
        const center = new THREE.Mesh(new THREE.SphereGeometry(0.12, 7, 7), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        center.position.y = 0.66;
        const pMat = new THREE.MeshBasicMaterial({ color: flCol });
        for (let pi = 0; pi < 5; pi++) {
          const ang = (pi / 5) * Math.PI * 2;
          const petal = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), pMat);
          petal.scale.set(1.2, 0.45, 0.9);
          petal.position.set(Math.cos(ang) * 0.18, 0.64, Math.sin(ang) * 0.18);
          fGroup.add(petal);
        }
        fGroup.add(stem, center);
        mapGroup.add(fGroup);
      } else {
        const tuft = new THREE.Group();
        tuft.position.set(gx, 0.02, gz);
        const bladesInTuft = 3;
        for (let b = 0; b < bladesInTuft; b++) {
          const isFlower = style === "dream" && (i + b) % 9 === 0;
          const mat = isFlower ? flowerMat : (b === 0 ? grassTipMat : grassMat);
          const blade = new THREE.Mesh(bladeGeo, mat);
          const ang = (b / bladesInTuft) * Math.PI * 2 + (i % 5) * 0.35;
          blade.position.set(Math.cos(ang) * 0.28, 0, Math.sin(ang) * 0.28);
          blade.rotation.z = Math.cos(ang) * 0.22;
          blade.rotation.x = Math.sin(ang) * 0.22;
          const sc = 0.72 + ((i * 13 + b * 7) % 10) * 0.065;
          blade.scale.set(sc, sc * (isFlower ? 0.75 : 1.15), sc);
          blade.castShadow = true;
          tuft.add(blade);
        }
        mapGroup.add(tuft);
        grassTufts.push({ mesh: tuft, x: gx, z: gz, phase: i * 0.65 });
      }
    }
  }

  function addStaircase(x, z, w, yBottom, yTop, dir, mat) {
    // dir: "south" (+z), "north" (-z), "east" (+x), "west" (-x)
    const steps = 8, rise = (yTop - yBottom) / steps;
    const len = 4.6, stepDepth = len / steps;
    const stepMats = [];
    for (let s = 0; s < steps; s++) {
      const h = rise * (s + 1);
      const offset = (s + 0.5) * stepDepth - len * 0.5;
      const isX = dir === "east" || dir === "west";
      const sign = (dir === "south" || dir === "east") ? 1 : -1;
      const sx = isX ? x + offset * sign : x;
      const sz = !isX ? z + offset * sign : z;
      const stepMat = mat.clone();
      stepMat.transparent = true;
      stepMat.opacity = 1;
      stepMats.push(stepMat);
      const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(isX ? stepDepth : w, h, !isX ? stepDepth : w), stepMat);
      stepMesh.position.set(sx, yBottom + h * 0.5, sz); stepMesh.castShadow = true; stepMesh.receiveShadow = true;
      mapGroup.add(stepMesh);
    }
    const isX = dir === "east" || dir === "west";
    const sign = (dir === "south" || dir === "east") ? 1 : -1;
    stairRamps.push({
      minX: isX ? Math.min(x, x + sign * len) - 0.6 : x - w * 0.5,
      maxX: isX ? Math.max(x, x + sign * len) + 0.6 : x + w * 0.5,
      minZ: !isX ? Math.min(z, z + sign * len) - 0.6 : z - w * 0.5,
      maxZ: !isX ? Math.max(z, z + sign * len) + 0.6 : z + w * 0.5,
      yBottom, yTop, dir, len, mats: stepMats
    });
    stairOccludeMats.push({ cx: x, cz: z, yBottom, yTop, mats: stepMats });
  }

  let currentThemeId = 1;
  let currentThemeTowers = [];
  function buildThemeMap(themeId) {
    currentThemeId = themeId;
    currentThemeTowers = (THEMES[themeId] && THEMES[themeId].towers) ? THEMES[themeId].towers : [];
    const t = THEMES[themeId] || THEMES[1];
    scene.remove(mapGroup); mapGroup = new THREE.Group(); scene.add(mapGroup);
    wallColliders = []; occluders = []; stairRamps = []; roofPlatforms = []; houseZones = []; doors = [];
    windTrees = []; grassTufts = []; dreamButterflies = []; manorBats = []; neonDrones = []; sunShafts = []; riverFlowBands = []; stairOccludeMats = []; interactives = []; hidingProps = []; windMotes = null;
    riverZone = { axis: t.river.axis, pos: t.river.pos, halfW: t.river.width * 0.5 };

    scene.background = new THREE.Color(t.sky);
    scene.fog = new THREE.FogExp2(t.fog, 0.0028);
    sun.color.setHex(t.sunColor); sun.intensity = t.sunIntensity;
    sunOrb.material.color.setHex(t.sunColor);
    hemiLight.color.setHex(t.hemiSky); hemiLight.groundColor.setHex(t.hemiGround);

    const isNeonFloor = t.propStyle === "neon";
    let neonEmissiveTex = null;
    if (isNeonFloor) {
      const ec = document.createElement("canvas");
      ec.width = 512; ec.height = 512;
      window._neonPulseCanvas = ec;
      window._neonPulseCtx = ec.getContext("2d");
      neonEmissiveTex = new THREE.CanvasTexture(ec);
      neonEmissiveTex.wrapS = neonEmissiveTex.wrapT = THREE.RepeatWrapping;
      neonEmissiveTex.repeat.set(8, 8);
      window._neonPulseTex = neonEmissiveTex;
    } else {
      window._neonPulseCanvas = null;
      window._neonPulseCtx = null;
      window._neonPulseTex = null;
    }
    const floorMat = new THREE.MeshStandardMaterial({
      map: makeFloorTexture(t.groundHex, t.propStyle),
      roughness: isNeonFloor ? 0.86 : 0.78,
      metalness: isNeonFloor ? 0.05 : 0.0,
      emissive: isNeonFloor ? 0x38bdf8 : 0x000000,
      emissiveMap: neonEmissiveTex,
      emissiveIntensity: isNeonFloor ? 0.032 : 0.0
    });
    window._activeFloorMat = isNeonFloor ? floorMat : null;
    const ground = new THREE.Mesh(new THREE.BoxGeometry(WORLD.halfW * 2 + 44, 1.5, WORLD.halfD * 2 + 44), floorMat);
    ground.position.set(0, -0.75, 0); ground.receiveShadow = true; mapGroup.add(ground);

    // Smooth flowing river (no distracting rectangular wave boxes)
    riverTex = makeRiverTexture(t.waterColor);
    const isHorizRiver = t.river.axis === "x";
    const waterMat = new THREE.MeshStandardMaterial({ map: riverTex, color: t.waterColor, roughness: 0.16, metalness: 0.45, transparent: true, opacity: 0.92 });
    // Always build the river along Z so UVs match identically; rotate 90° for horizontal rivers!
    const riverLen = isHorizRiver ? WORLD.halfW * 2 + 12 : WORLD.halfD * 2 + 12;
    const wGeo = new THREE.BoxGeometry(t.river.width, 0.3, riverLen);
    riverMesh = new THREE.Mesh(wGeo, waterMat);
    if (isHorizRiver) riverMesh.rotation.y = Math.PI / 2;
    riverMesh.position.set(t.river.axis === "z" ? t.river.pos : 0, 0.02, t.river.axis === "x" ? t.river.pos : 0);
    riverMesh.receiveShadow = true; mapGroup.add(riverMesh);
    // Natural themed river bank borders along both edges
    const nearBridge = (rx, rz) => t.bridges.some(b => Math.abs(rx - b.x) < b.w * 0.56 && Math.abs(rz - b.z) < b.d * 0.56);
    const rbRand = (s) => { const v = Math.sin(s * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

    if (t.propStyle === "dream") {
      // Dream realm: lush rounded bushes, soft plants & pastel flowers along both river banks
      const bushMatA = new THREE.MeshStandardMaterial({ color: 0x34d399, roughness: 0.78 });
      const bushMatB = new THREE.MeshStandardMaterial({ color: 0x6ee7b7, roughness: 0.76 });
      const stemMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.8 });
      const flColors = [0xf472b6, 0xfde047, 0xc084fc, 0x38bdf8, 0xfb7185];
      const halfSpan = isHorizRiver ? WORLD.halfW : WORLD.halfD;
      [-1, 1].forEach((side, sIdx) => {
        for (let p = -halfSpan; p <= halfSpan; p += 1.65) {
          const jitter = (rbRand(p * 3.1 + sIdx * 17) - 0.5) * 0.55;
          const bankOff = side * (t.river.width * 0.5 + 0.58 + rbRand(p * 5.7 + sIdx * 31) * 0.48);
          const rx = isHorizRiver ? p + jitter : t.river.pos + bankOff;
          const rz = isHorizRiver ? t.river.pos + bankOff : p + jitter;
          if (nearBridge(rx, rz)) continue;
          const sc = 0.65 + rbRand(p * 7.3 + sIdx * 43) * 0.55;
          const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62 * sc, 1), (Math.round(p) + sIdx) % 2 === 0 ? bushMatA : bushMatB);
          bush.scale.set(1.22, 0.58, 1.05);
          bush.position.set(rx, 0.20 * sc, rz);
          bush.castShadow = true; bush.receiveShadow = true;
          mapGroup.add(bush);
          // Scattered flowers & leafy shoots nestled around the bushes
          if (rbRand(p * 11.9 + sIdx * 59) > 0.32) {
            const flMat = new THREE.MeshBasicMaterial({ color: flColors[Math.floor(rbRand(p * 13.7 + sIdx) * flColors.length)] });
            const fx = rx + (rbRand(p * 2.9 + sIdx) - 0.5) * 0.7;
            const fz = rz + (rbRand(p * 4.3 + sIdx) - 0.5) * 0.7;
            const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.52, 5), stemMat);
            stem.position.set(fx, 0.26, fz);
            const blossom = new THREE.Mesh(new THREE.SphereGeometry(0.18, 7, 7), flMat);
            blossom.scale.set(1.2, 0.55, 1.2);
            blossom.position.set(fx, 0.54, fz);
            mapGroup.add(stem, blossom);
          }
        }
      });
    } else if (t.propStyle === "manor") {
      // Scary realm: irregular mud mounds, damp swamp moss patches & dark reeds
      const mudMatA = new THREE.MeshStandardMaterial({ color: 0x3b2c26, roughness: 0.96 });
      const mudMatB = new THREE.MeshStandardMaterial({ color: 0x2d2229, roughness: 0.94 });
      const mossMat = new THREE.MeshStandardMaterial({ color: 0x2f4634, roughness: 0.92 });
      const reedMat = new THREE.MeshStandardMaterial({ color: 0x3f4d36, roughness: 0.88 });
      const halfSpan = isHorizRiver ? WORLD.halfW : WORLD.halfD;
      [-1, 1].forEach((side, sIdx) => {
        for (let p = -halfSpan; p <= halfSpan; p += 1.5) {
          const jitter = (rbRand(p * 3.7 + sIdx * 19) - 0.5) * 0.6;
          const bankOff = side * (t.river.width * 0.5 + 0.48 + rbRand(p * 6.1 + sIdx * 29) * 0.55);
          const rx = isHorizRiver ? p + jitter : t.river.pos + bankOff;
          const rz = isHorizRiver ? t.river.pos + bankOff : p + jitter;
          if (nearBridge(rx, rz)) continue;
          const sc = 0.7 + rbRand(p * 8.3 + sIdx * 47) * 0.75;
          const pick = rbRand(p * 9.7 + sIdx * 13);
          const mound = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.68 * sc, 0),
            pick < 0.42 ? mudMatA : (pick < 0.74 ? mudMatB : mossMat)
          );
          mound.scale.set(1.45, 0.18 + rbRand(p * 4.1 + sIdx) * 0.12, 1.25);
          mound.position.set(rx, 0.06, rz);
          mound.rotation.y = rbRand(p * 5.3 + sIdx) * Math.PI * 2;
          mound.receiveShadow = true;
          mapGroup.add(mound);
          // Occasional swamp reed / cattail tufts
          if (rbRand(p * 14.3 + sIdx * 61) > 0.55) {
            for (let ri = 0; ri < 3; ri++) {
              const rh = 0.85 + rbRand(p * 3.3 + ri * 7 + sIdx) * 0.65;
              const reed = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.055, rh, 5), reedMat);
              reed.position.set(rx + (ri - 1) * 0.18, rh * 0.48, rz + (rbRand(p + ri) - 0.5) * 0.24);
              reed.rotation.z = (rbRand(p * 2.1 + ri) - 0.5) * 0.28;
              mapGroup.add(reed);
            }
          }
        }
      });
    } else {
      // Future realm: sleek brushed-steel curb with subtle cyan emissive trim
      const bankW = 1.05;
      const bankMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.65 });
      const bankTrimMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.25, emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      [-1, 1].forEach(side => {
        const bGeo = isHorizRiver ? new THREE.BoxGeometry(riverLen, 0.36, bankW) : new THREE.BoxGeometry(bankW, 0.36, riverLen);
        const bank = new THREE.Mesh(bGeo, bankMat);
        const trimGeo = isHorizRiver ? new THREE.BoxGeometry(riverLen, 0.14, 0.26) : new THREE.BoxGeometry(0.26, 0.14, riverLen);
        const trim = new THREE.Mesh(trimGeo, bankTrimMat);
        const offset = side * (t.river.width * 0.5 + bankW * 0.42);
        const trimOff = side * (t.river.width * 0.5 + 0.12);
        if (isHorizRiver) {
          bank.position.set(0, 0.08, t.river.pos + offset);
          trim.position.set(0, 0.28, t.river.pos + trimOff);
        } else {
          bank.position.set(t.river.pos + offset, 0.08, 0);
          trim.position.set(t.river.pos + trimOff, 0.28, 0);
        }
        bank.receiveShadow = true;
        mapGroup.add(bank, trim);
      });
    }
    const bandMat = new THREE.MeshBasicMaterial({ color: 0xe0f7ff, transparent: true, opacity: 0.16, depthWrite: false });
    const isVertRiver = t.river.axis === "z";
    for (let i = 0; i < 10; i++) {
      const bandGeo = isVertRiver
        ? new THREE.PlaneGeometry(t.river.width * (0.35 + (i % 3) * 0.14), 4.6)
        : new THREE.PlaneGeometry(4.6, t.river.width * (0.35 + (i % 3) * 0.14));
      const band = new THREE.Mesh(bandGeo, bandMat);
      band.rotation.x = -Math.PI / 2;
      const offset = ((i / 10) - 0.5) * (isVertRiver ? WORLD.halfD * 2 : WORLD.halfW * 2);
      const lane = (((i * 7) % 5) - 2) * (t.river.width * 0.13);
      band.position.set(isVertRiver ? t.river.pos + lane : offset, 0.19, isVertRiver ? offset : t.river.pos + lane);
      band.visible = false;
    }

    // Per-realm ambient particles (ash/snow, blossom petals, neon data motes)
    const moteCount = 130;
    const motePos = new Float32Array(moteCount * 3);
    const motePhase = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() * 2 - 1) * WORLD.halfW;
      motePos[i * 3 + 1] = 0.6 + Math.random() * 5.2;
      motePos[i * 3 + 2] = (Math.random() * 2 - 1) * WORLD.halfD;
      motePhase[i] = Math.random() * Math.PI * 2;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const makeMoteSprite = (kind) => {
      const mc = document.createElement("canvas"); mc.width = 64; mc.height = 64;
      const mg = mc.getContext("2d");
      mg.clearRect(0, 0, 64, 64);
      if (kind === "petal") {
        // Cherry/fairy-tale petal shape
        mg.fillStyle = "#fbcfe8";
        mg.beginPath();
        mg.moveTo(32, 8);
        mg.bezierCurveTo(54, 18, 52, 46, 32, 56);
        mg.bezierCurveTo(12, 46, 10, 18, 32, 8);
        mg.fill();
      } else if (kind === "ember") {
        // Spooky glowing ember / ash flake
        const gGrad = mg.createRadialGradient(32, 32, 2, 32, 32, 28);
        gGrad.addColorStop(0, "rgba(255,215,150,0.95)");
        gGrad.addColorStop(0.5, "rgba(251,146,60,0.55)");
        gGrad.addColorStop(1, "rgba(124,45,18,0)");
        mg.fillStyle = gGrad;
        mg.beginPath(); mg.arc(32, 32, 28, 0, Math.PI * 2); mg.fill();
      } else {
        // Futuristic crisp data diamond/glyph
        mg.strokeStyle = "#67e8f9"; mg.lineWidth = 4;
        mg.beginPath(); mg.moveTo(32, 6); mg.lineTo(58, 32); mg.lineTo(32, 58); mg.lineTo(6, 32); mg.closePath(); mg.stroke();
        mg.fillStyle = "rgba(34,211,238,0.45)"; mg.fill();
      }
      return new THREE.CanvasTexture(mc);
    };
    const moteKind = themeId === 1 ? "ember" : (themeId === 2 ? "petal" : "glyph");
    const moteSprite = makeMoteSprite(moteKind);
    const moteColor = themeId === 1 ? 0xfdba74 : (themeId === 2 ? 0xf9a8d4 : 0x38bdf8);
    const moteMat = new THREE.PointsMaterial({ color: moteColor, map: moteSprite, alphaTest: 0.05, size: themeId === 2 ? 0.95 : (themeId === 1 ? 0.85 : 0.78), transparent: true, opacity: 0.88, depthWrite: false });
    windMotes = new THREE.Points(moteGeo, moteMat);
    windMotes.userData = { themeId, phase: motePhase };
    mapGroup.add(windMotes);

    // Sunlight shafts
    const shaftMat = new THREE.MeshBasicMaterial({ color: t.sunColor, transparent: true, opacity: 0.075, depthWrite: false, side: THREE.DoubleSide });
    for (let i = 0; i < 4; i++) {
      const shaft = new THREE.Mesh(new THREE.PlaneGeometry(11, 44), shaftMat);
      shaft.position.set(-22 + i * 16, 16, -6 + (i % 2) * 12);
      shaft.rotation.set(0.28, 0.18, -0.58);
      mapGroup.add(shaft);
      if (t.propStyle === "manor") { shaft.visible = false; } else { sunShafts.push({ mesh: shaft, baseX: shaft.position.x, phase: i * 1.3 }); }
    }

    // Border mountains & trees
    for (let x = -46; x <= 46; x += 10) {
      addMountain(x, -WORLD.halfD - 11, 7.5 + (Math.abs(x) % 5), 14 + (Math.abs(x) % 9), t.mtnColor);
      addMountain(x, WORLD.halfD + 11, 7.5 + (Math.abs(x) % 4), 13 + (Math.abs(x) % 8), t.mtnColor);
      addTree(x + 3, -WORLD.halfD - 3.2, t.treeLeaf, 1.15, false);
      addTree(x - 3, WORLD.halfD + 3.2, t.treeLeaf, 1.15, false);
    }
    for (let z = -30; z <= 30; z += 9) {
      addMountain(-WORLD.halfW - 11, z, 7.5 + (Math.abs(z) % 4), 15 + (Math.abs(z) % 8), t.mtnColor);
      addMountain(WORLD.halfW + 11, z, 7.5 + (Math.abs(z) % 5), 14 + (Math.abs(z) % 9), t.mtnColor);
      addTree(-WORLD.halfW - 3.2, z + 2, t.treeLeaf, 1.15, false);
      addTree(WORLD.halfW + 3.2, z - 2, t.treeLeaf, 1.15, false);
    }

    function makeDreamBrickTexture(baseHex, mortarHex, repeatX, repeatY) {
      const bc = document.createElement("canvas");
      bc.width = 256; bc.height = 256;
      const bg = bc.getContext("2d");
      bg.fillStyle = mortarHex;
      bg.fillRect(0, 0, 256, 256);
      const rows = 8, cols = 4;
      const bh = 256 / rows, bw = 256 / cols;
      const pad = 3;
      for (let r = 0; r < rows; r++) {
        const offset = (r % 2) * (bw * 0.5);
        for (let c = -1; c <= cols; c++) {
          const x = c * bw + offset;
          const y = r * bh;
          bg.fillStyle = baseHex;
          bg.globalAlpha = 0.96;
          bg.fillRect(x + pad, y + pad * 0.5, bw - pad * 2, bh - pad);
          bg.globalAlpha = 1;
          bg.fillStyle = "rgba(255,255,255,0.24)";
          bg.fillRect(x + pad, y + pad * 0.5, bw - pad * 2, 2.5);
          bg.fillStyle = "rgba(76,29,149,0.16)";
          bg.fillRect(x + pad, y + bh - pad * 0.5 - 2, bw - pad * 2, 2);
        }
      }
      bg.globalAlpha = 1;
      const tex = new THREE.CanvasTexture(bc);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      if (renderer && renderer.capabilities && renderer.capabilities.getMaxAnisotropy) {
        tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      }
      return tex;
    }
    const dreamBrickTex = t.propStyle === "dream" ? makeDreamBrickTexture("#f9d6ea", "#6d4c7d", 1, 1) : null;
    function makeWeatheredPlankTexture() {
      // Broad, irregular vertical bark-like oak ridges. The pattern avoids
      // evenly spaced plank seams so the walls read as natural timber trunks.
      const canvas = document.createElement("canvas");
      canvas.width = 512; canvas.height = 512;
      const ctx = canvas.getContext("2d");
      const base = ctx.createLinearGradient(0, 0, 512, 0);
      base.addColorStop(0, "#302015"); base.addColorStop(0.5, "#51351f"); base.addColorStop(1, "#2b1b12");
      ctx.fillStyle = base; ctx.fillRect(0, 0, 512, 512);
      let seed = 73421;
      const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      const barkTones = ["#704a2b", "#805735", "#5e3d25", "#91643b", "#684326", "#79502e"];
      // Five large, gently wandering vertical oak growth columns with oval profiles.
      const centers = [48, 151, 255, 359, 466];
      for (let i = 0; i < centers.length; i++) {
        const cx = centers[i] + (rand() - 0.5) * 20;
        const width = 78 + rand() * 34;
        const tone = barkTones[Math.floor(rand() * barkTones.length)];
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx - width * 0.35, -8);
        for (let y = 0; y <= 520; y += 28) {
          const wobble = Math.sin(y * 0.018 + i * 1.7) * 8 + Math.sin(y * 0.043 + i) * 3 + (rand() - 0.5) * 7;
          ctx.lineTo(cx - width * 0.48 + wobble, y);
        }
        for (let y = 520; y >= -8; y -= 28) {
          const wobble = Math.sin(y * 0.018 + i * 1.7 + 0.8) * 8 + Math.sin(y * 0.043 + i + 1) * 3 + (rand() - 0.5) * 7;
          ctx.lineTo(cx + width * 0.48 + wobble, y);
        }
        ctx.closePath();
        ctx.fillStyle = tone; ctx.fill();
        // Soft raised center and dark natural edges give each ridge an oval bark form.
        const shade = ctx.createLinearGradient(cx - width * 0.5, 0, cx + width * 0.5, 0);
        shade.addColorStop(0, "rgba(18,11,7,0.55)"); shade.addColorStop(0.22, "rgba(18,11,7,0.08)");
        shade.addColorStop(0.52, "rgba(226,178,119,0.18)"); shade.addColorStop(0.82, "rgba(18,11,7,0.12)"); shade.addColorStop(1, "rgba(12,8,5,0.48)");
        ctx.fillStyle = shade; ctx.fill();
        // Long, broken grain channels follow the irregular growth direction.
        for (let g = 0; g < 7; g++) {
          const gx = cx - width * 0.34 + rand() * width * 0.68;
          ctx.beginPath(); ctx.moveTo(gx, -5);
          ctx.bezierCurveTo(gx - 12 + rand() * 8, 150, gx + 12 - rand() * 8, 340, gx + (rand() - 0.5) * 12, 518);
          ctx.strokeStyle = g % 2 ? "rgba(25,14,8,0.30)" : "rgba(224,177,118,0.22)";
          ctx.lineWidth = 2 + rand() * 4; ctx.stroke();
        }
        // Occasional elongated knots, not a repeated decorative pattern.
        if (i === 1 || i === 3) {
          const ky = 110 + rand() * 300;
          ctx.strokeStyle = "rgba(27,15,8,0.48)"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.ellipse(cx, ky, 11 + rand() * 5, 27 + rand() * 12, 0.08, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = "rgba(216,166,105,0.25)"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(cx, ky, 5, 17, 0.08, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      }
      // Fine bark flecks and short cracks add natural surface variation.
      for (let i = 0; i < 180; i++) {
        const x = rand() * 512, y = rand() * 512;
        ctx.strokeStyle = rand() > 0.5 ? "rgba(20,12,7,0.22)" : "rgba(231,188,132,0.12)";
        ctx.lineWidth = 1 + rand() * 2;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rand() - 0.5) * 8, y + 5 + rand() * 22); ctx.stroke();
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(1, 1);
      if (renderer && renderer.capabilities && renderer.capabilities.getMaxAnisotropy) tex.anisotropy = Math.min(2, renderer.capabilities.getMaxAnisotropy());
      return tex;
    }
    const cabinPlankTex = t.propStyle === "manor" ? makeWeatheredPlankTexture() : null;
    const houseMat = t.propStyle === "dream"
      ? new THREE.MeshStandardMaterial({ map: dreamBrickTex, bumpMap: dreamBrickTex, bumpScale: 0.08, roughness: 0.72, transparent: true, opacity: 1 })
      : (t.propStyle === "manor"
        ? new THREE.MeshStandardMaterial({ map: cabinPlankTex, bumpMap: cabinPlankTex, bumpScale: 0.22, roughness: 0.96, transparent: true, opacity: 1 })
        : new THREE.MeshStandardMaterial({ color: t.houseHex, roughness: 0.74, transparent: true, opacity: 1 }));
    const roofMat = new THREE.MeshStandardMaterial({ color: t.roofHex, roughness: 0.65, transparent: true, opacity: 1 });
    const doorMat = new THREE.MeshStandardMaterial({ color: t.doorHex, roughness: 0.65 });
    const bridgeMat = new THREE.MeshStandardMaterial({ color: t.bridgeColor, roughness: 0.7 });
    const lampMat = new THREE.MeshStandardMaterial({ color: t.lampColor, emissive: t.lampColor, emissiveIntensity: 2.0 });

    function addWall(x, z, w, d, yBase, h, mat, blocksLOS = true) {
      const mMat = mat.clone();
      if ((t.propStyle === "dream" || t.propStyle === "manor") && mMat.map) {
        const wallTex = mMat.map.clone();
        wallTex.needsUpdate = true;
        wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;
        const horizSpan = w >= d ? w : d;
        const tileW = t.propStyle === "manor" ? 14.0 : 4.0;
        const tileH = t.propStyle === "manor" ? 5.0 : 3.2;
        wallTex.repeat.set(Math.max(1, Math.round(horizSpan / tileW)), Math.max(1, Math.round(h / tileH)));
        mMat.map = wallTex;
        mMat.bumpMap = wallTex;
      }
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mMat);
      m.position.set(x, yBase + h * 0.5, z); m.castShadow = true; m.receiveShadow = true; mapGroup.add(m);
      wallColliders.push({ minX: x - w * 0.5, maxX: x + w * 0.5, minZ: z - d * 0.5, maxZ: z + d * 0.5, minY: yBase, topY: yBase + h, blocksLOS });
      occluders.push({ cx: x, cz: z, minX: x - w * 0.5, maxX: x + w * 0.5, minZ: z - d * 0.5, maxZ: z + d * 0.5, mats: [mMat], topY: yBase + h, radius: Math.max(w, d) * 0.42 });
    }

    t.bridges.forEach(b => {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(b.w, 0.45, b.d), bridgeMat);
      deck.position.set(b.x, b.h * 0.5, b.z); deck.castShadow = true; deck.receiveShadow = true; mapGroup.add(deck);
      // Side railings along bridge edges + underside support beam
      const railY = b.h * 0.5 + 0.62;
      const railMat = new THREE.MeshStandardMaterial({
        color: t.propStyle === "manor" ? 0x451a03 : (t.propStyle === "dream" ? 0xfce7f3 : 0x0f172a),
        roughness: t.propStyle === "neon" ? 0.30 : 0.72,
        metalness: t.propStyle === "neon" ? 0.75 : 0.10,
        emissive: t.propStyle === "neon" ? 0x0284c7 : 0x000000,
        emissiveIntensity: t.propStyle === "neon" ? 0.35 : 0.0
      });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.94, 0.32, b.d * 0.86), railMat);
      beam.position.set(b.x, b.h * 0.5 - 0.36, b.z); mapGroup.add(beam);
      if (b.w >= b.d) {
        const rN = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.96, 0.16, 0.18), railMat);
        rN.position.set(b.x, railY, b.z - b.d * 0.44);
        const rS = rN.clone(); rS.position.set(b.x, railY, b.z + b.d * 0.44);
        mapGroup.add(rN, rS);
      } else {
        const rW = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, b.d * 0.96), railMat);
        rW.position.set(b.x - b.w * 0.44, railY, b.z);
        const rE = rW.clone(); rE.position.set(b.x + b.w * 0.44, railY, b.z);
        mapGroup.add(rW, rE);
      }
      // Decorative corner lanterns on each bridge for realm depth & readability
      const bOffsets = [[-b.w * 0.44, -b.d * 0.42], [b.w * 0.44, -b.d * 0.42], [-b.w * 0.44, b.d * 0.42], [b.w * 0.44, b.d * 0.42]];
      bOffsets.forEach(([ox, oz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.35, 6), roofMat);
        post.position.set(b.x + ox, b.h * 0.5 + 0.85, b.z + oz);
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), lampMat);
        orb.position.set(b.x + ox, b.h * 0.5 + 1.62, b.z + oz);
        mapGroup.add(post, orb);
      });
      roofPlatforms.push({ minX: b.x - b.w * 0.5, maxX: b.x + b.w * 0.5, minZ: b.z - b.d * 0.5, maxZ: b.z + b.d * 0.5, topY: b.h * 0.5 + 0.22, isBridge: true });
    });

    const doorGap = 5.2, wallThick = 0.85, storeyH = 3.2;
    t.houses.forEach((hDef, idx) => {
      const { x, z, w, d, storeys = 1, doors: doorSides } = hDef;
      const hw = w * 0.5, hd = d * 0.5;
      const sideLenX = (w - doorGap) * 0.5, sideLenZ = (d - doorGap) * 0.5;
      houseZones.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd });

      const has = s => doorSides.includes(s);
      for (let sIdx = 0; sIdx < storeys; sIdx++) {
        const yBase = sIdx * storeyH;
        const isGround = sIdx === 0;
        if (isGround && has("north")) { addWall(x - doorGap * 0.5 - sideLenX * 0.5, z - hd, sideLenX, wallThick, yBase, storeyH, houseMat, true); addWall(x + doorGap * 0.5 + sideLenX * 0.5, z - hd, sideLenX, wallThick, yBase, storeyH, houseMat, true); }
        else addWall(x, z - hd, w, wallThick, yBase, storeyH, houseMat, true);
        if (isGround && has("south")) { addWall(x - doorGap * 0.5 - sideLenX * 0.5, z + hd, sideLenX, wallThick, yBase, storeyH, houseMat, true); addWall(x + doorGap * 0.5 + sideLenX * 0.5, z + hd, sideLenX, wallThick, yBase, storeyH, houseMat, true); }
        else addWall(x, z + hd, w, wallThick, yBase, storeyH, houseMat, true);
        if (isGround && has("west")) { addWall(x - hw, z - doorGap * 0.5 - sideLenZ * 0.5, wallThick, sideLenZ, yBase, storeyH, houseMat, true); addWall(x - hw, z + doorGap * 0.5 + sideLenZ * 0.5, wallThick, sideLenZ, yBase, storeyH, houseMat, true); }
        else addWall(x - hw, z, wallThick, d, yBase, storeyH, houseMat, true);
        if (isGround && has("east")) { addWall(x + hw, z - doorGap * 0.5 - sideLenZ * 0.5, wallThick, sideLenZ, yBase, storeyH, houseMat, true); addWall(x + hw, z + doorGap * 0.5 + sideLenZ * 0.5, wallThick, sideLenZ, yBase, storeyH, houseMat, true); }
        else addWall(x + hw, z, wallThick, d, yBase, storeyH, houseMat, true);

        if (sIdx > 0) {
          const deckMat = t.propStyle === "manor" ? houseMat.clone() : roofMat.clone();
          const deck = new THREE.Mesh(new THREE.BoxGeometry(w - 0.3, 0.35, d - 0.3), deckMat);
          deck.position.set(x, yBase, z); deck.receiveShadow = true; mapGroup.add(deck);
          roofPlatforms.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, topY: yBase + 0.18, isBridge: false });
          occluders.push({ cx: x, cz: z, minX: x - hw - 1.2, maxX: x + hw + 1.2, minZ: z - hd - 1.2, maxZ: z + hd + 1.2, isDeck: true, mats: [deckMat], topY: yBase + 0.18, radius: Math.max(w, d) * 0.9 });
        }
      }

      const topH = storeys * storeyH;
      const rMat = roofMat.clone();
      if (t.propStyle === "manor" && cabinPlankTex) {
        rMat.map = cabinPlankTex.clone();
        rMat.map.needsUpdate = true;
        rMat.map.repeat.set(Math.max(1, w / 5), Math.max(1, d / 5));
        rMat.bumpMap = rMat.map; rMat.bumpScale = 0.16;
        rMat.color.setHex(0xffffff); rMat.roughness = 0.98; rMat.metalness = 0;
        rMat.needsUpdate = true;
      }
      const hTrimMat = new THREE.MeshStandardMaterial({ color: t.propStyle === "manor" ? 0x2b1b13 : 0xe2e8f0, roughness: t.propStyle === "manor" ? 0.92 : 0.55, metalness: t.propStyle === "manor" ? 0.0 : 0.15, transparent: true, opacity: 1 });
      const hDarkMat = new THREE.MeshStandardMaterial({ color: t.propStyle === "manor" ? 0x26170f : 0x1e293b, roughness: t.propStyle === "manor" ? 0.94 : 0.65, metalness: t.propStyle === "manor" ? 0.0 : 0.25, transparent: true, opacity: 1 });
      const hWinMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 0.65, roughness: 0.3, transparent: true, opacity: 1 });
      // Corner pilasters
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx, sz]) => {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.38, topH, 0.38), hDarkMat);
        pil.position.set(x + sx * hw, topH * 0.5, z + sz * hd);
        mapGroup.add(pil);
      });
      // Base trim plinth along exterior sides (split around doorways so no raised block crosses the threshold)
      const addTrimAlongX = (sideName, tz) => {
        if (!has(sideName)) {
          const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.25, 0.42, 0.22), hDarkMat);
          trim.position.set(x, 0.21, tz);
          mapGroup.add(trim);
        } else {
          const segW = Math.max(0.2, (w + 0.25 - doorGap) * 0.5);
          const offset = doorGap * 0.5 + segW * 0.5;
          const trimL = new THREE.Mesh(new THREE.BoxGeometry(segW, 0.42, 0.22), hDarkMat);
          trimL.position.set(x - offset, 0.21, tz);
          const trimR = trimL.clone();
          trimR.position.set(x + offset, 0.21, tz);
          mapGroup.add(trimL, trimR);
        }
      };
      addTrimAlongX("north", z - hd - 0.12);
      addTrimAlongX("south", z + hd + 0.12);
      // Glowing upper-storey or side windows
      const addFramedWindow = (wx, wy, wz, rotY) => {
        const wg = new THREE.Group();
        wg.position.set(wx, wy, wz);
        wg.rotation.y = rotY;
        const frame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.45, 0.22), hTrimMat);
        const pane = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.18, 0.26), hWinMat);
        const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.22, 0.30), hDarkMat);
        const mullionH = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.12, 0.30), hDarkMat);
        const sill = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.22, 0.42), hDarkMat);
        sill.position.y = -0.76;
        wg.add(frame, pane, mullionV, mullionH, sill);
        mapGroup.add(wg);
      };
      for (let st = 0; st < storeys; st++) {
        const winY = st * storeyH + storeyH * 0.56;
        if (st > 0 || !has("west")) addFramedWindow(x - hw - 0.58, winY, z, Math.PI / 2);
        if (st > 0 || !has("east")) addFramedWindow(x + hw + 0.58, winY, z, Math.PI / 2);
        if (st > 0 || !has("north")) addFramedWindow(x, winY, z - hd - 0.58, 0);
        if (st > 0 || !has("south")) addFramedWindow(x, winY, z + hd + 0.58, 0);
      }
      const roofDeckY = topH + 0.5;
      const houseOccMats = [rMat, hTrimMat, hDarkMat, hWinMat];
      const addRoofCollider = (cx, cz, pw, pd, ph) => {
        wallColliders.push({
          minX: cx - pw * 0.5, maxX: cx + pw * 0.5,
          minZ: cz - pd * 0.5, maxZ: cz + pd * 0.5,
          minY: roofDeckY - 0.1, topY: roofDeckY + ph,
          blocksLOS: false
        });
      };
      // One simple, walkable roof per house. Scary Realm uses weathered planks too;
      // the separate rooftop hut / cone structure has been removed entirely.
      const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.48, d + 0.6), rMat);
      const corniceH = new THREE.Mesh(new THREE.BoxGeometry(w + 0.86, 0.22, d + 0.86), hTrimMat);
      corniceH.position.set(x, topH - 0.10, z); mapGroup.add(corniceH);
      roof.position.set(x, topH + 0.26, z); roof.castShadow = true; roof.receiveShadow = true; mapGroup.add(roof);
      occluders.push({
        cx: x, cz: z,
        minX: x - hw - 1.4, maxX: x + hw + 1.4,
        minZ: z - hd - 1.4, maxZ: z + hd + 1.4,
        isDeck: true,
        mats: houseOccMats,
        topY: roofDeckY + 2.2,
        radius: Math.max(w, d) * 0.75 + 3
      });
      if (t.propStyle === "dream") {
        // Seamless castle battlement parapet + corner turrets merged along the same perimeter
        const merlonMat = new THREE.MeshStandardMaterial({ color: 0xfdf2f8, roughness: 0.62, transparent: true, opacity: 1 });
        const merlonAccentMat = new THREE.MeshStandardMaterial({ color: 0xf5d0fe, roughness: 0.58, metalness: 0.12, transparent: true, opacity: 1 });
        houseOccMats.push(merlonMat, merlonAccentMat);
        const parapetD = 0.56;
        const parapetBaseH = 0.34;
        const merlonH = 0.62, merlonW = 0.94;
        const edgeX = hw - parapetD * 0.5;
        const edgeZ = hd - parapetD * 0.5;
        // Continuous base parapet wall connecting all 4 corner turrets seamlessly
        const baseWallX = new THREE.Mesh(new THREE.BoxGeometry(edgeX * 2, parapetBaseH, parapetD), merlonMat);
        baseWallX.position.set(x, roofDeckY + parapetBaseH * 0.5, z - edgeZ);
        const baseWallS = baseWallX.clone();
        baseWallS.position.z = z + edgeZ;
        baseWallX.castShadow = baseWallX.receiveShadow = baseWallS.castShadow = baseWallS.receiveShadow = true;
        mapGroup.add(baseWallX, baseWallS);
        const baseWallW = new THREE.Mesh(new THREE.BoxGeometry(parapetD, parapetBaseH, edgeZ * 2), merlonMat);
        baseWallW.position.set(x - edgeX, roofDeckY + parapetBaseH * 0.5, z);
        const baseWallE = baseWallW.clone();
        baseWallE.position.x = x + edgeX;
        baseWallW.castShadow = baseWallW.receiveShadow = baseWallE.castShadow = baseWallE.receiveShadow = true;
        mapGroup.add(baseWallW, baseWallE);
        // Crenellation merlons sitting flush on top of the base parapet wall, spanning turret-to-turret
        const merlonTotalH = parapetBaseH + merlonH;
        const spanX = Math.max(1.2, edgeX * 2 - 1.6);
        const countX = Math.max(2, Math.floor(spanX / 1.45));
        for (let i = 0; i < countX; i++) {
          const mx = countX === 1 ? x : (x - spanX * 0.5 + (i / (countX - 1)) * spanX);
          const mN = new THREE.Mesh(new THREE.BoxGeometry(merlonW, merlonH, parapetD), (i % 2 === 0) ? merlonMat : merlonAccentMat);
          mN.position.set(mx, roofDeckY + parapetBaseH + merlonH * 0.5, z - edgeZ);
          const mS = mN.clone();
          mS.position.z = z + edgeZ;
          mN.castShadow = mN.receiveShadow = mS.castShadow = mS.receiveShadow = true;
          mapGroup.add(mN, mS);
          addRoofCollider(mx, z - edgeZ, merlonW, parapetD, merlonTotalH);
          addRoofCollider(mx, z + edgeZ, merlonW, parapetD, merlonTotalH);
        }
        const spanZ = Math.max(1.2, edgeZ * 2 - 1.6);
        const countZ = Math.max(2, Math.floor(spanZ / 1.45));
        for (let i = 0; i < countZ; i++) {
          const mz = countZ === 1 ? z : (z - spanZ * 0.5 + (i / (countZ - 1)) * spanZ);
          const mW = new THREE.Mesh(new THREE.BoxGeometry(parapetD, merlonH, merlonW), (i % 2 === 0) ? merlonMat : merlonAccentMat);
          mW.position.set(x - edgeX, roofDeckY + parapetBaseH + merlonH * 0.5, mz);
          const mE = mW.clone();
          mE.position.x = x + edgeX;
          mW.castShadow = mW.receiveShadow = mE.castShadow = mE.receiveShadow = true;
          mapGroup.add(mW, mE);
          addRoofCollider(x - edgeX, mz, parapetD, merlonW, merlonTotalH);
          addRoofCollider(x + edgeX, mz, parapetD, merlonW, merlonTotalH);
        }
        // 4 corner turrets anchored directly onto the parapet wall intersections
        [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx, sz]) => {
          const tx = x + sx * edgeX;
          const tz = z + sz * edgeZ;
          const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.16, parapetBaseH + 0.06, 1.16), hTrimMat);
          plinth.position.set(tx, roofDeckY + (parapetBaseH + 0.06) * 0.5, tz);
          const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.58, 1.24, 8), merlonMat);
          turret.position.set(tx, roofDeckY + parapetBaseH + 0.62, tz);
          const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.54, 0.16, 8), merlonAccentMat);
          collar.position.set(tx, roofDeckY + parapetBaseH + 1.28, tz);
          const cap = new THREE.Mesh(new THREE.ConeGeometry(0.76, 0.96, 8), rMat);
          cap.position.set(tx, roofDeckY + parapetBaseH + 1.82, tz);
          const spire = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.72, 7), hTrimMat);
          spire.position.set(tx, roofDeckY + parapetBaseH + 2.60, tz);
          plinth.castShadow = turret.castShadow = collar.castShadow = cap.castShadow = spire.castShadow = true;
          plinth.receiveShadow = turret.receiveShadow = collar.receiveShadow = true;
          mapGroup.add(plinth, turret, collar, cap, spire);
        });
      } else if (t.propStyle === "neon") {
        // Layered architectural cyber rooftop: recessed HVAC pods, chamfered trim collar & thin status strip
        const hullMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.38, transparent: true, opacity: 1 });
        const trimMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.82, roughness: 0.28, transparent: true, opacity: 1 });
        const ledMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.85, roughness: 0.25, transparent: true, opacity: 1 });
        houseOccMats.push(hullMat, trimMat, ledMat);
        // Shift HVAC/chimney-style pod to the far corner edge away from the central chipset
        const podX = x + hw * 0.72, podZ = z - hd * 0.68;
        const podW = Math.min(1.85, w * 0.22), podD = Math.min(1.65, d * 0.22);
        const pod = new THREE.Mesh(new THREE.BoxGeometry(podW, 1.05, podD), hullMat);
        pod.position.set(podX, roofDeckY + 0.525, podZ); pod.castShadow = true; pod.receiveShadow = true;
        const podCap = new THREE.Mesh(new THREE.BoxGeometry(podW + 0.22, 0.14, podD + 0.22), trimMat);
        podCap.position.set(podX, roofDeckY + 1.08, podZ);
        const mastX = x - hw * 0.52, mastZ = z - hd * 0.42;
        const basePad = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.32, 1.0), trimMat);
        basePad.position.set(mastX, roofDeckY + 0.16, mastZ);
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.15, 2.1, 8), hullMat);
        mast.position.set(mastX, roofDeckY + 1.25, mastZ);
        // Recessed futuristic SoC / chipset assembly (replaces white line strip)
        const chipGroup = new THREE.Group();
        const pkgMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.78, roughness: 0.32, transparent: true, opacity: 1 });
        const dieMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.90, roughness: 0.22, transparent: true, opacity: 1 });
        const pinMat = new THREE.MeshStandardMaterial({ color: 0xa5f3fc, emissive: 0x00f5ff, emissiveIntensity: 1.35, metalness: 0.2, roughness: 0.2, transparent: true, opacity: 1 });
        houseOccMats.push(pkgMat, dieMat, pinMat);
        const pkgW = Math.min(w * 0.52, 4.4), pkgD = Math.min(d * 0.52, 4.4);
        const pkg = new THREE.Mesh(new THREE.BoxGeometry(pkgW, 0.16, pkgD), pkgMat);
        pkg.position.set(x, roofDeckY + 0.08, z);
        const die = new THREE.Mesh(new THREE.BoxGeometry(pkgW * 0.52, 0.08, pkgD * 0.52), dieMat);
        die.position.set(x, roofDeckY + 0.18, z);
        chipGroup.add(pkg, die);
        const pinCount = 5;
        for (let i = 0; i < pinCount; i++) {
          const px = x - pkgW * 0.38 + (i / (pinCount - 1)) * (pkgW * 0.76);
          const pFront = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.07, 0.36), pinMat);
          pFront.position.set(px, roofDeckY + 0.06, z + pkgD * 0.5 + 0.16);
          const pBack = pFront.clone();
          pBack.position.z = z - pkgD * 0.5 - 0.16;
          chipGroup.add(pFront, pBack);
        }
        // Rooftop etched circuit lines radiating from the chipset with 90-degree doglegs (high-contrast cyan)
        const traceCyanMat = new THREE.MeshStandardMaterial({ color: 0xa5f3fc, emissive: 0x00f5ff, emissiveIntensity: 1.75, roughness: 0.18, metalness: 0.1, transparent: true, opacity: 1 });
        const traceAmberMat = new THREE.MeshStandardMaterial({ color: 0xfdba74, emissive: 0xf97316, emissiveIntensity: 1.15, roughness: 0.22, metalness: 0.18, transparent: true, opacity: 1 });
        houseOccMats.push(traceCyanMat, traceAmberMat);
        const lineW = 0.13, lineH = 0.04, lineY = roofDeckY + 0.032;
        const reachZ = Math.max(0.6, Math.min(hd * 0.82, 7.8) - pkgD * 0.5);
        const reachX = Math.max(0.6, Math.min(hw * 0.82, 7.8) - pkgW * 0.5);
        const addLineSeg = (sx, sz, ex, ez, mat) => {
          const dx = ex - sx, dz = ez - sz;
          const len = Math.max(Math.abs(dx), Math.abs(dz));
          if (len < 0.05) return;
          const isX = Math.abs(dx) >= Math.abs(dz);
          const geo = isX
            ? new THREE.BoxGeometry(len + lineW, lineH, lineW)
            : new THREE.BoxGeometry(lineW, lineH, len + lineW);
          const seg = new THREE.Mesh(geo, mat);
          seg.position.set((sx + ex) * 0.5, lineY, (sz + ez) * 0.5);
          chipGroup.add(seg);
        };
        // Parallel cyan & amber circuit traces along North & South
        [-0.28, 0, 0.28].forEach((frac, ti) => {
          const mat = ti === 1 ? traceAmberMat : traceCyanMat;
          const ox = x + pkgW * frac;
          const jog = (ti - 1) * 0.55;
          const zStartS = z + pkgD * 0.5, zMidS = zStartS + reachZ * 0.5, zEndS = zStartS + reachZ;
          addLineSeg(ox, zStartS, ox, zMidS, mat);
          addLineSeg(ox, zMidS, ox + jog, zMidS, mat);
          addLineSeg(ox + jog, zMidS, ox + jog, zEndS, mat);
          const zStartN = z - pkgD * 0.5, zMidN = zStartN - reachZ * 0.5, zEndN = zStartN - reachZ;
          addLineSeg(ox, zStartN, ox, zMidN, mat);
          addLineSeg(ox, zMidN, ox - jog, zMidN, mat);
          addLineSeg(ox - jog, zMidN, ox - jog, zEndN, mat);
        });
        // Parallel amber & cyan circuit traces along East & West
        [-0.26, 0, 0.26].forEach((frac, ti) => {
          const mat = ti === 1 ? traceCyanMat : traceAmberMat;
          const oz = z + pkgD * frac;
          const jog = (ti - 1) * 0.5;
          const xStartE = x + pkgW * 0.5, xMidE = xStartE + reachX * 0.5, xEndE = xStartE + reachX;
          addLineSeg(xStartE, oz, xMidE, oz, mat);
          addLineSeg(xMidE, oz, xMidE, oz + jog, mat);
          addLineSeg(xMidE, oz + jog, xEndE, oz + jog, mat);
          const xStartW = x - pkgW * 0.5, xMidW = xStartW - reachX * 0.5, xEndW = xStartW - reachX;
          addLineSeg(xStartW, oz, xMidW, oz, mat);
          addLineSeg(xMidW, oz, xMidW, oz - jog, mat);
          addLineSeg(xMidW, oz - jog, xEndW, oz - jog, mat);
        });
        mapGroup.add(pod, podCap, basePad, mast, chipGroup);
        addRoofCollider(podX, podZ, podW + 0.22, podD + 0.22, 1.2);
        addRoofCollider(mastX, mastZ, 1.0, 1.0, 2.2);
      }
      roofPlatforms.push({ minX: x - hw - 0.3, maxX: x + hw + 0.3, minZ: z - hd - 0.3, maxZ: z + hd + 0.3, topY: topH + 0.5, isBridge: false });
      occluders.push({ cx: x, cz: z, minX: x - hw - 1.4, maxX: x + hw + 1.4, minZ: z - hd - 1.4, maxZ: z + hd + 1.4, isDeck: true, mats: [rMat, hTrimMat, hDarkMat, hWinMat], topY: topH + 0.5, radius: Math.max(w, d) * 0.95 });

      // Outdoor & multi-storey staircases to reach upper decks and rooftops cleanly
      if (storeys >= 1) addStaircase(x, z + hd * 0.45, 2.8, 0, storeyH, "north", bridgeMat);
      if (storeys >= 2) addStaircase(x - hw * 0.45, z, 2.8, storeyH, storeyH * 2, "north", bridgeMat);
      if (storeys >= 3) addStaircase(x + hw * 0.45, z, 2.8, storeyH * 2, storeyH * 3, "south", bridgeMat);

      doorSides.forEach((side, dIdx) => {
        const isHoriz = side === "north" || side === "south";
        const dx = side === "west" ? x - hw : (side === "east" ? x + hw : x);
        const dz = side === "north" ? z - hd : (side === "south" ? z + hd : z);
        const pivot = new THREE.Group(); pivot.position.set(dx, 0, dz); pivot.rotation.y = isHoriz ? 0 : Math.PI / 2;
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(doorGap, storeyH, 0.45), doorMat);
        leaf.position.set(0, storeyH * 0.5, 0); leaf.castShadow = true; leaf.receiveShadow = true;
        pivot.add(leaf);
        // Door handle / knob & brass escutcheon at the swinging/latch edge (away from hinge)
        const knobMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xd97706, emissiveIntensity: 0.45, metalness: 0.85, roughness: 0.2 });
        const latchX = -doorGap * 0.40;
        const knobFront = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), knobMat);
        knobFront.position.set(latchX, -0.12, 0.34);
        const knobBack = knobFront.clone();
        knobBack.position.z = -0.34;
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.56, 0.62), knobMat);
        plate.position.set(latchX, -0.12, 0);
        leaf.add(knobFront, knobBack, plate);
        mapGroup.add(pivot);
        const outDir = isHoriz ? (dz >= z ? 1 : -1) : (dx >= x ? 1 : -1);
        doors.push({ id: `door_${idx}_${dIdx}`, x: dx, z: dz, isHoriz, outDir, width: doorGap, height: storeyH, roofY: topH, open: false, openAnim: 0, pivot, leaf });
      });

      const pt = new THREE.PointLight(t.lampColor, 2.4, 16, 1.5); pt.position.set(x, topH - 0.7, z);
      mapGroup.add(pt);
    });

    t.towers.forEach(tw => {
      const tMat = t.propStyle === "dream"
        ? new THREE.MeshStandardMaterial({ map: makeDreamBrickTexture("#" + new THREE.Color(tw.color).getHexString(), "#e9d5ff", 1.5, Math.max(2, Math.round(tw.h / 4))), roughness: 0.70, transparent: true, opacity: 1 })
        : new THREE.MeshStandardMaterial({ color: tw.color, roughness: 0.72, transparent: true, opacity: 1 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(tw.w, tw.h, tw.d), tMat);
      body.position.set(tw.x, tw.h * 0.5, tw.z); body.castShadow = true; body.receiveShadow = true; mapGroup.add(body);
      const trimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55, metalness: 0.2, transparent: true, opacity: 1 });
      const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.3, transparent: true, opacity: 1 });
      const winMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 0.7, roughness: 0.3, transparent: true, opacity: 1 });
      // Stone base plinth
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(tw.w + 0.6, 0.85, tw.d + 0.6), darkTrimMat);
      plinth.position.set(tw.x, 0.425, tw.z); plinth.castShadow = true; plinth.receiveShadow = true; mapGroup.add(plinth);
      // Mid-height trim band
      const band = new THREE.Mesh(new THREE.BoxGeometry(tw.w + 0.42, 0.38, tw.d + 0.42), trimMat);
      band.position.set(tw.x, tw.h * 0.52, tw.z); mapGroup.add(band);
      // Top cornice
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(tw.w + 0.65, 0.45, tw.d + 0.65), trimMat);
      cornice.position.set(tw.x, tw.h - 0.12, tw.z); mapGroup.add(cornice);
      // Corner pilasters
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx, sz]) => {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.45, tw.h, 0.45), darkTrimMat);
        pil.position.set(tw.x + sx * (tw.w * 0.5), tw.h * 0.5, tw.z + sz * (tw.d * 0.5));
        mapGroup.add(pil);
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.65, 0.75), trimMat);
        merlon.position.set(tw.x + sx * (tw.w * 0.42), tw.h + 0.38, tw.z + sz * (tw.d * 0.42));
        mapGroup.add(merlon);
      if (t.propStyle === "manor") {
        // Halloween jack-o'-lantern beacons on tower corners
        const pMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.9, roughness: 0.45 });
        const pump = new THREE.Mesh(new THREE.SphereGeometry(0.46, 10, 8), pMat);
        pump.scale.set(1.15, 0.92, 1.15);
        pump.position.set(tw.x + sx * (tw.w * 0.42), tw.h + 1.05, tw.z + sz * (tw.d * 0.42));
        mapGroup.add(pump);
      } else if (t.propStyle === "dream") {
        // Fairy-tale golden spire tips
        const spireMat = new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.45, metalness: 0.7, roughness: 0.25 });
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.45, 6), spireMat);
        spire.position.set(tw.x + sx * (tw.w * 0.42), tw.h + 1.35, tw.z + sz * (tw.d * 0.42));
        mapGroup.add(spire);
      } else if (t.propStyle === "neon") {
        // 4 Tesla poles at tower corners with stacked insulator rings, glowing spark tips & electricity arcs
        const baseMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.8 });
        const ringMat = new THREE.MeshStandardMaterial({ color: 0x67e8f9, emissive: 0x00f5ff, emissiveIntensity: 1.55, roughness: 0.2, metalness: 0.35 });
        const px = tw.x + sx * (tw.w * 0.40);
        const pz = tw.z + sz * (tw.d * 0.40);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, 2.7, 8), baseMat);
        pole.position.set(px, tw.h + 1.35, pz);
        mapGroup.add(pole);
        for (let ri = 0; ri < 3; ri++) {
          const rad = 0.56 - ri * 0.10;
          const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.06, 6, 16), ri % 2 === 0 ? ringMat : baseMat);
          ring.rotation.x = Math.PI / 2;
          ring.position.set(px, tw.h + 0.72 + ri * 0.58, pz);
          mapGroup.add(ring);
        }
        const topY = tw.h + 2.72;
        const topTorus = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.11, 8, 18), ringMat);
        topTorus.rotation.x = Math.PI / 2;
        topTorus.position.set(px, topY, pz);
        const spark = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 8), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.78 }));
        spark.position.set(px, topY, pz);
        const auraMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false });
        const aura = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), auraMat);
        aura.position.set(px, topY, pz);
        mapGroup.add(topTorus, spark, aura);
        if (!window._teslaSparks) window._teslaSparks = [];
        window._teslaSparks.push({ spark, aura, phase: Math.random() * Math.PI * 2 });
        // Connect vertical crackle arc from top torus down toward the lowest insulator ring
        if (!window._teslaArcs) window._teslaArcs = [];
        const arcSegs = 6;
        const createArc = (a, b, color, jitter, opacity, thickRadius = 0.045) => {
          const positions = new Float32Array((arcSegs + 1) * 3);
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
          const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
          const line = new THREE.Line(geo, mat);
          mapGroup.add(line);
          // Volumetric bolt segments so electric arcs stay thick and highly visible on all WebGL devices
          const boltSegs = [];
          const boltMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: Math.min(1, opacity + 0.08), blending: THREE.AdditiveBlending, depthWrite: false });
          const boltGeo = new THREE.CylinderGeometry(thickRadius, thickRadius, 1, 4);
          for (let s = 0; s < arcSegs; s++) {
            const bm = new THREE.Mesh(boltGeo, boltMat);
            mapGroup.add(bm);
            boltSegs.push(bm);
          }
          window._teslaArcs.push({ line, geo, mat, boltSegs, boltMat, a, b, segs: arcSegs, jitter, baseOpacity: opacity, phase: Math.random() * 10 });
        };
        createArc({ x: px + 0.28, y: topY, z: pz }, { x: px + 0.46, y: tw.h + 0.72, z: pz }, 0x67e8f9, 0.34, 0.95, 0.036);
        if (!tw._teslaTips) tw._teslaTips = [];
        tw._teslaTips.push({ x: px, y: topY, z: pz });
        if (tw._teslaTips.length === 4) {
          const tips = tw._teslaTips;
          // Connect the 4 corner tips in a perimeter loop for bold crackling inter-pole arcs
          const edges = [[0, 1], [1, 3], [3, 2], [2, 0]];
          edges.forEach(([i, j]) => {
            createArc(tips[i], tips[j], 0x38bdf8, 0.62, 0.90, 0.055);
            createArc(tips[i], tips[j], 0xf0f9ff, 0.38, 1.0, 0.030);
          });
        }
      }
      });
      // Glowing arched windows on front/back/sides
      const wy = tw.h * 0.68;
      const wFront = new THREE.Mesh(new THREE.BoxGeometry(tw.w * 0.28, tw.h * 0.18, 0.14), winMat);
      wFront.position.set(tw.x, wy, tw.z + tw.d * 0.5 + 0.04); mapGroup.add(wFront);
      const wBack = wFront.clone(); wBack.position.set(tw.x, wy, tw.z - tw.d * 0.5 - 0.04); mapGroup.add(wBack);
      const wLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, tw.h * 0.18, tw.d * 0.28), winMat);
      wLeft.position.set(tw.x - tw.w * 0.5 - 0.04, wy, tw.z); mapGroup.add(wLeft);
      const wRight = wLeft.clone(); wRight.position.set(tw.x + tw.w * 0.5 + 0.04, wy, tw.z); mapGroup.add(wRight);
      roofPlatforms.push({ minX: tw.x - tw.w * 0.55, maxX: tw.x + tw.w * 0.55, minZ: tw.z - tw.d * 0.55, maxZ: tw.z + tw.d * 0.55, topY: tw.h, isBridge: false });
      wallColliders.push({ minX: tw.x - tw.w * 0.5, maxX: tw.x + tw.w * 0.5, minZ: tw.z - tw.d * 0.5, maxZ: tw.z + tw.d * 0.5, minY: 0, topY: tw.h, blocksLOS: true });
      occluders.push({ cx: tw.x, cz: tw.z, mats: [tMat, trimMat, darkTrimMat, winMat], topY: tw.h + 0.8, radius: Math.max(tw.w, tw.d) * 0.8 + 3 });

      // Towers use jump/dash access; no detached exterior staircase
    });

    t.trees.forEach(([tx, tz], i) => addTree(tx, tz, t.treeLeaf, 0.9 + (i % 3) * 0.15, true));
    
    if (t.propStyle === "manor") {
      // Glowing full moon in the scary realm sky
      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(5.8, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0xfef3c7 })
      );
      moon.position.set(-28, 34, -52);
      const moonHalo = new THREE.Mesh(
        new THREE.SphereGeometry(9.2, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0xc4b5fd, transparent: true, opacity: 0.16, depthWrite: false })
      );
      moonHalo.position.copy(moon.position);
      mapGroup.add(moon, moonHalo);
    }

    addGroundProps(t.propStyle, t.river);
    const style = t.propStyle;
    if (style === "dream") {
      const bfColors = [0xfde047, 0xf472b6, 0x67e8f9, 0xc084fc];
      for (let bi = 0; bi < 18; bi++) {
        const bx = (Math.random() - 0.5) * 52;
        const bz = (Math.random() - 0.5) * 42;
        const bf = new THREE.Group();
        bf.position.set(bx, 1.8 + (bi % 4) * 0.6, bz);
        const col = bfColors[bi % bfColors.length];
        const wMat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
        const bodyMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
        const body = new THREE.Mesh(new THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(0.03, 0.26, 4, 6) : new THREE.CylinderGeometry(0.03, 0.025, 0.30, 6), bodyMat);
        body.rotation.x = Math.PI / 2;
        const wShape = new THREE.Shape();
        wShape.moveTo(0, 0.04);
        wShape.quadraticCurveTo(0.28, 0.28, 0.38, 0.08);
        wShape.quadraticCurveTo(0.32, -0.06, 0.14, -0.04);
        wShape.quadraticCurveTo(0.26, -0.18, 0.16, -0.26);
        wShape.quadraticCurveTo(0.04, -0.22, 0, -0.06);
        const wGeo = new THREE.ShapeGeometry(wShape);
        const wL = new THREE.Group();
        const wLMesh = new THREE.Mesh(wGeo, wMat);
        wLMesh.rotation.x = -Math.PI / 2;
        wLMesh.scale.x = -1;
        wL.add(wLMesh);
        const wR = new THREE.Group();
        const wRMesh = new THREE.Mesh(wGeo, wMat);
        wRMesh.rotation.x = -Math.PI / 2;
        wR.add(wRMesh);
        bf.add(body, wL, wR);
        mapGroup.add(bf);
        dreamButterflies.push({ group: bf, wL, wR, bx, bz, by: bf.position.y, phase: bi * 0.9, radius: 1.8 + (bi % 3) * 1.1 });
      }
    }


    randomizeMatchInteractives(themeId);
  }


  function isClearInteractiveSpot(x, z, placed) {
    if (Math.abs(x) > WORLD.halfW - 4 || Math.abs(z) > WORLD.halfD - 4) return false;
    if (riverZone.axis === "z" && Math.abs(x - riverZone.pos) < riverZone.halfW + 2.2) return false;
    if (riverZone.axis === "x" && Math.abs(z - riverZone.pos) < riverZone.halfW + 2.2) return false;
    for (const h of houseZones) {
      if (x >= h.minX - 2.2 && x <= h.maxX + 2.2 && z >= h.minZ - 2.2 && z <= h.maxZ + 2.2) return false;
    }
    for (const c of wallColliders) {
      if (x >= c.minX - 1.8 && x <= c.maxX + 1.8 && z >= c.minZ - 1.8 && z <= c.maxZ + 1.8) return false;
    }
    for (const p of placed) {
      if (Math.hypot(x - p.x, z - p.z) < 6.5) return false;
    }
    return true;
  }

  function pickInteractiveCoords(count, placed) {
    const coords = [];
    for (let i = 0; i < count; i++) {
      let chosen = null;
      for (let attempt = 0; attempt < 90; attempt++) {
        const x = (Math.random() * 2 - 1) * (WORLD.halfW - 5);
        const z = (Math.random() * 2 - 1) * (WORLD.halfD - 5);
        if (isClearInteractiveSpot(x, z, placed.concat(coords))) {
          chosen = [Math.round(x * 10) / 10, Math.round(z * 10) / 10];
          break;
        }
      }
      if (!chosen) {
        const fallback = [[-26, -18], [26, 18], [-12, -18], [12, 18], [0, -18], [0, 18], [-24, 6], [24, -6]];
        chosen = fallback[i % fallback.length];
      }
      coords.push(chosen);
      placed.push({ x: chosen[0], z: chosen[1] });
    }
    return coords;
  }

  function randomizeMatchInteractives(themeId) {
    for (const it of interactives) {
      if (it.mesh) mapGroup.remove(it.mesh);
      if (it.coreMesh) mapGroup.remove(it.coreMesh);
      if (it.cdRing) mapGroup.remove(it.cdRing);
    }
    interactives = [];
    const placed = [];

    const portalCoords = pickInteractiveCoords(2, placed);
    portalCoords.forEach(([px, pz], idx) => {
      const other = portalCoords[1 - idx];
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.18, 10, 28), new THREE.MeshBasicMaterial({ color: 0xa855f7 }));
      ring.rotation.x = Math.PI / 2; ring.position.set(px, 0.25, pz);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.12, 20), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 }));
      core.position.set(px, 0.18, pz);
      mapGroup.add(ring, core);
      const pCdRing = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.55, 24), new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.0 }));
      pCdRing.rotation.x = -Math.PI / 2; pCdRing.position.set(px, 0.32, pz);
      mapGroup.add(pCdRing);
      interactives.push({ id: `portal_${themeId}_${idx}`, type: "portal", x: px, z: pz, destX: other[0], destZ: other[1], cd: 0, maxCd: 60, mesh: ring, coreMesh: core, cdRing: pCdRing, baseColor: 0xa855f7, baseCoreColor: 0x38bdf8 });
    });

    const shrineCoords = pickInteractiveCoords(2, placed);
    shrineCoords.forEach(([sx, sz], idx) => {
      const shrineMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0284c7, emissiveIntensity: 0.85 });
      const base = new THREE.Group();
      const topCone = new THREE.Mesh(new THREE.ConeGeometry(0.92, 0.85, 12), shrineMat);
      topCone.rotation.x = Math.PI;
      topCone.position.y = 1.35;
      topCone.castShadow = true;
      const botCone = new THREE.Mesh(new THREE.ConeGeometry(0.92, 0.85, 12), shrineMat);
      botCone.position.y = 0.5;
      botCone.castShadow = true;
      const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.35, 10), shrineMat);
      waist.position.y = 0.92;
      base.add(topCone, botCone, waist);
      base.userData.material = shrineMat;
      base.position.set(sx, 0, sz);
      mapGroup.add(base);
      const sCdRing = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.45, 20), new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.0 }));
      sCdRing.rotation.x = -Math.PI / 2; sCdRing.position.set(sx, 0.22, sz);
      mapGroup.add(sCdRing);
      interactives.push({ id: `shrine_${themeId}_${idx}`, type: "shrine", x: sx, z: sz, cd: 0, maxCd: 14, mesh: base, cdRing: sCdRing, baseColor: 0x22d3ee, baseEmissive: 0x0284c7 });
    });

    const beaconCoords = pickInteractiveCoords(2, placed);
    beaconCoords.forEach(([bx, bz], idx) => {
      const beaconMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.85, roughness: 0.3, metalness: 0.45 });
      const pyl = new THREE.Group();
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.88, 0), beaconMat);
      crystal.position.y = 1.55;
      crystal.castShadow = true;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.09, 10, 28), beaconMat);
      halo.rotation.x = Math.PI / 2;
      halo.position.y = 1.25;
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.95, 0.36, 6), beaconMat);
      plinth.position.y = 0.18;
      pyl.add(crystal, halo, plinth);
      pyl.userData.material = beaconMat;
      pyl.position.set(bx, 0, bz);
      mapGroup.add(pyl);
      const bCdRing = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.4, 20), new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.0 }));
      bCdRing.rotation.x = -Math.PI / 2; bCdRing.position.set(bx, 0.24, bz);
      mapGroup.add(bCdRing);
      interactives.push({ id: `beacon_${themeId}_${idx}`, type: "beacon", x: bx, z: bz, cd: 0, maxCd: 18, mesh: pyl, cdRing: bCdRing, baseColor: 0xfbbf24, baseEmissive: 0xd97706 });
    });

    const crateCoords = pickInteractiveCoords(2, placed);
    crateCoords.forEach(([cx, cz], idx) => {
      const crateMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0369a1, emissiveIntensity: 0.65, roughness: 0.35, metalness: 0.25 });
      const cr = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.25, 1.65), crateMat);
      body.position.y = 0.72;
      body.castShadow = true;
      const trimMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x7dd3fc, emissiveIntensity: 0.45, roughness: 0.3 });
      const bandA = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.22, 0.24), trimMat);
      bandA.position.y = 0.72;
      const bandB = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 1.74), trimMat);
      bandB.position.y = 0.72;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.62, 0.22, 6), trimMat);
      cap.position.y = 1.44;
      cr.add(body, bandA, bandB, cap);
      cr.userData.material = crateMat;
      cr.position.set(cx, 0, cz);
      mapGroup.add(cr);
      const cCdRing = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.5, 20), new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.0 }));
      cCdRing.rotation.x = -Math.PI / 2; cCdRing.position.set(cx, 0.2, cz);
      mapGroup.add(cCdRing);
      interactives.push({ id: `crate_${themeId}_${idx}`, type: "crate", x: cx, z: cz, cd: 0, maxCd: 10, mesh: cr, cdRing: cCdRing, baseColor: 0x38bdf8, baseEmissive: 0x0369a1 });
    });
  }

  function pointInRect(x, z, r) { return x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ; }
  function getHouseIndex(x, z) { return houseZones.findIndex(h => pointInRect(x, z, h)); }

  function segmentIntersectsRect(x1, z1, x2, z2, r) {
    const steps = 10;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = x1 + (x2 - x1) * t, sz = z1 + (z2 - z1) * t;
      if (sx >= r.minX && sx <= r.maxX && sz >= r.minZ && sz <= r.maxZ) return true;
    }
    return false;
  }
  function hasLineOfSight(seeker, target) {
    if (!seeker || !target) return true;
    const sHouse = getHouseIndex(seeker.x, seeker.z);
    const tHouse = getHouseIndex(target.x, target.z);
    if (tHouse !== -1 && tHouse !== sHouse) return false;
    for (const c of wallColliders) {
      if (!c.blocksLOS) continue;
      if (target.y >= c.topY - 0.25 && seeker.y >= c.topY - 0.25) continue;
      if (segmentIntersectsRect(seeker.x, seeker.z, target.x, target.z, c)) return false;
    }
    return true;
  }

  const viewRangeRing = new THREE.Mesh(new THREE.RingGeometry(SEEKER_VIEW_RANGE - 0.14, SEEKER_VIEW_RANGE + 0.14, 96), new THREE.MeshBasicMaterial({ color: 0xfb7185, side: THREE.DoubleSide, transparent: true, opacity: 0.58, depthWrite: false, depthTest: true }));
  viewRangeRing.rotation.x = -Math.PI / 2; viewRangeRing.visible = false; scene.add(viewRangeRing);
  const viewRangeFill = new THREE.Mesh(new THREE.CircleGeometry(SEEKER_VIEW_RANGE, 72), new THREE.MeshBasicMaterial({ color: 0xf43f5e, side: THREE.DoubleSide, transparent: true, opacity: 0.0, depthWrite: false }));
  viewRangeFill.rotation.x = -Math.PI / 2; viewRangeFill.visible = false; scene.add(viewRangeFill);
  const pulseWaveRing = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.45, 64), new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0 }));
  pulseWaveRing.rotation.x = -Math.PI / 2; pulseWaveRing.visible = false; scene.add(pulseWaveRing);
  let pulseWaveTimer = 0;
  const revealMarkers = new Map();
  function setRevealMarker(playerId, pos, active) {
    let m = revealMarkers.get(playerId);
    if (!m) {
      m = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.35, 4), new THREE.MeshBasicMaterial({ color: 0xff2d8f }));
      m.rotation.x = Math.PI;
      scene.add(m);
      revealMarkers.set(playerId, m);
    }
    m.visible = !!active;
    if (active && pos) {
      m.position.set(pos.x, pos.y + 3.9, pos.z);
      m.rotation.y += 0.12;
    }
  }

  function createHeroMesh(preset, isSeeker, playerName = "Player") {
    const g = new THREE.Group();
    const baseEmissive = isSeeker ? 0x450a0a : 0x064e3b;
    const baseEmissiveIntensity = 0.32;
    const armorMat = new THREE.MeshStandardMaterial({ color: isSeeker ? 0xdc2626 : preset.armor, emissive: baseEmissive, emissiveIntensity: baseEmissiveIntensity, roughness: 0.68, metalness: 0.06 });
    const trimMat = new THREE.MeshStandardMaterial({ color: isSeeker ? 0xfbbf24 : 0x6ee7b7, roughness: 0.56, metalness: 0.14 });
    const capeMat = new THREE.MeshStandardMaterial({ color: isSeeker ? 0x7f1d1d : preset.cape, roughness: 0.82, side: THREE.DoubleSide });
    const hairMat = new THREE.MeshStandardMaterial({ color: isSeeker ? 0x450a0a : preset.hair, roughness: 0.72 });
    const legMat = new THREE.MeshStandardMaterial({ color: isSeeker ? 0x1f2937 : 0x334155, roughness: 0.78 });
    const bootMat = new THREE.MeshStandardMaterial({ color: isSeeker ? 0x450a0a : 0x1e293b, roughness: 0.72 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffe4d6, roughness: 0.68 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const eyeShineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const blushMat = new THREE.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.58 });

    // Articulated legs with hip & knee joints + rounded boots
    const makeLeg = (sx) => {
      const hip = new THREE.Group();
      hip.position.set(sx * 0.23, 0.74, 0);
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.22, 6, 10), legMat);
      thigh.position.y = -0.18; thigh.castShadow = true; hip.add(thigh);
      const knee = new THREE.Group();
      knee.position.set(0, -0.34, 0);
      const kneeJoint = new THREE.Mesh(new THREE.SphereGeometry(0.115, 8, 8), bootMat);
      knee.add(kneeJoint);
      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.20, 6, 10), legMat);
      shin.position.y = -0.16; shin.castShadow = true; knee.add(shin);
      const boot = new THREE.Mesh(new THREE.SphereGeometry(0.155, 8, 8), bootMat);
      boot.scale.set(1.0, 0.70, 1.35); boot.position.set(0, -0.32, 0.07); knee.add(boot);
      hip.add(knee);
      return { hip, knee };
    };
    const legLO = makeLeg(-1); const legRO = makeLeg(1);
    g.add(legLO.hip, legRO.hip);
    g.userData.legL = legLO.hip; g.userData.legR = legRO.hip;
    g.userData.kneeL = legLO.knee; g.userData.kneeR = legRO.knee;

    // Rounded torso + collar scarf + flowing cape
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.46, 0.52, 8, 12), armorMat);
    torso.scale.set(1.16, 1.0, 0.96); torso.position.y = 1.18; torso.castShadow = true; g.add(torso);
    g.userData.torso = torso;

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.09, 8, 18), trimMat);
    collar.rotation.x = Math.PI / 2; collar.position.y = 1.66; g.add(collar);

    const cape = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 1.02, 2, 3), capeMat);
    cape.position.set(0, 1.15, -0.44); cape.rotation.x = 0.22; cape.castShadow = true; g.add(cape);

    // Articulated arms with shoulder & elbow joints + rounded hands
    const makeArm = (sx) => {
      const sh = new THREE.Group();
      sh.position.set(sx * 0.62, 1.54, 0);
      const pad = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), trimMat);
      sh.add(pad);
      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.20, 6, 8), armorMat);
      upper.position.y = -0.17; upper.castShadow = true; sh.add(upper);
      const elbow = new THREE.Group();
      elbow.position.set(0, -0.32, 0);
      const elJoint = new THREE.Mesh(new THREE.SphereGeometry(0.088, 8, 8), trimMat);
      elbow.add(elJoint);
      const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.18, 6, 8), armorMat);
      forearm.position.y = -0.14; forearm.castShadow = true; elbow.add(forearm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.135, 10, 10), skinMat);
      hand.position.y = -0.28; hand.castShadow = true; elbow.add(hand);
      sh.add(elbow);
      return { sh, elbow };
    };
    const armLO = makeArm(-1); const armRO = makeArm(1);
    g.add(armLO.sh, armRO.sh);
    g.userData.armL = armLO.sh; g.userData.armR = armRO.sh;
    g.userData.elbowL = armLO.elbow; g.userData.elbowR = armRO.elbow;

    // Sculpted cartoon head (slightly larger chibi proportions) + ears + expressive eyes + blush + hair tuft
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 2.14, 0);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.56, 18, 16), skinMat);
    head.scale.set(1.06, 0.98, 1.0); head.castShadow = true; headGroup.add(head);

    const earGeo = new THREE.SphereGeometry(0.13, 8, 8);
    const earL = new THREE.Mesh(earGeo, skinMat); earL.scale.set(0.6, 1.1, 0.8); earL.position.set(-0.56, 0.0, 0); headGroup.add(earL);
    const earR = earL.clone(); earR.position.set(0.56, 0.0, 0); headGroup.add(earR);

    // Expressive eyes + catchlights (facing +Z forward)
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 10), eyeMat); eyeL.scale.set(1.0, 1.25, 0.65); eyeL.position.set(-0.20, 0.04, 0.50);
    const eyeR = eyeL.clone(); eyeR.position.set(0.20, 0.04, 0.50);
    const shineL = new THREE.Mesh(new THREE.SphereGeometry(0.034, 6, 6), eyeShineMat); shineL.position.set(-0.17, 0.09, 0.55);
    const shineR = shineL.clone(); shineR.position.set(0.23, 0.09, 0.55);
    const blushL = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), blushMat); blushL.scale.set(1.3, 0.65, 0.4); blushL.position.set(-0.34, -0.09, 0.44);
    const blushR = blushL.clone(); blushR.position.set(0.34, -0.09, 0.44);
    headGroup.add(eyeL, eyeR, shineL, shineR, blushL, blushR);

    // Hair dome + front bangs + back tuft
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.61, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.64), hairMat);
    hair.position.set(0, 0.07, -0.04); hair.castShadow = true; headGroup.add(hair);
    for (let bi = -1; bi <= 1; bi++) {
      const bang = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.30, 6), hairMat);
      bang.position.set(bi * 0.21, 0.32, 0.47); bang.rotation.x = -0.68; headGroup.add(bang);
    }
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 6), hairMat);
    tuft.position.set(0, 0.26, -0.58); tuft.rotation.x = -1.15; headGroup.add(tuft);
    g.add(headGroup);
    g.userData.headGroup = headGroup;

    const nameSprite = createNameLabelSprite(playerName, isSeeker, preset.labelHex);
    g.add(nameSprite);

    if (isSeeker) {
      const hL = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.96, 7), trimMat); hL.position.set(-0.40, 2.98, 0); hL.rotation.z = 0.32;
      const hR = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.96, 7), trimMat); hR.position.set(0.40, 2.98, 0); hR.rotation.z = -0.32;
      const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), new THREE.MeshBasicMaterial({ color: 0xff2a55 })); beacon.position.set(0, 3.68, 0);
      const auraRing = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.55, 32), new THREE.MeshBasicMaterial({ color: 0xff2a55, side: THREE.DoubleSide, transparent: true, opacity: 0.78 }));
      auraRing.rotation.x = -Math.PI / 2; auraRing.position.set(0, 0.14, 0);
      g.add(hL, hR, beacon, auraRing);
      g.userData.seekerAura = auraRing;
    } else {
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.065, 8, 24), trimMat); halo.position.set(0, 2.96, -0.06); g.add(halo);
      const caughtRing = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.65, 28), new THREE.MeshBasicMaterial({ color: 0xff1e56, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }));
      caughtRing.rotation.x = -Math.PI / 2; caughtRing.position.set(0, 0.14, 0); caughtRing.visible = false;
      g.add(caughtRing);
      g.userData.caughtRing = caughtRing;
      const caughtPin = new THREE.Mesh(new THREE.OctahedronGeometry(0.44, 0), new THREE.MeshBasicMaterial({ color: 0xff1e56 }));
      caughtPin.position.set(0, 3.62, 0); caughtPin.visible = false;
      g.add(caughtPin);
      g.userData.caughtPin = caughtPin;
    }

    [armorMat, trimMat, capeMat, hairMat, bootMat, skinMat].forEach(m => {
      m.userData = { baseEmissive: m.emissive ? m.emissive.getHex() : 0x000000, baseEmissiveIntensity: m.emissiveIntensity ?? 0 };
    });

    g.userData.nameSprite = nameSprite;
    g.userData.presetHex = preset.labelHex;
    g.userData.isSeeker = isSeeker;
    g.userData.playerName = playerName;
    g.userData.lastCaughtState = false;
    g.userData.materials = [armorMat, trimMat, capeMat, hairMat, bootMat, skinMat];
    return g;
  }
  const playerMeshes = new Map();
  function rebuildPlayerMeshes() {
    playerMeshes.forEach(m => scene.remove(m)); playerMeshes.clear();
    if (!state.match) return;
    state.match.players.forEach((p, idx) => { const mesh = createHeroMesh(HERO_PRESETS[idx % HERO_PRESETS.length], p.role === "seeker", p.name); scene.add(mesh); playerMeshes.set(p.id, mesh); });
  }

  function getClaimedSeekerId() {
    if (state.currentRoomId) {
      const r = state.rooms.find(x => x.id === state.currentRoomId);
      if (r) {
        const p = r.players.find(pl => !pl.isBot && pl.preferredRole === "seeker" && pl.id !== clientId);
        if (p) return p.id;
        if (r.seekerTakenBy && r.seekerTakenBy !== clientId) return r.seekerTakenBy;
      }
    }
    for (const r of state.rooms) {
      const p = r.players.find(pl => !pl.isBot && pl.preferredRole === "seeker" && pl.id !== clientId);
      if (p) return p.id;
    }
    return null;
  }
  function syncRoleButtons() {
    const claimedByOther = getClaimedSeekerId();
    if (claimedByOther && state.preferredRole === "seeker") {
      state.preferredRole = "auto";
    }
    document.querySelectorAll(".role-pill").forEach(btn => {
      const isSeekerBtn = btn.dataset.role === "seeker";
      const locked = isSeekerBtn && Boolean(claimedByOther);
      btn.disabled = locked;
      btn.style.opacity = locked ? "0.42" : "";
      btn.style.pointerEvents = locked ? "none" : "";
      btn.classList.toggle("active", btn.dataset.role === state.preferredRole);
    });
  }
  document.querySelectorAll(".role-pill").forEach(btn => btn.addEventListener("click", () => {
    if (btn.disabled) return;
    state.preferredRole = btn.dataset.role;
    syncRoleButtons();
    trackPresenceState();
    broadcastRooms();
    playSfx("click");
  }));
  async function lockLandscape() {
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen().catch(() => {});
      }
      if (screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock("landscape").catch(() => {});
      }
    } catch (_) {}
  }
  function checkOrientation() {
    const active = document.activeElement;
    if (Date.now() < inputFocusGuardUntil) return;
    if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT")) return;
    const isPortrait = window.innerHeight > window.innerWidth;
    rotateHint.classList.toggle("hidden", !isPortrait);
  }
  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {});
      } else {
        await document.exitFullscreen();
      }
    } catch (_) {}
  }

  let openDdMenu = null;
  function closeCustomDropdown() {
    if (openDdMenu && openDdMenu.parentNode) openDdMenu.parentNode.removeChild(openDdMenu);
    openDdMenu = null;
  }
  document.addEventListener("pointerdown", (e) => {
    if (openDdMenu && !openDdMenu.contains(e.target) && !e.target.closest(".aether-dd-btn")) {
      closeCustomDropdown();
    }
  });
  function mountThemedSelect(selectEl, options, onChange) {
    if (!selectEl) return;
    selectEl.style.display = "none";
    const wrap = document.createElement("span");
    wrap.className = "aether-dd-wrap";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "aether-dd-btn";
    const syncLabel = () => {
      const cur = options.find(o => String(o[0]) === String(selectEl.value)) || options[0];
      btn.textContent = cur ? cur[1] : selectEl.value;
    };
    syncLabel();
    btn.addEventListener("pointerdown", (e) => { e.stopPropagation(); });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const wasSame = openDdMenu && openDdMenu.dataset.ownerId === btn.dataset.ddKey;
      closeCustomDropdown();
      if (wasSame) return;
      const rect = btn.getBoundingClientRect();
      const menu = document.createElement("div");
      menu.className = "aether-dd-menu";
      menu.dataset.ownerId = btn.dataset.ddKey || String(Math.random());
      options.forEach(([val, lbl]) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "aether-dd-item" + (String(val) === String(selectEl.value) ? " active" : "");
        item.textContent = lbl;
        item.addEventListener("click", (ev) => {
          ev.stopPropagation();
          selectEl.value = String(val);
          syncLabel();
          closeCustomDropdown();
          onChange(val);
        });
        menu.appendChild(item);
      });
      document.body.appendChild(menu);
      const top = Math.min(window.innerHeight - menu.offsetHeight - 8, rect.bottom + 4);
      const left = Math.max(8, Math.min(window.innerWidth - menu.offsetWidth - 8, rect.left));
      menu.style.top = top + "px";
      menu.style.left = left + "px";
      openDdMenu = menu;
    });
    wrap.appendChild(btn);
    selectEl.parentNode.insertBefore(wrap, selectEl.nextSibling);
  }
  
  const gateMapPreviewCache = {};
  let previewRenderBusy = false;
  function getGateMapPreviewUrl(themeId) {
    if (gateMapPreviewCache[themeId]) return gateMapPreviewCache[themeId];
    const t = THEMES[themeId];
    if (!t || !renderer || !scene || !camera || previewRenderBusy) return "";
    // Only capture when on lobby (avoid disturbing active gameplay)
    if (state.screen !== "lobby") return "";
    try {
      previewRenderBusy = true;
      const prevSize = new THREE.Vector2();
      renderer.getSize(prevSize);
      const prevPos = camera.position.clone();
      const prevRot = camera.rotation.clone();
      const prevAspect = camera.aspect;

      // Render a crisp 3D isometric overview of the actual realm
      const pw = 420, ph = 260;
      buildThemeMap(themeId);
      camera.aspect = pw / ph;
      camera.updateProjectionMatrix();
      camera.position.set(34, 30, 38);
      camera.lookAt(0, 1.5, 0);
      renderer.setSize(pw, ph, false);
      renderer.render(scene, camera);
      const url = renderer.domElement.toDataURL("image/jpeg", 0.82);

      // Restore renderer & camera
      renderer.setSize(prevSize.x, prevSize.y, false);
      camera.aspect = prevAspect;
      camera.position.copy(prevPos);
      camera.rotation.copy(prevRot);
      camera.updateProjectionMatrix();

      gateMapPreviewCache[themeId] = url;
      previewRenderBusy = false;
      return url;
    } catch (_) {
      previewRenderBusy = false;
      return "";
    }
  }

  function renderLobby() {
    if (state.currentRoomId) { const r = state.rooms.find(x => x.id === state.currentRoomId); if (r && Array.isArray(r.players)) ensureUniquePlayerNames(r.players); }
    if (openDdMenu) return;
    const _act = document.activeElement;
    if (_act && (_act.id === "player-name" || _act.id === "room-id-input")) return;
    if (Date.now() < inputFocusGuardUntil) return;
    roomsGrid.innerHTML = "";
    state.rooms.forEach(room => {
      const card = document.createElement("article"); card.className = `gate-card realm-bg-${room.id}`;
      const previewUrl = getGateMapPreviewUrl(room.id);
      if (previewUrl) card.style.backgroundImage = `url(${previewUrl})`;
      const count = room.players.length;
      const cap = Math.max(2, Math.min(MAX_PLAYERS, Number(room.maxPlayers) || MAX_PLAYERS));
      const canSetCap = count === 0 || room.hostId === clientId;
      const bars = Array.from({ length: cap }, (_, i) => `<div class="slot-bar ${i < count ? "filled" : ""}"></div>`).join("");
      const realmIcon = room.id === 1 ? "🕯️" : (room.id === 2 ? "🌸" : "⚡");
      const dur = (typeof room.matchDuration === "number") ? room.matchDuration : MATCH_DURATION;
      const capSelect = `<select class="gate-cap-select" aria-label="Max players" ${canSetCap ? "" : "disabled"} style="background:rgba(15,23,42,0.75);color:#e2e8f0;border:1px solid rgba(148,163,184,0.35);border-radius:6px;padding:1px 5px;font-size:11px;margin-left:6px;">` +
        [2, 3, 4].map(n => `<option value="${n}" ${n === cap ? "selected" : ""}>${n}P</option>`).join("") +
        `</select>`;
      const durSelect = `<select class="gate-dur-select" aria-label="Match duration" ${canSetCap ? "" : "disabled"} style="background:rgba(15,23,42,0.75);color:#e2e8f0;border:1px solid rgba(148,163,184,0.35);border-radius:6px;padding:1px 5px;font-size:11px;margin-left:4px;">` +
        [[60, "1:00"], [120, "2:00"], [150, "2:30"], [180, "3:00"], [300, "5:00"], [0, "∞"]].map(([v, lbl]) => `<option value="${v}" ${v === dur ? "selected" : ""}>${lbl}</option>`).join("") +
        `</select>`;
      card.innerHTML = `<div class="gate-top"><span class="gate-tag"><span class="gate-icon">${realmIcon}</span> ${room.tag}</span><span>${count}/${cap}${capSelect}${durSelect}</span></div><h2>${room.name}</h2><p>${room.desc}</p><div class="slot-bars">${bars}</div><button class="enter-btn" ${count >= cap ? "disabled" : ""}>${count >= cap ? tStr("gate_sealed") : tStr("enter_gate")}</button>`;
      const sel = card.querySelector(".gate-cap-select");
      if (sel) {
        sel.addEventListener("change", (ev) => {
          ev.stopPropagation();
          const chosen = Math.max(2, Math.min(MAX_PLAYERS, parseInt(sel.value, 10) || 4));
          room.maxPlayers = chosen;
          room._capTs = Date.now();
          if (!room.hostId) room.hostId = clientId;
          trackPresenceState();
          broadcastRooms();
          renderLobby();
        });
      }
      const dsel = card.querySelector(".gate-dur-select");
      if (dsel) {
        dsel.addEventListener("change", (ev) => {
          ev.stopPropagation();
          room.matchDuration = parseInt(dsel.value, 10);
          if (!room.hostId) room.hostId = clientId;
          broadcastRooms();
          renderLobby();
        });
      }
      const capOpts = [[2, "2P"], [3, "3P"], [4, "4P"]];
      const durOpts = [[60, "1:00"], [120, "2:00"], [150, "2:30"], [180, "3:00"], [300, "5:00"], [0, "∞"]];
      if (sel && !sel.disabled) mountThemedSelect(sel, capOpts, (v) => {
        room.maxPlayers = Math.max(2, Math.min(MAX_PLAYERS, parseInt(v, 10) || 4));
        room._capTs = Date.now();
        if (!room.hostId) room.hostId = clientId;
        trackPresenceState();
        broadcastRooms();
        renderLobby();
      });
      if (dsel && !dsel.disabled) mountThemedSelect(dsel, durOpts, (v) => {
        room.matchDuration = parseInt(v, 10);
        room._durTs = Date.now();
        if (!room.hostId) room.hostId = clientId;
        broadcastRooms();
        renderLobby();
      });
      card.querySelector(".enter-btn").addEventListener("click", () => joinRoom(room.id));
      roomsGrid.appendChild(card);
    });
  }

  function serializeRooms() {
    return state.rooms.map(r => ({
      id: r.id,
      status: r.status,
      maxPlayers: Math.max(2, Math.min(MAX_PLAYERS, Number(r.maxPlayers) || MAX_PLAYERS)),
      capTs: r._capTs || 0,
      matchDuration: (typeof r.matchDuration === "number") ? r.matchDuration : MATCH_DURATION,
      durTs: r._durTs || 0,
      hostId: r.hostId || null,
      seekerTakenBy: r.seekerTakenBy || null,
      players: r.players.map(p => ({
        id: p.id, name: p.name, isBot: !!p.isBot, preferredRole: p.preferredRole || "auto", ts: p.ts || Date.now()
      }))
    }));
  }
  function applyRemoteRooms(remoteRooms) {
    if (!Array.isArray(remoteRooms)) return;
    const now = Date.now();
    remoteRooms.forEach(rr => {
      const local = state.rooms.find(r => r.id === rr.id);
      if (!local) return;
      const merged = new Map();
      local.players.forEach(p => { if (now - (p.ts || now) < 25000 || p.id === clientId) merged.set(p.id, p); });
      (rr.players || []).forEach(p => { if (now - (p.ts || now) < 25000 || p.id === clientId) merged.set(p.id, p); });
      if (typeof rr.maxPlayers === "number") {
        const remCapTs = rr.capTs || rr.ts || 0;
        const locCapTs = local._capTs || 0;
        if (remCapTs >= locCapTs || local._capTs === undefined) {
          local.maxPlayers = Math.max(2, Math.min(MAX_PLAYERS, rr.maxPlayers));
          local._capTs = remCapTs;
        }
      }
      if (typeof rr.matchDuration === "number") {
        const remTs = rr.durTs || rr.ts || 0;
        const locTs = local._durTs || 0;
        if (remTs >= locTs || local._durTs === undefined) {
          local.matchDuration = rr.matchDuration;
          local._durTs = remTs;
        }
      }
      if (rr.hostId) local.hostId = rr.hostId;
      if (rr.seekerTakenBy) local.seekerTakenBy = rr.seekerTakenBy;
      const cap = Math.max(2, Math.min(MAX_PLAYERS, Number(local.maxPlayers) || MAX_PLAYERS));
      const allMerged = Array.from(merged.values());
      const mHumans = allMerged.filter(p => !p.isBot).sort((a, b) => String(a.id).localeCompare(String(b.id))).slice(0, cap);
      const mBots = allMerged.filter(p => p.isBot).slice(0, Math.max(0, cap - mHumans.length));
      local.players = mHumans.concat(mBots).slice(0, cap);
      if (rr.status === "playing" && local.players.length >= cap) local.status = "playing";
      else if (rr.status === "waiting" || local.players.length < cap) local.status = "waiting";
    });
    if (state.screen === "lobby") renderLobby();
    if (state.currentRoomId) {
      syncWaitingOverlay();
      // Auto-start disabled: host manually triggers Start Match.
    }
  }
  function broadcastRooms() {
    const payload = { type: "rooms_sync", party: partyCode, sender: clientId, ts: Date.now(), rooms: serializeRooms() };
    if (channel) channel.postMessage(payload);
    try { localStorage.setItem(SYNC_STORAGE_KEY + "_" + partyCode, JSON.stringify(payload)); } catch (_) {}
    sendNetPacket("rooms_sync", { rooms: payload.rooms });
  }
  if (channel) channel.onmessage = ev => {
    if (ev.data && ev.data.type === "net_pkt") handleNetPacket(ev.data.raw);
    if (ev.data && ev.data.type === "rooms_sync" && ev.data.party === partyCode && ev.data.sender !== clientId) {
      applyRemoteRooms(ev.data.rooms);
    }
  };
  window.addEventListener("storage", ev => {
    if (ev.key === SYNC_STORAGE_KEY + "_" + partyCode && ev.newValue) {
      try { const data = JSON.parse(ev.newValue); if (data.sender !== clientId) applyRemoteRooms(data.rooms); } catch (_) {}
    }
    if (ev.key === SYNC_STORAGE_KEY + "_pkt_" + partyCode && ev.newValue) handleNetPacket(ev.newValue);
  });
  function refreshLobbyNow(showFeedback = false) {
    if (showFeedback) {
      showBanner("Reconnecting to gate...", 1400);
      playSfx("click");
      if (hasValidSupabaseConfig()) {
        try {
          connectSupabaseRoom(partyCode);
        } catch (_) {}
      }
    } else if (roomChannel && supaOnline) {
      try { syncLobbyFromPresence(roomChannel.presenceState()); } catch (_) {}
    }
    try {
      const raw = localStorage.getItem(SYNC_STORAGE_KEY + "_" + partyCode);
      if (raw) { const data = JSON.parse(raw); if (data.sender !== clientId) applyRemoteRooms(data.rooms); }
    } catch (_) {}
    if (state.currentRoomId) {
      const room = state.rooms.find(r => r.id === state.currentRoomId);
      const me = room && room.players.find(p => p.id === clientId);
      if (me) me.ts = Date.now();
      if (showFeedback) broadcastRooms();
      syncWaitingOverlay();
    }
    if (state.screen === "lobby") renderLobby();
  }
  setInterval(() => {
    if (document.visibilityState !== "visible") return;
    if (state.screen !== "lobby") return;
    if (roomChannel && supaOnline) {
      try { syncLobbyFromPresence(roomChannel.presenceState()); } catch (_) {}
    }
    try {
      const raw = localStorage.getItem(SYNC_STORAGE_KEY + "_" + partyCode);
      if (raw) { const data = JSON.parse(raw); if (data.sender !== clientId) applyRemoteRooms(data.rooms); }
    } catch (_) {}
  }, 5000);

  function joinRoom(roomId) {
    state.playerName = (nameInput.value || "Player 1").trim() || "Player 1";
    state.currentRoomId = roomId;
    state.joinedRoomAt = Date.now();
    state.rooms.forEach(r => { r.players = r.players.filter(p => p.id !== clientId); });
    const room = state.rooms.find(r => r.id === roomId); if (!room) return;
    const cap = Math.max(2, Math.min(MAX_PLAYERS, Number(room.maxPlayers) || MAX_PLAYERS));
    if (room.players.length === 0 || !room.hostId) room.hostId = clientId;
    if (state.preferredRole === "seeker" && (!room.seekerTakenBy || room.seekerTakenBy === clientId)) room.seekerTakenBy = clientId;
    if (room.players.length < cap) room.players.push({ id: clientId, name: state.playerName, isBot: false, preferredRole: state.preferredRole, joinedAt: state.joinedRoomAt || Date.now(), ts: Date.now() });
    const chosenDur = (typeof room.matchDuration === "number") ? room.matchDuration : MATCH_DURATION;
    room.matchDuration = chosenDur;
    room._localDurTs = Date.now();
    document.getElementById("hud-room-name").textContent = room.name;
    const hudTimerEl = document.getElementById("hud-timer");
    if (hudTimerEl) {
      hudTimerEl.textContent = chosenDur === 0 ? "∞" : `${String(Math.floor(chosenDur / 60)).padStart(2, "0")}:${String(Math.floor(chosenDur % 60)).padStart(2, "0")}`;
    }
    buildThemeMap(room.id);
    trackPresenceState(); broadcastRooms(); switchScreen("game"); playSfx("click");
    showWaiting(room);
  }

  function fillRoomWithBots() {
    const room = state.rooms.find(r => r.id === state.currentRoomId); if (!room) return;
    const meEntry = room.players.find(p => p.id === clientId);
    if (meEntry) meEntry.preferredRole = state.preferredRole;
    else room.players.unshift({ id: clientId, name: state.playerName, isBot: false, preferredRole: state.preferredRole, joinedAt: state.joinedRoomAt || Date.now(), ts: Date.now() });
    const names = ["Spirit 1", "Spirit 2", "Spirit 3", "Spirit 4"];
    const cap = Math.max(2, Math.min(MAX_PLAYERS, Number(room.maxPlayers) || MAX_PLAYERS));
    let bIdx = 1;
    while (room.players.length < cap) {
      const botId = `bot_r${room.id}_${bIdx}`;
      if (!room.players.some(p => p.id === botId)) {
        room.players.push({ id: botId, name: names[(bIdx - 1) % names.length], isBot: true, preferredRole: "auto", ts: Date.now() });
      }
      bIdx++;
    }
    room.players.sort((a, b) => String(a.id).localeCompare(String(b.id)));
    broadcastRooms(); syncWaitingOverlay();
  }

  function showWaiting(room) { document.body.classList.add("gate-preview-active"); waitingOverlay.classList.remove("hidden"); resultOverlay.classList.add("hidden"); document.getElementById("wait-room-title").textContent = room.name; syncWaitingOverlay(); }
  function formatMatchDuration(sec) {
    if (sec === 0) return "∞";
    const s = Math.max(0, Number(sec) || 0);
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  }
  function syncWaitingOverlay() {
    const room = state.rooms.find(r => r.id === state.currentRoomId); if (!room) return;
    const cap = Math.max(2, Math.min(MAX_PLAYERS, Number(room.maxPlayers) || MAX_PLAYERS));
    const dur = (typeof room.matchDuration === "number") ? room.matchDuration : MATCH_DURATION;
    document.getElementById("wait-subtitle").textContent = tStr("wait_subtitle", { n: room.players.length, max: cap });
    const wds = document.getElementById("wait-duration-select");
    if (wds) {
      wds.value = String(dur);
      wds.disabled = room.players.length > 1 && room.hostId !== clientId;
      const ddBtn = wds.nextElementSibling && wds.nextElementSibling.querySelector ? wds.nextElementSibling.querySelector(".aether-dd-btn") : null;
      if (ddBtn) {
        ddBtn.textContent = dur === 0 ? tStr("unlimited") : formatMatchDuration(dur);
        ddBtn.disabled = wds.disabled;
        ddBtn.style.opacity = wds.disabled ? "0.6" : "1";
      }
    }
    if (Array.isArray(room.players) && room.players.length) {
      ensureUniquePlayerNames(room.players);
    }
    document.getElementById("wait-slots").innerHTML = Array.from({ length: cap }, (_, i) => {
      const p = room.players[i];
      const isMe = Boolean(p && !p.isBot && p.id === clientId);
      const pref = p && p.preferredRole && p.preferredRole !== "auto" ? ` [${p.preferredRole.toUpperCase()}]` : "";
      const isSlotHost = p && !p.isBot && p.id === room.hostId;
      const hostBadge = isSlotHost ? ` <strong style="color:#fbbf24;">👑 HOST</strong>` : "";
      const meBadge = isMe ? ` <span style="background:#38bdf8;color:#0f172a;font-size:10px;font-weight:800;padding:1px 6px;border-radius:999px;margin-left:4px;">YOU</span>` : "";
      const rowStyle = isMe ? ' style="background:rgba(56,189,248,0.18);border:1.5px solid #38bdf8;border-radius:8px;padding:6px 10px;"' : "";
      return `<div class="slot-row"${rowStyle}><span>${tStr("slot_label", { n: i + 1 })}</span><span>${p ? p.name + meBadge + hostBadge + pref + (p.isBot ? tStr("spirit_tag") : "") : tStr("empty_slot")}</span></div>`;
    }).join("");
    const startBtn = document.getElementById("btn-host-start");
    if (startBtn) {
      const amHost = room.hostId === clientId;
      startBtn.classList.toggle("hidden", !amHost);
      const countdownActive = startCountdownRoomId === room.id && Boolean(startCountdownTimer);
      startBtn.disabled = !amHost || room.players.length < 2 || countdownActive;
      startBtn.style.opacity = startBtn.disabled ? "0.5" : "1";
    }
  }

  function normalizeDisplayName(rawName, fallback = "Wanderer") {
    const cleaned = String(rawName || "").replace(/\s+/g, " ").trim().slice(0, 18);
    return cleaned || fallback;
  }

  function ensureUniquePlayerNames(players) {
    if (!Array.isArray(players) || !players.length) return players;
    const counts = new Map();
    for (const p of players) {
      if (!p) continue;
      const base = normalizeDisplayName(p.name, p.isBot ? "Spirit" : "Wanderer");
      const key = base.toLowerCase();
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    for (const p of players) {
      if (!p) continue;
      const base = normalizeDisplayName(p.name, p.isBot ? "Spirit" : "Wanderer");
      const key = base.toLowerCase();
      if ((counts.get(key) || 0) > 1 && !/ #[A-Z0-9]{2,4}$/.test(base)) {
        const tag = String(p.id || "").replace(/[^a-zA-Z0-9]/g, "").slice(-3).toUpperCase() || "1";
        p.name = `${base.slice(0, 13)} #${tag}`;
        if (p.id === clientId && state.playerName !== p.name) {
          state.playerName = p.name;
          if (nameInput && document.activeElement !== nameInput) {
            nameInput.value = p.name;
          }
        }
      }
    }
    return players;
  }

  function enforceSingleSeeker(m, preferredId = null) {
    if (!m || !Array.isArray(m.players) || !m.players.length) return false;
    const seekers = m.players.filter(p => p.role === "seeker");
    let chosenId = preferredId || m.seekerId;
    if (!chosenId || !m.players.some(p => p.id === chosenId)) {
      chosenId = seekers.length ? seekers[0].id : m.players[0].id;
    }
    m.seekerId = chosenId;
    let changed = false;
    for (const p of m.players) {
      const wantRole = (p.id === chosenId) ? "seeker" : "hider";
      if (p.role !== wantRole) {
        p.role = wantRole;
        changed = true;
      }
    }
    return changed;
  }

  function resolveRoles(players, forcedSeekerId = null) {
    if (!players.length) return [];
    let seekerIdx = -1;
    if (forcedSeekerId) {
      seekerIdx = players.findIndex(p => p.id === forcedSeekerId);
    }
    if (seekerIdx === -1) {
      const seekerPrefs = players.map((p, i) => ({ p, i })).filter(x => !x.p.isBot && x.p.preferredRole === "seeker");
      if (seekerPrefs.length > 0) {
        // If someone explicitly chose Seeker, pick the lexicographically first one
        seekerPrefs.sort((a, b) => String(a.p.id).localeCompare(String(b.p.id)));
        seekerIdx = seekerPrefs[0].i;
      } else {
        // No one chose Seeker:
        const humanPool = players.map((p, i) => ({ p, i })).filter(x => !x.p.isBot);
        const autoPool = humanPool.filter(x => !x.p.preferredRole || x.p.preferredRole === "auto");
        // If nobody explicitly chose Seeker, prefer AUTO players. If everyone
        // chose Hider, randomly promote one human Hider. Bots are only fallback.
        const pool = autoPool.length > 0 ? autoPool : (humanPool.length > 0 ? humanPool : players.map((p, i) => ({ p, i })));
        seekerIdx = pool[Math.floor(Math.random() * pool.length)].i;
      }
    }
    const roled = players.map((p, idx) => ({ ...p, role: idx === seekerIdx ? "seeker" : "hider" }));
    // Enforce strictly at most ONE seeker even if stale/conflicting metadata arrives
    let seenSeeker = false;
    return roled.map(p => {
      if (p.role === "seeker") {
        if (!seenSeeker) { seenSeeker = true; return p; }
        return { ...p, role: "hider" };
      }
      return p;
    });
  }

  let startCountdownTimer = null;
  let startCountdownRoomId = null;
  function clearStartCountdown() {
    if (startCountdownTimer) {
      clearInterval(startCountdownTimer);
      startCountdownTimer = null;
    }
    startCountdownRoomId = null;
  }
  function scheduleMatchStart(room, syncMeta = null) {
    if (!room || (state.match && !state.match.ended)) return;
    if (syncMeta && syncMeta.players) {
      clearStartCountdown();
      startMatch(room, syncMeta);
      return;
    }
    if (startCountdownRoomId === room.id && startCountdownTimer) return;
    clearStartCountdown();
    startCountdownRoomId = room.id;
    let rem = 3;
    waitingOverlay.classList.remove("hidden");
    document.getElementById("wait-room-title").textContent = room.name;
    const subEl = document.getElementById("wait-subtitle");
    const tick = () => {
      const r = state.rooms.find(x => x.id === room.id);
      const cap = r ? Math.max(2, Math.min(MAX_PLAYERS, Number(r.maxPlayers) || MAX_PLAYERS)) : MAX_PLAYERS;
      if (!r || r.players.length < 2 || state.currentRoomId !== room.id) {
        clearStartCountdown();
        syncWaitingOverlay();
        return;
      }
      if (subEl) subEl.textContent = `Host started (${r.players.length}/${cap}) — Starting in ${rem}...`;
      if (rem <= 0) {
        clearStartCountdown();
        const isHost = r.hostId ? (r.hostId === clientId) : (!r.players.filter(p => !p.isBot).length || r.players.filter(p => !p.isBot).map(p => p.id).sort()[0] === clientId);
        if (isHost) {
          startMatch(r);
        } else {
          if (subEl) subEl.textContent = "Syncing with host...";
          // Wait for the host's authoritative match_start packet instead of racing local fallbacks.
        }
        return;
      }
      rem -= 1;
    };
    tick();
    startCountdownTimer = setInterval(tick, 1000);
  }

  function startMatch(room, syncMeta = null) { document.body.classList.remove("gate-preview-active");
    waitingOverlay.classList.add("hidden"); resultOverlay.classList.add("hidden"); room.status = "playing"; if (typeof randomizeMatchInteractives === "function") randomizeMatchInteractives(room.id);
    const roster = (syncMeta && Array.isArray(syncMeta.players) && syncMeta.players.length)
      ? syncMeta.players
      : [...room.players].sort((a, b) => String(a.id).localeCompare(String(b.id)));
    const matchCap = Math.max(2, Math.min(MAX_PLAYERS, Number(room.maxPlayers) || MAX_PLAYERS));
    const smHumans = roster.filter(p => p && !p.isBot).slice(0, matchCap);
    const smBots = roster.filter(p => p && p.isBot).slice(0, Math.max(0, matchCap - smHumans.length));
    room.players = smHumans.concat(smBots).slice(0, matchCap);
    const forcedSeekerId = syncMeta && syncMeta.seekerId ? syncMeta.seekerId : null;
    const deduped = [];
    const seenIds = new Set();
    for (const pl of room.players) {
      if (!pl || !pl.id || seenIds.has(pl.id)) continue;
      seenIds.add(pl.id);
      deduped.push(pl);
    }
    ensureUniquePlayerNames(deduped);
    const roled = resolveRoles(deduped, forcedSeekerId);
    const seekerObj = roled.find(p => p.role === "seeker");
    const spawnPool = [
      [-31, -23], [31, -23], [-31, 23], [31, 23],
      [-28, 0], [28, 0], [0, -22], [0, 22],
      [-14, -22], [14, -22], [-14, 22], [14, 22],
      [-32, -12], [32, -12], [-32, 12], [32, 12]
    ];
    const syncSpawns = (syncMeta && Array.isArray(syncMeta.spawns)) ? syncMeta.spawns : null;
    const chosenSpawns = syncSpawns || (() => {
      const pool = spawnPool.map(pt => [
        Math.max(-WORLD.halfW + 3, Math.min(WORLD.halfW - 3, pt[0] + (Math.random() - 0.5) * 5.5)),
        Math.max(-WORLD.halfD + 3, Math.min(WORLD.halfD - 3, pt[1] + (Math.random() - 0.5) * 5.5))
      ]);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const picked = [];
      for (const pt of pool) {
        if (picked.every(p => Math.hypot(p[0] - pt[0], p[1] - pt[1]) >= 14)) {
          picked.push(pt);
        }
        if (picked.length >= roled.length) break;
      }
      while (picked.length < roled.length) {
        picked.push(pool[picked.length % pool.length]);
      }
      return picked;
    })();
    const players = roled.map((p, idx) => {
      const sp = chosenSpawns[idx % chosenSpawns.length] || [-31, -23];
      return {
        id: p.id, name: p.name, isBot: !!p.isBot, preferredRole: p.preferredRole || "auto", role: p.role,
        x: sp[0], z: sp[1],
        tx: sp[0], ty: 0, tz: sp[1], tyaw: 0,
        y: 0, vy: 0, grounded: true, yaw: 0, caught: false,
        dashCd: 0, dashTimer: 0, skillCd: 0, veilTimer: 0, scanTimer: 0, botTimer: 0, botAngle: Math.random() * Math.PI * 2,
        lastSeenX: null, lastSeenZ: null, searchTimer: 0
      };
    });
    const canonicalSeekerId = forcedSeekerId || (seekerObj ? seekerObj.id : (players[0] && players[0].id)) || null;
    for (const pl of players) { pl.role = (pl.id === canonicalSeekerId) ? "seeker" : "hider"; }
    const durationSec = (syncMeta && typeof syncMeta.durationSec === "number")
      ? syncMeta.durationSec
      : ((typeof room.matchDuration === "number") ? room.matchDuration : MATCH_DURATION);
    const unlimited = durationSec === 0;
    const endsAt = unlimited ? null : ((syncMeta && typeof syncMeta.endsAt === "number") ? syncMeta.endsAt : (Date.now() + durationSec * 1000));
    const matchSeekerId = (typeof canonicalSeekerId !== "undefined" && canonicalSeekerId) ? canonicalSeekerId : (seekerObj ? seekerObj.id : null);
    state.match = { room, durationSec, unlimited, endsAt, timeLeft: unlimited ? Infinity : Math.max(0, (endsAt - Date.now()) / 1000), players, ended: false, seekerId: matchSeekerId, startedAt: state.time || 0 };
    startBgm(room.id);
    trackPresenceState();
    const humanIds = room.players.filter(p => !p.isBot).map(p => p.id).sort();
    const isAuthority = (!syncMeta || (syncMeta && syncMeta.isReplay)) && (room.hostId ? room.hostId === clientId : (humanIds.length > 0 && humanIds[0] === clientId));
    if (isAuthority) {
      const msPayload = {
        roomId: room.id,
        players: room.players,
        seekerId: state.match.seekerId,
        spawns: chosenSpawns,
        durationSec,
        endsAt
      };
      sendNetPacket("match_start", msPayload);
      setTimeout(() => {
        if (state.match && !state.match.ended && state.match.room && state.match.room.id === room.id) {
          sendNetPacket("match_start", msPayload);
        }
      }, 600);
    }
    rebuildPlayerMeshes();
    const me = getMe();
    document.getElementById("hud-role-badge").textContent = tStr("role_" + me.role); document.getElementById("hud-role-badge").className = "badge " + me.role;
    document.getElementById("skill-title").textContent = me.role === "seeker" ? tStr("skill_pulse_cap") : tStr("skill_veil_cap");
    showBanner(tStr("match_hint", { room: room.name }), 3400);
  }

  function getMe() { return state.match ? (state.match.players.find(p => p.id === clientId) || state.match.players[0]) : null; }
  function showBanner(text, ms = 2400) { statusBanner.textContent = text; statusBanner.classList.remove("hidden"); clearTimeout(showBanner._t); showBanner._t = setTimeout(() => statusBanner.classList.add("hidden"), ms); }
  function switchScreen(name) { state.screen = name; lobbyScreen.classList.toggle("active", name === "lobby"); gameScreen.classList.toggle("active", name === "game"); if (name === "game") { document.body.classList.remove("ios-scroll-lock"); } if (name === "lobby") renderLobby(); checkOrientation(); }
  function leaveRoom() { document.body.classList.remove("gate-preview-active");
    clearStartCountdown();
    const prevRoomId = state.currentRoomId;
    state.currentRoomId = null;
    stopBgm();
    state.match = null; activeHook = null; hookAimActive = false; hookHeadMesh.visible = false; hookLineMesh.visible = false; drawHookAimReticle();
    playerMeshes.forEach(m => scene.remove(m));
    playerMeshes.clear();
    revealMarkers.forEach(m => scene.remove(m));
    revealMarkers.clear();
    pulseWaveRing.visible = false;
    viewRangeRing.visible = false;
    viewRangeFill.visible = false;
    if (prevRoomId) {
      const room = state.rooms.find(r => r.id === prevRoomId);
      if (room) {
        room.players = room.players.filter(p => p.id !== clientId && !p.isBot);
        if (room.seekerTakenBy === clientId) room.seekerTakenBy = null;
        if (room.hostId === clientId) room.hostId = room.players.length ? room.players[0].id : null;
        room.status = "waiting";
      }
      sendNetPacket("player_leave", { roomId: prevRoomId, playerId: clientId });
      if (roomChannel && supaOnline) {
        trackPresenceState();
      }
      broadcastRooms();
    }
    switchScreen("lobby");
    renderLobby();
  }

  function toggleCameraMode() { state.cameraMode = state.cameraMode === "follow" ? "still" : "follow"; document.getElementById("btn-cam-mode").textContent = tStr("cam_prefix") + tStr(state.cameraMode === "follow" ? "cam_follow" : "cam_still"); playSfx("click"); }
  function triggerJump() { const me = getMe(); if (!me || !state.match || state.match.ended || me.caught || !me.grounded) return; me.vy = 21.5; me.grounded = false; playSfx("jump"); }
  let lastDoorToggleAt = 0;
  function pickBestDoor(me, maxDist = 6.2) {
    const fx = Math.sin(me.yaw || 0), fz = Math.cos(me.yaw || 0);
    let best = null, bestScore = Infinity;
    for (const d of doors) {
      if (me.y >= d.height) continue;
      const dx = d.x - me.x, dz = d.z - me.z;
      const dist = Math.hypot(dx, dz);
      if (dist > maxDist) continue;
      const align = dist > 0.001 ? (dx * fx + dz * fz) / dist : 1;
      const score = dist - align * 1.35;
      if (score < bestScore) { bestScore = score; best = d; }
    }
    return best;
  }
  function isInteractiveAllowedForRole(it, role) {
    if (!it) return false;
    if (it.type === "crate") return role === "hider";
    if (it.type === "beacon") return role === "seeker";
    return true;
  }
  function pickBestInteractive(me, maxDist = 4.6) {
    let best = null, bestD = maxDist;
    const role = me && me.role ? me.role : "hider";
    for (const it of interactives) {
      if (it.cd > 0) continue;
      if (!isInteractiveAllowedForRole(it, role)) continue;
      const d = Math.hypot(it.x - me.x, it.z - me.z);
      if (d <= bestD) { bestD = d; best = it; }
    }
    return best;
  }
  function triggerDoor() {
    const me = getMe(); if (!me || !state.match || state.match.ended || me.caught) return;
    if (me.y >= 2.8) return;
    const now = Date.now();
    if (now - lastDoorToggleAt < 320) return;
    const inter = pickBestInteractive(me, 4.6);
    if (inter) {
      lastDoorToggleAt = now;
      inter.cd = inter.maxCd;
      if (inter.type === "portal") {
        for (const otherPortal of interactives) {
          if (otherPortal.type === "portal" && otherPortal.x === inter.destX && otherPortal.z === inter.destZ) {
            otherPortal.cd = inter.maxCd;
          }
        }
        me.x = inter.destX; me.z = inter.destZ; me.tx = me.x; me.tz = me.z;
        spawnAccentRing(me.x, me.y, me.z, 0xa855f7, 4.5, 0.55);
        playSfx("skill");
        showBanner(tStr("portal_used"), 3400);
      } else if (inter.type === "shrine") {
        me.skillCd = Math.max(0, me.skillCd - 4.5);
        me.dashCd = Math.max(0, me.dashCd - 1.5);
        spawnAccentRing(me.x, me.y, me.z, 0x22d3ee, 4.2, 0.5);
        playSfx("skill");
        showBanner(tStr("shrine_used"), 3400);
      } else if (inter.type === "beacon") {
        me.scanTimer = Math.max(me.scanTimer, 3.2);
        pulseWaveTimer = 1.25;
        spawnAccentRing(me.x, me.y, me.z, 0xfbbf24, 6.5, 0.65);
        playSfx("skill");
        showBanner(tStr("beacon_used"), 3400);
      } else if (inter.type === "crate") {
        me.veilTimer = Math.max(me.veilTimer, 4.2);
        spawnAccentRing(me.x, me.y, me.z, 0x38bdf8, 3.2, 0.45);
        playSfx("skill");
        showBanner(tStr("crate_used"), 3400);
      }
      sendNetPacket("player_state", { roomId: (state.match && state.match.room && state.match.room.id) || state.currentRoomId, id: me.id, name: me.name, role: me.role, x: me.x, y: me.y, z: me.z, yaw: me.yaw, caught: me.caught, veilTimer: me.veilTimer, scanTimer: me.scanTimer });
      return;
    }
    const target = pickBestDoor(me, 6.2);
    if (!target) { showBanner(tStr("door_walk_hint"), 1200); return; }
    lastDoorToggleAt = now;
    target.open = !target.open;
    if (!target.open) {
      const nudgeDist = 1.65;
      const ddx = me.x - target.x;
      const ddz = me.z - target.z;
      if (target.isHoriz) {
        if (Math.abs(ddz) < 1.55 && Math.abs(ddx) < target.width * 0.7) {
          const side = ddz >= 0 ? 1 : -1;
          me.z = target.z + side * nudgeDist;
          me.tz = me.z;
        }
      } else {
        if (Math.abs(ddx) < 1.55 && Math.abs(ddz) < target.width * 0.7) {
          const side = ddx >= 0 ? 1 : -1;
          me.x = target.x + side * nudgeDist;
          me.tx = me.x;
        }
      }
    }
    sendNetPacket("door_toggle", { id: target.id, open: target.open });
    spawnAccentRing(target.x, 0.1, target.z, target.open ? 0x34d399 : 0xfbbf24, 3.4, 0.45);
    playSfx(target.open ? "door_open" : "door_close");
    showBanner(tStr(target.open ? "door_opened" : "door_closed"), 1200);
  }
  
  const dashPuffs = [];
  function spawnDashPuff(x, y, z, count = 1) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xf8fafc : 0xe0f2fe, transparent: true, opacity: 0.78, depthWrite: false });
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.32 + Math.random() * 0.28, 8, 8), mat);
      puff.position.set(x + (Math.random() - 0.5) * 0.9, y + 0.35 + Math.random() * 0.45, z + (Math.random() - 0.5) * 0.9);
      scene.add(puff);
      dashPuffs.push({ mesh: puff, mat, age: 0, duration: 0.38 + Math.random() * 0.22, vy: 0.9 + Math.random() * 0.8 });
    }
  }
  function updateDashPuffs(dt) {
    for (let i = dashPuffs.length - 1; i >= 0; i--) {
      const dp = dashPuffs[i];
      dp.age += dt;
      const p = dp.age / dp.duration;
      if (p >= 1) {
        scene.remove(dp.mesh);
        dp.mesh.geometry.dispose();
        dp.mat.dispose();
        dashPuffs.splice(i, 1);
      } else {
        dp.mesh.position.y += dp.vy * dt;
        const sc = 1 + p * 1.45;
        dp.mesh.scale.set(sc, sc * 0.82, sc);
        dp.mat.opacity = (1 - p) * 0.72;
      }
    }
  }

  function triggerDash() { const me = getMe(); if (!me || !state.match || state.match.ended || me.caught || me.dashCd > 0) return; me.dashTimer = 0.22; me.dashCd = 2.4; spawnAccentRing(me.x, me.y, me.z, 0xc084fc, 4.2, 0.42); spawnDashPuff(me.x, me.y, me.z, 5); playSfx("dash"); }
  function triggerSkill() {
    const me = getMe(); if (!me || !state.match || state.match.ended || me.caught || me.skillCd > 0) return;
    if (me.role === "hider") { me.veilTimer = 5.0; me.skillCd = 9.0; showBanner(tStr("veil_active"), 1800); }
    else { me.scanTimer = 4.5; me.skillCd = 10.0; pulseWaveTimer = 1.35; showBanner(tStr("pulse_active"), 1800); }
    me._lastNet = 0;
    sendNetPacket("player_state", { roomId: (state.match && state.match.room && state.match.room.id) || state.currentRoomId, id: me.id, name: me.name, role: me.role, x: me.x, y: me.y, z: me.z, yaw: me.yaw, caught: me.caught, veilTimer: me.veilTimer, scanTimer: me.scanTimer });
    playSfx("skill");
  }

  function bindActionButton(id, fn) {
    const btn = document.getElementById(id);
    let touchHandled = false;
    btn.addEventListener("touchstart", e => {
      touchHandled = true;
      e.preventDefault();
      e.stopPropagation();
      btn.classList.add("pressed");
      fn();
    }, { passive: false });
    const releaseTouch = e => {
      e.stopPropagation();
      btn.classList.remove("pressed");
      setTimeout(() => { touchHandled = false; }, 120);
    };
    btn.addEventListener("touchend", releaseTouch, { passive: true });
    btn.addEventListener("touchcancel", releaseTouch, { passive: true });
    btn.addEventListener("pointerdown", e => {
      if (touchHandled || e.pointerType === "touch") return;
      e.preventDefault();
      e.stopPropagation();
      btn.classList.add("pressed");
      fn();
    });
    const releasePtr = () => { if (!touchHandled) btn.classList.remove("pressed"); };
    btn.addEventListener("pointerup", releasePtr);
    btn.addEventListener("pointercancel", releasePtr);
    btn.addEventListener("pointerleave", releasePtr);
  }
  bindActionButton("btn-door", triggerDoor); bindActionButton("btn-jump", triggerJump); bindActionButton("btn-dash", triggerDash); bindActionButton("btn-skill", triggerSkill);

  let lastViewportW = window.innerWidth;
  let lastViewportH = window.innerHeight;
  window.addEventListener("resize", () => {
    const w = mount.clientWidth || window.innerWidth, h = mount.clientHeight || window.innerHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    const active = document.activeElement;
    const editingInput = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT");
    const dw = Math.abs(window.innerWidth - lastViewportW);
    const dh = Math.abs(window.innerHeight - lastViewportH);
    lastViewportW = window.innerWidth; lastViewportH = window.innerHeight;
    if (!(editingInput && dw < 40 && dh > 90)) {
      checkOrientation();
    }
    drawLobbyValley();
  });
  window.addEventListener("keydown", e => { const k = e.key.toLowerCase(); state.keys.add(k); if (k === " ") triggerJump(); if (k === "e" || k === "f") triggerDoor(); });
  window.addEventListener("keyup", e => state.keys.delete(e.key.toLowerCase()));

  document.getElementById("btn-dismiss-rotate").addEventListener("click", () => { lockLandscape(); checkOrientation(); });
  function bindHudTap(el, handler) {
    if (!el) return;
    let lastFire = 0;
    const run = (e) => {
      const now = Date.now();
      if (now - lastFire < 260) return;
      lastFire = now;
      if (e) { e.stopPropagation(); }
      handler(e);
    };
    el.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      run(e);
    }, { passive: false });
    el.addEventListener("click", run);
  }
  const leaveConfirmOverlay = document.getElementById("leave-confirm-overlay");
  const openLeaveConfirm = () => {
    if (state.match && !state.match.ended && leaveConfirmOverlay) {
      leaveConfirmOverlay.classList.remove("hidden");
    } else {
      leaveRoom();
    }
  };
  const waitDurSel = document.getElementById("wait-duration-select");
  if (waitDurSel) {
    waitDurSel.addEventListener("change", () => {
      const room = state.rooms.find(r => r.id === state.currentRoomId);
      if (!room) return;
      room.matchDuration = parseInt(waitDurSel.value, 10);
      room._durTs = Date.now();
      trackPresenceState();
      broadcastRooms();
      syncWaitingOverlay();
    });
  }
  if (waitDurSel && !waitDurSel.dataset.themed) {
    waitDurSel.dataset.themed = "1";
    mountThemedSelect(waitDurSel, [[60, "1:00"], [120, "2:00"], [150, "2:30"], [180, "3:00"], [300, "5:00"], [0, "∞"]], (v) => {
      const room = state.rooms.find(r => r.id === state.currentRoomId);
      if (!room) return;
      room.matchDuration = parseInt(v, 10);
      room._durTs = Date.now();
      trackPresenceState();
      broadcastRooms();
      syncWaitingOverlay();
    });
  }
  
  let touchLocked = false;
  function preventSwipeGuard(e) {
    if (e.target && e.target.closest && e.target.closest("#joystick-zone, .joystick-zone, .joystick-base, .joystick-knob")) return;
    if (!touchLocked) return;
    if (e.target && e.target.closest && e.target.closest("button, select, input, .scroll-ok, .lobby-top, .relic-card, .gate-grid, .overlay, #result-board, .slot-row")) return;
    e.preventDefault();
  }
  document.addEventListener("touchmove", preventSwipeGuard, { passive: false });


  bindHudTap(document.getElementById("btn-lobby-fs"), toggleFullscreen);
  let inputFocusGuardUntil = 0;
  document.addEventListener("fullscreenchange", () => {
    inputFocusGuardUntil = Date.now() + 900;
  });
  bindHudTap(document.getElementById("btn-fullscreen"), toggleFullscreen);
  bindHudTap(document.getElementById("btn-cam-mode"), toggleCameraMode);
  bindHudTap(document.getElementById("btn-leave-room"), openLeaveConfirm);
  bindHudTap(document.getElementById("lang-toggle"), cycleLanguage);
  bindHudTap(document.getElementById("btn-game-lang"), cycleLanguage);
  const confirmLeaveBtn = document.getElementById("btn-confirm-leave");
  if (confirmLeaveBtn) confirmLeaveBtn.addEventListener("click", () => {
    if (leaveConfirmOverlay) leaveConfirmOverlay.classList.add("hidden");
    leaveRoom();
  });
  const cancelLeaveBtn = document.getElementById("btn-cancel-leave");
  if (cancelLeaveBtn) cancelLeaveBtn.addEventListener("click", () => {
    if (leaveConfirmOverlay) leaveConfirmOverlay.classList.add("hidden");
  });
  document.getElementById("btn-cancel-wait").addEventListener("click", leaveRoom);
  document.getElementById("btn-result-lobby").addEventListener("click", () => submitPostGameChoice("lobby"));
  document.getElementById("btn-fill-bots").addEventListener("click", fillRoomWithBots);
  document.getElementById("btn-play-again").addEventListener("click", () => submitPostGameChoice("replay"));
  const backGateBtn = document.getElementById("btn-back-gate");
  if (backGateBtn) backGateBtn.addEventListener("click", () => submitPostGameChoice("gate"));
  function syncAudioButtons() {
    state.soundOn = state.bgmOn || state.sfxOn;
    const b1 = document.getElementById("bgm-toggle");
    const b2 = document.getElementById("btn-hud-bgm");
    const s1 = document.getElementById("sfx-toggle");
    const s2 = document.getElementById("btn-hud-sfx");
    if (b1) b1.textContent = state.bgmOn ? "♪ BGM ON" : "♪ BGM OFF";
    if (b2) b2.textContent = state.bgmOn ? "BGM ON" : "BGM OFF";
    if (s1) s1.textContent = state.sfxOn ? "🔊 SFX ON" : "🔊 SFX OFF";
    if (s2) s2.textContent = state.sfxOn ? "SFX ON" : "SFX OFF";
  }
  function toggleBgm() {
    state.bgmOn = !state.bgmOn;
    syncAudioButtons();
    if (!state.bgmOn) stopBgm();
    else if (state.screen === "game" && state.match && !state.match.ended) startBgm(state.match.room.id);
    playSfx("click");
  }
  function toggleSfx() {
    state.sfxOn = !state.sfxOn;
    syncAudioButtons();
    if (state.sfxOn) playSfx("click");
  }
  bindHudTap(document.getElementById("bgm-toggle"), toggleBgm);
  bindHudTap(document.getElementById("btn-hud-bgm"), toggleBgm);
  bindHudTap(document.getElementById("sfx-toggle"), toggleSfx);
  bindHudTap(document.getElementById("btn-hud-sfx"), toggleSfx);
  syncAudioButtons();

    const joyZone = document.getElementById("joystick-zone"), joyKnob = document.getElementById("joystick-knob"), JOY_MAX = 70;
  let joyCenter = null;
  let joyMode = null; // "touch" | "pointer" | null
  let joyTouchId = null;

  function captureJoyCenter() {
    const r = joyZone.getBoundingClientRect();
    joyCenter = { cx: r.left + r.width * 0.5, cy: r.top + r.height * 0.5 };
  }

  function applyJoyVector(clientX, clientY) {
    if (!joyCenter) captureJoyCenter();
    const dx = clientX - joyCenter.cx;
    const dy = clientY - joyCenter.cy;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, JOY_MAX);
    const nx = dist > 0.001 ? dx / dist : 0;
    const ny = dist > 0.001 ? dy / dist : 0;
    joyKnob.style.transition = "none";
    joyKnob.style.transform = `translate(${nx * clamped}px,${ny * clamped}px)`;
    const mag = clamped / JOY_MAX;
    const dz = 0.08;
    const scaled = mag < dz ? 0 : Math.pow((mag - dz) / (1 - dz), 1.05);
    state.joy.dx = nx * scaled;
    state.joy.dy = ny * scaled;
  }

  function releaseJoy() {
    state.joy.active = false;
    state.joy.pointerId = null;
    state.joy.dx = 0;
    state.joy.dy = 0;
    joyMode = null;
    joyTouchId = null;
    joyCenter = null;
    joyKnob.style.transition = "transform 85ms ease-out";
    joyKnob.style.transform = "translate(0px,0px)";
  }

  // Prefer native Touch Events on touch-capable iPad/iOS devices so pointercancel/capture-loss
  // from multi-touch camera drags or palm touches cannot drop the joystick grip.
  const hasTouchEvents = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);

  if (hasTouchEvents) {
    let joyStartedAt = 0;
    joyZone.addEventListener("touchstart", e => {
      if (e.target && e.target.closest && e.target.closest(".hud-top, .hud-btn, button")) return;
      if (state.joy.active && joyMode === "touch") return;
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      e.preventDefault();
      joyMode = "touch";
      joyTouchId = t.identifier;
      joyStartedAt = Date.now();
      state.joy.active = true;
      state.joy.pointerId = t.identifier;
      captureJoyCenter();
      applyJoyVector(t.clientX, t.clientY);
    }, { passive: false });

    const onTouchMoveGlobal = e => {
      if (!state.joy.active || joyMode !== "touch" || joyTouchId === null) return;
      const touches = e.touches || [];
      for (let i = 0; i < touches.length; i++) {
        if (touches[i].identifier === joyTouchId) {
          e.preventDefault();
          applyJoyVector(touches[i].clientX, touches[i].clientY);
          return;
        }
      }
      // iPadOS Safari fallback: if only 1 touch is active and id re-keyed while dragging, keep grip
      if (touches.length === 1 && (Date.now() - joyStartedAt) > 60) {
        const t = touches[0];
        if (t.clientX < window.innerWidth * 0.45) {
          joyTouchId = t.identifier;
          e.preventDefault();
          applyJoyVector(t.clientX, t.clientY);
        }
      }
    };
    document.addEventListener("touchmove", onTouchMoveGlobal, { passive: false });

    const onTouchEndGlobal = e => {
      if (!state.joy.active || joyMode !== "touch" || joyTouchId === null) return;
      if (e.type === "touchcancel") return; // Ignore Safari touchcancel while holding multi-touch/action buttons
      const touches = e.touches || [];
      for (let i = 0; i < touches.length; i++) {
        if (touches[i].identifier === joyTouchId) return; // Still holding joystick!
      }
      const changed = e.changedTouches || [];
      for (let i = 0; i < changed.length; i++) {
        if (changed[i].identifier === joyTouchId) {
          releaseJoy();
          return;
        }
      }
      if (touches.length === 0) releaseJoy();
    };
    document.addEventListener("touchend", onTouchEndGlobal, { passive: true });
    document.addEventListener("touchcancel", onTouchEndGlobal, { passive: true });
  } else {
    joyZone.addEventListener("pointerdown", e => {
      if (e.pointerType === "touch") return;
      if (e.target && e.target.closest && e.target.closest(".hud-top, .hud-btn, button")) return;
      e.preventDefault();
      try { joyZone.setPointerCapture(e.pointerId); } catch (_) {}
      joyMode = "pointer";
      state.joy.active = true;
      state.joy.pointerId = e.pointerId;
      captureJoyCenter();
      applyJoyVector(e.clientX, e.clientY);
    }, { passive: false });
    window.addEventListener("pointermove", e => {
      if (state.joy.active && joyMode === "pointer" && e.pointerId === state.joy.pointerId) {
        applyJoyVector(e.clientX, e.clientY);
      }
    });
    const endPtr = e => {
      if (state.joy.active && joyMode === "pointer" && e.pointerId === state.joy.pointerId) {
        releaseJoy();
      }
    };
    window.addEventListener("pointerup", endPtr);
    window.addEventListener("pointercancel", endPtr);
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) releaseJoy(); });

  function spawnAccentRing(x, y, z, colorHex = 0x38bdf8, maxScale = 6.0, duration = 0.6) {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.78, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.82, 32), mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, y + 0.14, z);
    scene.add(ring);
    accentRings.push({ mesh: ring, mat, age: 0, duration, maxScale });
  }
  function updateDoors(dt) {
    const safeDt = Math.min(0.05, Math.max(0, dt || 0));
    const factor = 1 - Math.exp(-9.5 * safeDt);
    doors.forEach(d => {
      const target = d.open ? 1 : 0;
      d.openAnim += (target - d.openAnim) * factor;
      if (Math.abs(target - d.openAnim) < 0.001) d.openAnim = target;
      const eased = d.openAnim * d.openAnim * (3 - 2 * d.openAnim);
      const dir = d.outDir || 1;
      d.leaf.rotation.y = eased * (Math.PI * 0.52) * dir;
      d.leaf.position.x = eased * (d.width * 0.42);
      d.leaf.position.z = eased * (d.width * 0.45) * dir;
    });
    for (let i = accentRings.length - 1; i >= 0; i--) {
      const r = accentRings[i];
      r.age += dt;
      const p = Math.min(1, r.age / r.duration);
      const sc = 0.6 + p * r.maxScale;
      r.mesh.scale.set(sc, sc, 1);
      r.mat.opacity = (1 - p) * 0.75;
      if (p >= 1) {
        scene.remove(r.mesh);
        r.mesh.geometry.dispose();
        r.mat.dispose();
        accentRings.splice(i, 1);
      }
    }
  }

    function isFlyerBlocked(x, z, pad = 1.25) {
    if (Math.abs(x) > WORLD.halfW - 2.0 || Math.abs(z) > WORLD.halfD - 2.0) return true;
    if (typeof currentThemeTowers !== "undefined" && currentThemeTowers && currentThemeTowers.length) {
      for (const tw of currentThemeTowers) {
        if (Math.abs(x - tw.x) < tw.w * 0.5 + pad && Math.abs(z - tw.z) < tw.d * 0.5 + pad) return true;
      }
    }
    if (houseZones && houseZones.length) {
      for (const h of houseZones) {
        if (x >= h.minX - pad && x <= h.maxX + pad && z >= h.minZ - pad && z <= h.maxZ + pad) {
          const openDoorNear = Array.isArray(doors) && doors.some(d => d.open && Math.hypot(x - d.x, z - d.z) < (d.width || 2.2) + 1.4);
          if (!openDoorNear) return true;
        }
      }
    }
    return false;
  }

  function escapeFlyerPos(x, z, pad = 1.2) {
    let ox = Math.max(-(WORLD.halfW - 2.5), Math.min(WORLD.halfW - 2.5, x));
    let oz = Math.max(-(WORLD.halfD - 2.5), Math.min(WORLD.halfD - 2.5, z));
    const pushOutRect = (minX, maxX, minZ, maxZ) => {
      if (ox >= minX - pad && ox <= maxX + pad && oz >= minZ - pad && oz <= maxZ + pad) {
        const dl = Math.abs(ox - (minX - pad));
        const dr = Math.abs((maxX + pad) - ox);
        const dt = Math.abs(oz - (minZ - pad));
        const db = Math.abs((maxZ + pad) - oz);
        const m = Math.min(dl, dr, dt, db);
        if (m === dl) ox = minX - pad - 0.35;
        else if (m === dr) ox = maxX + pad + 0.35;
        else if (m === dt) oz = minZ - pad - 0.35;
        else oz = maxZ + pad + 0.35;
      }
    };
    if (houseZones && houseZones.length) {
      for (const h of houseZones) pushOutRect(h.minX, h.maxX, h.minZ, h.maxZ);
    }
    if (typeof currentThemeTowers !== "undefined" && currentThemeTowers && currentThemeTowers.length) {
      for (const tw of currentThemeTowers) {
        pushOutRect(tw.x - tw.w * 0.5, tw.x + tw.w * 0.5, tw.z - tw.d * 0.5, tw.z + tw.d * 0.5);
      }
    }
    return { x: ox, z: oz };
  }

  function navigateFlyer(entry, desiredX, desiredZ, dt, time) {
    const cur = entry.group.position;
    if (typeof entry.vx !== "number") entry.vx = 0;
    if (typeof entry.vz !== "number") entry.vz = 0;

    // Gentle desired velocity toward orbit waypoint
    let dvx = desiredX - cur.x;
    let dvz = desiredZ - cur.z;

    // Soft repulsive steering field around houses, towers & world bounds (smooth, no sudden jumps)
    const addAvoid = (minX, maxX, minZ, maxZ, margin, weight) => {
      const cx = Math.max(minX, Math.min(maxX, cur.x));
      const cz = Math.max(minZ, Math.min(maxZ, cur.z));
      const dx = cur.x - cx;
      const dz = cur.z - cz;
      const dist = Math.hypot(dx, dz);
      if (dist < margin) {
        if (dist > 0.001) {
          const push = ((margin - dist) / margin) * weight;
          dvx += (dx / dist) * push;
          dvz += (dz / dist) * push;
        } else {
          // Exactly inside rectangle: nudge softly toward nearest face
          const dl = Math.abs(cur.x - minX);
          const dr = Math.abs(maxX - cur.x);
          const dtFace = Math.abs(cur.z - minZ);
          const dbFace = Math.abs(maxZ - cur.z);
          const m = Math.min(dl, dr, dtFace, dbFace);
          if (m === dl) dvx -= weight * 0.7;
          else if (m === dr) dvx += weight * 0.7;
          else if (m === dtFace) dvz -= weight * 0.7;
          else dvz += weight * 0.7;
        }
      }
    };

    if (houseZones && houseZones.length) {
      for (const h of houseZones) {
        const openDoorNear = Array.isArray(doors) && doors.some(d => d.open && Math.hypot(cur.x - d.x, cur.z - d.z) < (d.width || 2.2) + 1.4);
        if (!openDoorNear) addAvoid(h.minX, h.maxX, h.minZ, h.maxZ, 2.2, 4.5);
      }
    }
    if (typeof currentThemeTowers !== "undefined" && currentThemeTowers && currentThemeTowers.length) {
      for (const tw of currentThemeTowers) {
        addAvoid(tw.x - tw.w * 0.5, tw.x + tw.w * 0.5, tw.z - tw.d * 0.5, tw.z + tw.d * 0.5, 2.2, 4.5);
      }
    }

    // Clamp softly within world bounds
    const bMargin = 3.5;
    if (cur.x > WORLD.halfW - bMargin) dvx -= (cur.x - (WORLD.halfW - bMargin)) * 1.4;
    if (cur.x < -(WORLD.halfW - bMargin)) dvx += (-(WORLD.halfW - bMargin) - cur.x) * 1.4;
    if (cur.z > WORLD.halfD - bMargin) dvz -= (cur.z - (WORLD.halfD - bMargin)) * 1.4;
    if (cur.z < -(WORLD.halfD - bMargin)) dvz += (-(WORLD.halfD - bMargin) - cur.z) * 1.4;

    // Limit target velocity magnitude for consistent, calm cruising speed
    const maxSpeed = 3.4;
    const dLen = Math.hypot(dvx, dvz);
    if (dLen > maxSpeed) {
      dvx = (dvx / dLen) * maxSpeed;
      dvz = (dvz / dLen) * maxSpeed;
    }

    // Low-pass velocity damping removes all jitter
    const vBlend = Math.min(1, dt * 2.6);
    entry.vx += (dvx - entry.vx) * vBlend;
    entry.vz += (dvz - entry.vz) * vBlend;

    // 3D vertical wandering (smooth slow altitude changes)
    if (typeof entry.targetY !== "number" || typeof entry.nextYAt !== "number" || time >= entry.nextYAt) {
      entry.targetY = 2.0 + Math.random() * 5.6;
      entry.nextYAt = time + 2.6 + Math.random() * 3.6;
    }
    const yBlend = Math.min(1, dt * 1.15);
    const waveY = Math.sin(time * 1.4 + entry.phase) * 0.45 + Math.cos(time * 0.7 + entry.phase * 1.3) * 0.2;
    const ny = Math.max(1.6, Math.min(8.6, cur.y + ((entry.targetY + waveY) - cur.y) * yBlend));

    return {
      x: Math.max(-(WORLD.halfW - 1.8), Math.min(WORLD.halfW - 1.8, cur.x + entry.vx * dt)),
      y: ny,
      z: Math.max(-(WORLD.halfD - 1.8), Math.min(WORLD.halfD - 1.8, cur.z + entry.vz * dt))
    };
  }
function updateEnvironmentAnimations(dt) {
    const t = state.time;
    if (riverTex) {
      riverTex.offset.y -= dt * 0.16;
      riverTex.offset.x = Math.sin(t * 0.6) * 0.055 + Math.cos(t * 1.15) * 0.022;
    }
    if (riverMesh) { riverMesh.position.y = 0.02 + Math.sin(t * 2.1) * 0.032 + Math.cos(t * 3.4) * 0.012; }
    if (window._activeFloorMat) {
      // Subtle ambient breathing
      window._activeFloorMat.emissiveIntensity = 0.075 + (Math.sin(t * 1.35) * 0.5 + 0.5) * 0.04;
      // Traveling slim electric current pulses strictly following the circuit polyline
      if (window._neonPulseCtx && window._neonTraces && window._neonPulseTex) {
        const ctx = window._neonPulseCtx;
        ctx.clearRect(0, 0, 512, 512);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (const tr of window._neonTraces) {
          const pts = tr.pts;
          if (!pts || pts.length < 2) continue;
          const lens = tr.lens;
          const totalLen = tr.totalLen;
          if (!lens || totalLen < 1) continue;
          const span = Math.min(76, totalLen * 0.52);
          const head = ((t * tr.speed * 112 + tr.phase * (totalLen + span)) % (totalLen + span));
          const sampleAt = (dist) => {
            let d = Math.max(0, Math.min(totalLen, dist));
            for (let i = 0; i < lens.length; i++) {
              if (d <= lens[i] || i === lens.length - 1) {
                const f = lens[i] > 0 ? Math.min(1, d / lens[i]) : 0;
                return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, y: pts[i].y + (pts[i + 1].y - pts[i].y) * f };
              }
              d -= lens[i];
            }
            return pts[pts.length - 1];
          };
          const steps = 24;
          const useOrangePulse = !tr.isCyan;
          // Broad low-energy aura first, then a tight bright core with a smooth falloff.
          for (let s = 0; s < steps; s++) {
            const d0 = head - span * (s / steps);
            const d1 = head - span * ((s + 1) / steps);
            if (d0 <= 0 || d1 >= totalLen) continue;
            const p0 = sampleAt(d0), p1 = sampleAt(d1);
            const falloff = Math.pow(1 - s / steps, 1.65);
            ctx.strokeStyle = useOrangePulse
              ? `rgba(249,115,22,${(falloff * 0.20).toFixed(3)})`
              : `rgba(34,211,238,${(falloff * 0.22).toFixed(3)})`;
            ctx.lineWidth = 5.8 * falloff + 0.35;
            ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
          }
          for (let s = 0; s < steps; s++) {
            const d0 = head - span * (s / steps);
            const d1 = head - span * ((s + 1) / steps);
            if (d0 <= 0 || d1 >= totalLen) continue;
            const p0 = sampleAt(d0), p1 = sampleAt(d1);
            const falloff = Math.pow(1 - s / steps, 1.25);
            ctx.strokeStyle = useOrangePulse
              ? `rgba(255,190,120,${(falloff * 0.72).toFixed(3)})`
              : `rgba(220,252,255,${(falloff * 0.78).toFixed(3)})`;
            ctx.lineWidth = 0.65 + 1.85 * falloff;
            ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
          }
          // Bright traveling charge at the leading edge, with a tiny bloom.
          if (head > 0 && head < totalLen) {
            const hp = sampleAt(head);
            const glow = ctx.createRadialGradient(hp.x, hp.y, 0.5, hp.x, hp.y, 8.5);
            glow.addColorStop(0, useOrangePulse ? 'rgba(255,245,220,0.95)' : 'rgba(240,255,255,0.98)');
            glow.addColorStop(0.24, useOrangePulse ? 'rgba(249,115,22,0.55)' : 'rgba(34,211,238,0.62)');
            glow.addColorStop(1, useOrangePulse ? 'rgba(249,115,22,0)' : 'rgba(34,211,238,0)');
            ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(hp.x, hp.y, 8.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = useOrangePulse ? 'rgba(255,245,220,0.95)' : 'rgba(240,255,255,0.98)';
            ctx.beginPath(); ctx.arc(hp.x, hp.y, 1.35, 0, Math.PI * 2); ctx.fill();
          }
        }
        window._neonPulseTex.needsUpdate = true;
      }
      // Animated electricity arcs & crackling spark tips on futuristic tower Tesla poles
      if (window._teslaArcs && window._teslaArcs.length) {
        const updateJitter = ((Math.floor(t * 20)) !== (window._teslaLastTick || -1));
        if (updateJitter) window._teslaLastTick = Math.floor(t * 20);
        const _vA = new THREE.Vector3(), _vB = new THREE.Vector3(), _vDir = new THREE.Vector3(), _vUp = new THREE.Vector3(0, 1, 0);
        for (const arc of window._teslaArcs) {
          if (!arc.line || !arc.line.parent) continue;
          if (updateJitter) {
            const arr = arc.geo.attributes.position.array;
            for (let s = 0; s <= arc.segs; s++) {
              const f = s / arc.segs;
              const env = (s === 0 || s === arc.segs) ? 0 : Math.sin(f * Math.PI);
              arr[s * 3] = arc.a.x + (arc.b.x - arc.a.x) * f + (Math.random() - 0.5) * 2 * arc.jitter * env;
              arr[s * 3 + 1] = arc.a.y + (arc.b.y - arc.a.y) * f + (Math.random() - 0.5) * 2 * arc.jitter * env;
              arr[s * 3 + 2] = arc.a.z + (arc.b.z - arc.a.z) * f + (Math.random() - 0.5) * 2 * arc.jitter * env;
            }
            arc.geo.attributes.position.needsUpdate = true;
            const op = arc.baseOpacity * (Math.random() > 0.12 ? (0.72 + Math.random() * 0.28) : 0.30);
            arc.mat.opacity = op;
            if (arc.boltMat && arc.boltSegs) {
              arc.boltMat.opacity = Math.min(1, op);
              for (let s = 0; s < arc.segs; s++) {
                const bm = arc.boltSegs[s];
                _vA.set(arr[s * 3], arr[s * 3 + 1], arr[s * 3 + 2]);
                _vB.set(arr[(s + 1) * 3], arr[(s + 1) * 3 + 1], arr[(s + 1) * 3 + 2]);
                _vDir.subVectors(_vB, _vA);
                const len = _vDir.length();
                bm.position.addVectors(_vA, _vB).multiplyScalar(0.5);
                bm.scale.set(1, Math.max(0.01, len), 1);
                if (len > 0.0001) {
                  _vDir.divideScalar(len);
                  bm.quaternion.setFromUnitVectors(_vUp, _vDir);
                }
              }
            }
          }
        }
      }
      if (window._teslaSparks && window._teslaSparks.length) {
        for (const sp of window._teslaSparks) {
          if (!sp.spark || !sp.spark.parent) continue;
          const pulse = 0.85 + 0.18 * Math.sin(t * 14 + sp.phase);
          sp.spark.scale.setScalar(pulse);
          sp.aura.scale.setScalar(0.85 + 0.22 * Math.abs(Math.sin(t * 11 + sp.phase * 1.7)));
          sp.aura.material.opacity = 0.08 + 0.10 * Math.abs(Math.sin(t * 16 + sp.phase));
        }
      }
    }
    
    
    if (neonDrones && neonDrones.length) {
      for (const dr of neonDrones) {
        const tt = t * 1.2 + dr.phase;
        const nx = dr.bx + Math.sin(tt * 0.55) * dr.radius;
        const nz = dr.bz + Math.cos(tt * 0.42) * dr.radius;
        const dx = nx - dr.group.position.x, dz = nz - dr.group.position.z;
        const drPos = navigateFlyer(dr, nx, nz, dt, state.time); dr.group.position.set(drPos.x, drPos.y, drPos.z);
        if (Math.hypot(dx, dz) > 0.001) dr.group.rotation.y = Math.atan2(dx, dz);
        dr.ring.rotation.z += dt * 3.2; dr.group.rotation.y += Math.sin(state.time * 2.4 + dr.phase) * dt * 1.4;
      }
    }
    if (manorBats && manorBats.length) {
      for (const bt of manorBats) {
        const tt = t * 1.9 + bt.phase;
        const nx = bt.bx + Math.sin(tt * 0.65) * bt.radius;
        const nz = bt.bz + Math.cos(tt * 0.52) * bt.radius;
        const dx = nx - bt.group.position.x, dz = nz - bt.group.position.z;
        const btPos = navigateFlyer(bt, nx, nz, dt, state.time); bt.group.position.set(btPos.x, btPos.y, btPos.z);
        if (Math.hypot(dx, dz) > 0.001) bt.group.rotation.y = Math.atan2(dx, dz);
        const flap = Math.sin(t * 20 + bt.phase) * 0.9;
        bt.wL.rotation.z = -flap;
        bt.wR.rotation.z = flap;
      }
    }
    if (dreamButterflies && dreamButterflies.length) {
      for (const bf of dreamButterflies) {
        const tt = t * 1.4 + bf.phase;
        const nx = bf.bx + Math.sin(tt * 0.7) * bf.radius;
        const nz = bf.bz + Math.cos(tt * 0.5) * bf.radius;
        const dx = nx - bf.group.position.x, dz = nz - bf.group.position.z;
        const bfPos = navigateFlyer(bf, nx, nz, dt, state.time); bf.group.position.set(bfPos.x, bfPos.y, bfPos.z);
        if (Math.hypot(dx, dz) > 0.001) bf.group.rotation.y = Math.atan2(dx, dz);
        const flap = Math.sin(t * 16 + bf.phase) * 0.85;
        bf.wL.rotation.z = -flap;
        bf.wR.rotation.z = flap;
      }
    }
    for (const b of riverFlowBands) {
      const span = (b.isVert ? WORLD.halfD : WORLD.halfW) * 2 + 10;
      const speed = 4.2;
      if (b.isVert) {
        b.mesh.position.z += dt * speed;
        if (b.mesh.position.z > span * 0.5) b.mesh.position.z -= span;
        b.mesh.position.x = riverZone.pos + b.lane + Math.sin(t * 1.2 + b.phase) * 0.22;
      } else {
        b.mesh.position.x += dt * speed;
        if (b.mesh.position.x > span * 0.5) b.mesh.position.x -= span;
        b.mesh.position.z = riverZone.pos + b.lane + Math.cos(t * 1.2 + b.phase) * 0.22;
      }
      b.mesh.material.opacity = 0.1 + 0.07 * (0.5 + 0.5 * Math.sin(t * 1.9 + b.phase));
    }
    for (const tr of windTrees) {
      tr.crown.rotation.z = Math.sin(t * 1.8 + tr.phase) * 0.08;
      tr.crown.rotation.x = Math.cos(t * 1.3 + tr.phase * 0.7) * 0.05;
    }
    for (const g of grassTufts) {
      const gust = Math.sin(t * 2.3 + (g.x || 0) * 0.16 + (g.z || 0) * 0.11 + g.phase);
      let bendX = gust * 0.22;
      let bendZ = Math.cos(t * 1.85 + g.phase) * 0.14;
      if (state.match && state.match.players) {
        for (const pl of state.match.players) {
          if (!pl || pl.caught || pl.y > 1.5) continue;
          const dx = (g.x || 0) - pl.x;
          const dz = (g.z || 0) - pl.z;
          const d2 = dx * dx + dz * dz;
          const rMax = pl.dashTimer > 0 ? 5.2 : 2.8;
          if (d2 > 0.01 && d2 < rMax * rMax) {
            const dist = Math.sqrt(d2);
            const push = (1 - dist / rMax) * (pl.dashTimer > 0 ? 0.72 : 0.36);
            bendZ += (dx / dist) * push;
            bendX -= (dz / dist) * push;
          }
        }
      }
      g.mesh.rotation.z = bendZ;
      g.mesh.rotation.x = bendX;
    }

    const sunAngle = t * 0.1;
    const sx = Math.cos(sunAngle) * 52;
    const sy = 36 + Math.sin(sunAngle) * 10;
    const sz = 24 + Math.sin(sunAngle * 0.7) * 14;
    sun.position.set(sx, sy, sz);
    sunOrb.visible = false; sunOrb.position.set(sx * 1.45, sy * 1.45, sz * 1.45);
    sun.intensity = 2.55 + Math.sin(t * 0.8) * 0.28;
    for (const s of sunShafts) {
      s.mesh.position.x = s.baseX + Math.sin(t * 0.5 + s.phase) * 3.8;
      s.mesh.material.opacity = 0.065 + 0.045 * Math.sin(t * 1.2 + s.phase);
    }
    if (windMotes && windMotes.geometry && windMotes.geometry.attributes.position) {
      const arr = windMotes.geometry.attributes.position.array;
      const tid = (windMotes.userData && windMotes.userData.themeId) || 1;
      const phases = windMotes.userData && windMotes.userData.phase;
      for (let i = 0; i < arr.length; i += 3) {
        const idx = i / 3;
        const ph = phases ? phases[idx] : idx;
        if (tid === 1) {
          // Ashen Manor: brisk swirling snow/ash flakes
          arr[i] += Math.cos(t * 1.4 + ph) * dt * 3.1;
          arr[i + 1] -= dt * 2.4;
          arr[i + 2] += Math.sin(t * 1.6 + ph) * dt * 2.6;
          if (arr[i + 1] < 0.35) arr[i + 1] = 5.6;
        } else if (tid === 2) {
          // Dreamland Citadel: sweeping blossom leaves / petals
          arr[i] += dt * 3.6 + Math.sin(t * 2.6 + ph) * dt * 2.2;
          arr[i + 1] -= dt * 1.6;
          arr[i + 2] += Math.cos(t * 2.2 + ph) * dt * 2.1;
          if (arr[i + 1] < 0.4) arr[i + 1] = 5.5;
        } else {
          // Neon Grid Hub: rising & gliding data diamonds
          arr[i] += Math.sin(t * 2.4 + ph) * dt * 2.8;
          arr[i + 1] += Math.cos(t * 2.9 + ph) * dt * 1.4;
          arr[i + 2] += dt * 3.8;
          if (arr[i + 2] > WORLD.halfD) arr[i + 2] = -WORLD.halfD;
        }
        // Interactive wake/repulsion from nearby players (stronger when dashing!)
        if (state.match && state.match.players) {
          for (const pl of state.match.players) {
            if (!pl || pl.caught) continue;
            const dx = arr[i] - pl.x;
            const dz = arr[i + 2] - pl.z;
            const d2 = dx * dx + dz * dz;
            const rMax = pl.dashTimer > 0 ? 9.5 : 5.2;
            if (d2 > 0.04 && d2 < rMax * rMax && Math.abs(arr[i + 1] - (pl.y + 1.4)) < 4.5) {
              const dist = Math.sqrt(d2);
              const force = (1 - dist / rMax) * (pl.dashTimer > 0 ? 18.0 : 7.5) * dt;
              arr[i] += (dx / dist) * force;
              arr[i + 1] += force * 0.45;
              arr[i + 2] += (dz / dist) * force;
            }
          }
        }
        if (arr[i] > WORLD.halfW) arr[i] = -WORLD.halfW;
        if (arr[i] < -WORLD.halfW) arr[i] = WORLD.halfW;
      }
      windMotes.geometry.attributes.position.needsUpdate = true;
    }
  }

  const losRaycaster = new THREE.Raycaster();
  const losFadedObjects = new Map();
  let lastLosRaycastAt = 0;
  function updateOccluders(me, dt) {
    if (!me) return;
    const now = performance.now();
    // Ray checks are intentionally throttled: 20-25 checks/sec is sufficient
    // for smooth occlusion response and much cheaper on older mobile GPUs/CPUs.
    if (now - lastLosRaycastAt >= 75) {
      lastLosRaycastAt = now;
      const hitsNow = new Set();
      camera.updateMatrixWorld(true);
      mapGroup.updateMatrixWorld(true);
      const origin = camera.position.clone();
      // Wide silhouette fan: cover the avatar plus generous margins so walls
      // fade as complete pieces instead of leaving a narrow see-through slit.
      const horizontal = [-3.2, -2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4, 3.2];
      const heights = [0.18, 0.85, 1.55, 2.25, 2.95, 3.65, 4.35];
      for (const h of heights) {
        for (const dx of horizontal) {
          const target = new THREE.Vector3(me.x + dx, me.y + h, me.z);
          const direction = target.clone().sub(origin);
          const distance = direction.length();
          if (distance < 0.5) continue;
          direction.normalize();
          losRaycaster.set(origin, direction);
          losRaycaster.near = 0.08;
          losRaycaster.far = Math.max(0.15, distance - 0.16);
          const intersections = losRaycaster.intersectObject(mapGroup, true);
          for (const hit of intersections) {
            const obj = hit.object;
            if (!obj || !obj.isMesh || !obj.material || obj.userData.noLOSFade) continue;
            const gp = obj.geometry && obj.geometry.parameters;
            if (gp && ((gp.width || 0) > WORLD.halfW * 1.5 || (gp.depth || 0) > WORLD.halfD * 1.5)) continue;
            hitsNow.add(obj);
          }
        }
      }
      // Store latest result for the frame-by-frame opacity interpolation below.
      for (const [obj, record] of Array.from(losFadedObjects.entries())) {
        if (!hitsNow.has(obj)) {
          obj.material = record.original;
          record.clones.forEach(m => m.dispose && m.dispose());
          losFadedObjects.delete(obj);
        }
      }
      for (const obj of hitsNow) {
        if (losFadedObjects.has(obj)) continue;
        const original = obj.material;
        const clones = Array.isArray(original) ? original.map(m => m.clone()) : [original.clone()];
        clones.forEach(m => {
          m.transparent = true;
          m.depthWrite = false;
          m.opacity = 0.20; // 80% see-through; the much broader ray fan clears more of the view.
          m.needsUpdate = true;
        });
        obj.material = Array.isArray(original) ? clones : clones[0];
        losFadedObjects.set(obj, { original, clones });
      }
    }
    // Keep a steady, soft transition without repeating expensive raycasts.
    for (const record of losFadedObjects.values()) {
      record.clones.forEach(mat => {
        if (mat && typeof mat.opacity === "number") mat.opacity += (0.20 - mat.opacity) * Math.min(1, dt * 18);
      });
    }
  }

  function resolveCollisions(p, prevX, prevZ) {
    for (const c of wallColliders) {
      if (p.y >= c.topY - 0.35 || p.y + 1.4 <= c.minY) continue;
      const minX = c.minX - PLAYER_RADIUS, maxX = c.maxX + PLAYER_RADIUS, minZ = c.minZ - PLAYER_RADIUS, maxZ = c.maxZ + PLAYER_RADIUS;
      if (p.x > minX && p.x < maxX && p.z > minZ && p.z < maxZ) {
        const m = Math.min(Math.abs(p.x - minX), Math.abs(maxX - p.x), Math.abs(p.z - minZ), Math.abs(maxZ - p.z));
        if (m === Math.abs(p.x - minX)) p.x = minX; else if (m === Math.abs(maxX - p.x)) p.x = maxX; else if (m === Math.abs(p.z - minZ)) p.z = minZ; else p.z = maxZ;
      }
    }
    // Block closed doorway, and when opened, block the swung-open door leaf itself so players can't walk through it
    for (const d of doors) {
      if (p.y >= d.height - 0.2) continue;
      if (d.open && d.openAnim > 0.35) {
        const dir = d.outDir || 1;
        const leafX = d.isHoriz ? d.x + d.width * 0.42 : d.x + d.width * 0.45 * dir;
        const leafZ = d.isHoriz ? d.z + d.width * 0.45 * dir : d.z - d.width * 0.42;
        const lhw = d.isHoriz ? 0.35 : d.width * 0.42;
        const lhd = d.isHoriz ? d.width * 0.42 : 0.35;
        const minX = leafX - lhw - PLAYER_RADIUS, maxX = leafX + lhw + PLAYER_RADIUS;
        const minZ = leafZ - lhd - PLAYER_RADIUS, maxZ = leafZ + lhd + PLAYER_RADIUS;
        if (p.x > minX && p.x < maxX && p.z > minZ && p.z < maxZ) {
          const m = Math.min(Math.abs(p.x - minX), Math.abs(maxX - p.x), Math.abs(p.z - minZ), Math.abs(maxZ - p.z));
          if (m === Math.abs(p.x - minX)) p.x = minX;
          else if (m === Math.abs(maxX - p.x)) p.x = maxX;
          else if (m === Math.abs(p.z - minZ)) p.z = minZ;
          else p.z = maxZ;
        }
        continue;
      }
      const hw = d.isHoriz ? d.width * 0.45 : 0.65, hd = d.isHoriz ? 0.65 : d.width * 0.45;
      const doorMinX = d.x - hw - PLAYER_RADIUS * 0.35, doorMaxX = d.x + hw + PLAYER_RADIUS * 0.35;
      const doorMinZ = d.z - hd - PLAYER_RADIUS * 0.35, doorMaxZ = d.z + hd + PLAYER_RADIUS * 0.35;
      if (p.x > doorMinX && p.x < doorMaxX && p.z > doorMinZ && p.z < doorMaxZ) {
        const pushX = Math.min(Math.abs(p.x - doorMinX), Math.abs(doorMaxX - p.x));
        const pushZ = Math.min(Math.abs(p.z - doorMinZ), Math.abs(doorMaxZ - p.z));
        if (pushX < pushZ) p.x = p.x < d.x ? doorMinX : doorMaxX;
        else p.z = p.z < d.z ? doorMinZ : doorMaxZ;
      }
    }
  }

  function getFloorInfo(p) {
    let floorY = 0, onBridge = false;
    let onRamp = false, rampY = 0;
    for (const r of roofPlatforms) {
      if (p.x >= r.minX && p.x <= r.maxX && p.z >= r.minZ && p.z <= r.maxZ) {
        const snapTol = 1.35;
        // Only consider decks/roofs the player is actually on or jumping up onto
        if (p.y >= r.topY - snapTol && r.topY > floorY) {
          floorY = r.topY;
          onBridge = !!r.isBridge;
        }
      }
    }
    for (const st of stairRamps) {
      if (p.x >= st.minX && p.x <= st.maxX && p.z >= st.minZ && p.z <= st.maxZ) {
        let frac = 0;
        if (st.dir === "south") frac = (p.z - st.minZ) / Math.max(0.1, st.maxZ - st.minZ);
        else if (st.dir === "north") frac = (st.maxZ - p.z) / Math.max(0.1, st.maxZ - st.minZ);
        else if (st.dir === "east") frac = (p.x - st.minX) / Math.max(0.1, st.maxX - st.minX);
        else frac = (st.maxX - p.x) / Math.max(0.1, st.maxX - st.minX);
        frac = Math.max(0, Math.min(1, frac));
        const candidateY = st.yBottom + frac * (st.yTop - st.yBottom);
        // Must enter the staircase near its bottom/top storey elevation so you move floor-by-floor
        const nearBottom = Math.abs(p.y - st.yBottom) <= 1.25;
        const nearTop = Math.abs(p.y - st.yTop) <= 1.25;
        const withinSpan = p.y >= st.yBottom - 0.85 && p.y <= st.yTop + 0.85 && Math.abs(p.y - candidateY) <= 1.45;
        if ((nearBottom || nearTop || withinSpan) && (!onRamp || Math.abs(candidateY - p.y) < Math.abs(rampY - p.y))) {
          onRamp = true;
          rampY = candidateY;
        }
      }
    }
    if (onRamp) {
      // Clamp rampY to at most one storey above current floorY to prevent skipping floors
      const maxStepY = floorY + 3.4;
      floorY = Math.min(rampY, Math.max(floorY, maxStepY));
    }
    return { floorY, onBridge, onRamp };
  }

  function updateMatch(dt) {
    const mSeeker = state.match;
    if (mSeeker) {
      ensureUniquePlayerNames(mSeeker.players);
      if (enforceSingleSeeker(mSeeker, mSeeker.seekerId)) {
        rebuildPlayerMeshes();
      }
    }
    const m = state.match; if (!m || m.ended) return;
    updateDoors(dt); if (typeof updateDashPuffs === "function") updateDashPuffs(dt); if (typeof updateHook === "function") updateHook(dt, getMe(), state.match);
    for (const it of interactives) {
      if (it.mesh) {
        if (it.type === "portal") it.mesh.rotation.z += dt * 1.4;
        if (it.type === "beacon") { it.mesh.rotation.y += dt * 2.1; it.mesh.position.y = 1.5 + Math.sin(state.time * 3.2) * 0.25; }
        it.mesh.scale.setScalar(it.cd > 0 ? 0.65 : 1.0); if (it.coreMesh) it.coreMesh.scale.setScalar(it.cd > 0 ? 0.65 : 1.0);
      }
    }
    updateEnvironmentAnimations(dt);
    if (m.unlimited) {
      m.timeLeft = Infinity;
      document.getElementById("hud-timer").textContent = "∞";
    } else if (typeof m.endsAt === "number") {
      m.timeLeft = Math.max(0, (m.endsAt - Date.now()) / 1000);
      document.getElementById("hud-timer").textContent = `${String(Math.floor(m.timeLeft / 60)).padStart(2, "0")}:${String(Math.floor(m.timeLeft % 60)).padStart(2, "0")}`;
    } else {
      m.timeLeft = Math.max(0, m.timeLeft - dt);
      document.getElementById("hud-timer").textContent = `${String(Math.floor(m.timeLeft / 60)).padStart(2, "0")}:${String(Math.floor(m.timeLeft % 60)).padStart(2, "0")}`;
    }
    const me = getMe(), seeker = m.players.find(p => p.role === "seeker");

    if (seeker && !seeker.caught) { viewRangeRing.visible = true; viewRangeFill.visible = false; viewRangeRing.position.set(seeker.x, seeker.y + 0.16, seeker.z); }
    else { viewRangeRing.visible = false; viewRangeFill.visible = false; }

    for (const p of m.players) {
      p.dashCd = Math.max(0, p.dashCd - dt); p.dashTimer = Math.max(0, p.dashTimer - dt); p.skillCd = Math.max(0, p.skillCd - dt); p.veilTimer = Math.max(0, p.veilTimer - dt); p.scanTimer = Math.max(0, p.scanTimer - dt); if (p._hookLockTimer > 0) p._hookLockTimer = Math.max(0, p._hookLockTimer - dt);

      const activeHumans = m.players.filter(pl => !pl.isBot).map(pl => pl.id).sort();
      const isBotHost = activeHumans.length <= 1 || activeHumans[0] === clientId;
      const botSyncFresh = p.isBot && (Date.now() - (p._lastBotSyncMs || 0) < 1800);
      const isRemoteSynced = (p.id !== clientId) && (!p.isBot || (!isBotHost && botSyncFresh));
      if (isRemoteSynced) {
        const targetX = p.tx ?? p.x;
        const targetY = p.ty ?? p.y;
        const targetZ = p.tz ?? p.z;
        const lerpRate = Math.min(1, dt * 14);
        const distJump = Math.hypot(targetX - p.x, targetZ - p.z);
        if (distJump > 14 || !p._netInit) {
          p.x = targetX; p.y = targetY; p.z = targetZ; p.yaw = p.tyaw ?? p.yaw;
          p._netInit = true;
        } else {
          p.x += (targetX - p.x) * lerpRate;
          p.y += (targetY - p.y) * Math.min(1, dt * 14);
          p.z += (targetZ - p.z) * lerpRate;
          let dyaw = (p.tyaw ?? p.yaw) - p.yaw;
          while (dyaw > Math.PI) dyaw -= Math.PI * 2;
          while (dyaw < -Math.PI) dyaw += Math.PI * 2;
          p.yaw += dyaw * Math.min(1, dt * 14);
        }
      } else {
        let ix = 0, iz = 0;
        if (p.id === clientId && !p.isBot) {
          if (state.keys.has("w") || state.keys.has("arrowup")) iz -= 1; if (state.keys.has("s") || state.keys.has("arrowdown")) iz += 1;
          if (state.keys.has("a") || state.keys.has("arrowleft")) ix -= 1; if (state.keys.has("d") || state.keys.has("arrowright")) ix += 1;
          if (Math.hypot(state.joy.dx, state.joy.dy) > 0.08) { ix = state.joy.dx; iz = state.joy.dy; }
        } else if (p.isBot && !p.caught) {
          p.botTimer -= dt;
          if (p.botTimer <= 0) {
            p.botTimer = p.role === "seeker" ? 0.25 : (0.9 + Math.random() * 1.3);
            if (p.role === "seeker") {
              // Trigger Aether Pulse proactively when no hider is directly visible
              if (p.skillCd <= 0 && (!p.searchTimer || p.searchTimer <= 0.5)) {
                p.scanTimer = 4.5; p.skillCd = 10.0; pulseWaveTimer = 1.35;
              }
              const visibleHiders = m.players.filter(h => {
                if (h.role !== "hider" || h.caught) return false;
                const dist = Math.hypot(h.x - p.x, h.z - p.z);
                if (p.scanTimer > 0) return dist <= PULSE_WAVE_RANGE;
                if (h.veilTimer > 0 && dist > 3.2) return false;
                if (dist > SEEKER_VIEW_RANGE + 3.0) return false;
                const angleToHider = Math.atan2(h.x - p.x, h.z - p.z);
                let diff = angleToHider - p.yaw;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                const inCone = Math.abs(diff) <= 1.55 || dist < 6.8;
                return inCone && (dist < 4.2 || hasLineOfSight(p, h));
              });
              const chaseTarget = visibleHiders.length
                ? [...visibleHiders].sort((a, b) => {
                    const da = Math.hypot(a.x - p.x, a.z - p.z) - (a.veilTimer > 0 ? 4 : 0);
                    const db = Math.hypot(b.x - p.x, b.z - p.z) - (b.veilTimer > 0 ? 4 : 0);
                    return da - db;
                  })[0]
                : null;
              if (chaseTarget) {
                p.lastSeenX = chaseTarget.x;
                p.lastSeenZ = chaseTarget.z;
                p.lastSeenVx = (chaseTarget.x - (chaseTarget._prevBotX ?? chaseTarget.x)) / 0.25;
                p.lastSeenVz = (chaseTarget.z - (chaseTarget._prevBotZ ?? chaseTarget.z)) / 0.25;
                chaseTarget._prevBotX = chaseTarget.x;
                chaseTarget._prevBotZ = chaseTarget.z;
                p.searchTimer = 6.5;
              } else if (p.searchTimer > 0) {
                p.searchTimer = Math.max(0, p.searchTimer - 0.25);
              }

              if (chaseTarget) {
                const distToGoal = Math.hypot(chaseTarget.x - p.x, chaseTarget.z - p.z);
                const leadSec = Math.min(0.65, distToGoal / 18);
                let goalX = chaseTarget.x + (p.lastSeenVx || 0) * leadSec;
                let goalZ = chaseTarget.z + (p.lastSeenVz || 0) * leadSec;
                const tHouse = getHouseIndex(chaseTarget.x, chaseTarget.z);
                const sHouse = getHouseIndex(p.x, p.z);
                if (tHouse !== -1 && sHouse !== tHouse && houseZones[tHouse]) {
                  const hz = houseZones[tHouse];
                  const hcx = (hz.minX + hz.maxX) * 0.5, hcz = (hz.minZ + hz.maxZ) * 0.5;
                  const hDoors = doors.filter(d => Math.hypot(d.x - hcx, d.z - hcz) < Math.max(hz.maxX - hz.minX, hz.maxZ - hz.minZ) * 0.85);
                  if (hDoors.length) {
                    const dPick = [...hDoors].sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
                    if (!dPick.open && Math.hypot(dPick.x - p.x, dPick.z - p.z) < 9.5) {
                      dPick.open = true;
                      sendNetPacket("door_toggle", { id: dPick.id, open: true });
                      playSfx("door_open");
                    }
                    goalX = dPick.x + (hcx - dPick.x) * 0.4;
                    goalZ = dPick.z + (hcz - dPick.z) * 0.4;
                  }
                }
                // Steer across bridges if river separates seeker from target
                const crossesRiver = (riverZone.axis === "z" && ((p.x - riverZone.pos) * (goalX - riverZone.pos) < 0))
                  || (riverZone.axis === "x" && ((p.z - riverZone.pos) * (goalZ - riverZone.pos) < 0));
                const themeObj = THEMES[m.room && m.room.id] || THEMES[1];
                if (crossesRiver && themeObj && themeObj.bridges && themeObj.bridges.length) {
                  const br = [...themeObj.bridges].sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
                  if (Math.hypot(br.x - p.x, br.z - p.z) > 3.5) {
                    goalX = br.x; goalZ = br.z;
                  }
                }
                p.botTarget = { x: goalX, z: goalZ, ttl: 14 };
                p.botPatrol = null;
                p.botAngle = Math.atan2(goalZ - p.z, goalX - p.x);
                if (p.dashCd <= 0 && distToGoal > 3.4 && distToGoal < 17) {
                  p.dashTimer = 0.22; p.dashCd = 2.2;
                }
                if (p.grounded && (distToGoal < 6.8 || Math.abs(chaseTarget.y - p.y) > 1.1) && Math.random() < 0.65) {
                  p.vy = 21.5; p.grounded = false;
                }
              } else {
                if (p.searchTimer > 0 && p.lastSeenX !== null && p.lastSeenZ !== null) {
                  p.botAngle = Math.atan2(p.lastSeenZ - p.z, p.lastSeenX - p.x);
                  if (Math.hypot(p.lastSeenX - p.x, p.lastSeenZ - p.z) < 2.2) {
                    p.searchTimer = 0;
                  }
                } else {
                  // Sweep toward nearest remaining uncaught hider's general sector
                  const aliveHiders = m.players.filter(h => h.role === "hider" && !h.caught);
                  if (aliveHiders.length && (!p.botPatrol || Math.hypot(p.botPatrol.x - p.x, p.botPatrol.z - p.z) < 3.5 || (p.botPatrol.ttl-- <= 0))) {
                    const nearest = [...aliveHiders].sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
                    const jitterX = (Math.random() - 0.5) * 10;
                    const jitterZ = (Math.random() - 0.5) * 10;
                    p.botPatrol = {
                      x: Math.max(-WORLD.halfW + 4, Math.min(WORLD.halfW - 4, nearest.x + jitterX)),
                      z: Math.max(-WORLD.halfD + 4, Math.min(WORLD.halfD - 4, nearest.z + jitterZ)),
                      ttl: 12
                    };
                  }
                  if (p.botPatrol) p.botAngle = Math.atan2(p.botPatrol.z - p.z, p.botPatrol.x - p.x);
                }
              }
              // Open any closed door directly in seeker bot's path
              for (const d of doors) {
                if (!d.open && Math.hypot(d.x - p.x, d.z - p.z) < 6.2 && p.y < d.height) {
                  d.open = true;
                  sendNetPacket("door_toggle", { id: d.id, open: true });
                  playSfx("door_open");
                }
              }
            } else {
              // Active escape AI: flee seeker, break line-of-sight behind houses/trees, use Veil & Dash
              const seekerRef = m.players.find(pl => pl.role === "seeker" && !pl.caught);
              const distToSeeker = seekerRef ? Math.hypot(seekerRef.x - p.x, seekerRef.z - p.z) : 999;
              if (seekerRef && distToSeeker < 17) {
                const awayAngle = Math.atan2(p.z - seekerRef.z, p.x - seekerRef.x);
                // Pick best of 5 candidate escape angles (preferring cover & staying in bounds)
                const candidates = [awayAngle, awayAngle + 0.55, awayAngle - 0.55, awayAngle + 1.1, awayAngle - 1.1];
                let bestAngle = awayAngle, bestScore = -1e9;
                for (const ang of candidates) {
                  const tx = p.x + Math.cos(ang) * 7;
                  const tz = p.z + Math.sin(ang) * 7;
                  const inBounds = Math.abs(tx) < WORLD.halfW - 3 && Math.abs(tz) < WORLD.halfD - 3;
                  const distGain = Math.hypot(tx - seekerRef.x, tz - seekerRef.z);
                  const losPenalty = hasLineOfSight(seekerRef, { x: tx, y: p.y, z: tz }) ? -18 : 14;
                  const score = distGain + losPenalty + (inBounds ? 0 : -40);
                  if (score > bestScore) { bestScore = score; bestAngle = ang; }
                }
                p.botAngle = bestAngle;
                if (p.skillCd <= 0 && distToSeeker < 12) {
                  p.veilTimer = 5.0; p.skillCd = 9.0;
                }
                if (p.dashCd <= 0 && distToSeeker < 8.5) {
                  p.dashTimer = 0.22; p.dashCd = 2.6;
                }
              } else {
                if (!p.botEscapePt || Math.hypot(p.botEscapePt.x - p.x, p.z - p.botEscapePt.z) < 3.0 || (p.botEscapePt.ttl-- <= 0)) {
                  const spots = [[-20,-12],[20,-12],[-20,12],[20,12],[0,-14],[0,14],[-26,0],[26,0]];
                  const pick = spots[Math.floor(Math.random() * spots.length)];
                  p.botEscapePt = { x: pick[0] + (Math.random() - 0.5) * 5, z: pick[1] + (Math.random() - 0.5) * 5, ttl: 14 };
                }
                p.botAngle = Math.atan2(p.botEscapePt.z - p.z, p.botEscapePt.x - p.x);
              }
              if (p.grounded && Math.random() < 0.35) { p.vy = 21.5; p.grounded = false; }
            }
          }
          const botMoveMag = p.role === "seeker" ? 0.92 : 0.94;
          ix = Math.cos(p.botAngle) * botMoveMag; iz = Math.sin(p.botAngle) * botMoveMag;
        }
        if (p.isBot && !p.caught) {
          const moved = Math.hypot(p.x - (p._lastBotX ?? p.x), p.z - (p._lastBotZ ?? p.z));
          p._stuckT = (p._stuckT || 0) + dt;
          if (p._stuckT > 0.65) {
            if (moved < 0.18) {
              p.botAngle = (p.botAngle || 0) + 1.35 + Math.random() * 1.4;
              p.botTarget = null;
              p.botPatrol = null;
              if (p.grounded) { p.vy = 21.5; p.grounded = false; }
            }
            p._lastBotX = p.x; p._lastBotZ = p.z; p._stuckT = 0;
          }
        }
        const len = Math.hypot(ix, iz); if (len > 1) { ix /= len; iz /= len; } if (len > 0.05) p.yaw = Math.atan2(ix, iz);

        const prevFloor = getFloorInfo(p);
        const inRiver = (riverZone.axis === "z" ? Math.abs(p.x - riverZone.pos) < riverZone.halfW : Math.abs(p.z - riverZone.pos) < riverZone.halfW) && p.y < 0.35 && !prevFloor.onBridge;
        const speedMult = (p.dashTimer > 0 ? 2.1 : 1) * (inRiver ? 0.45 : 1);
        const speed = (p.role === "seeker" ? 7.6 : 7.1) * speedMult;

        const prevX = p.x, prevZ = p.z;
        p.x = Math.max(-WORLD.halfW + 1.2, Math.min(WORLD.halfW - 1.2, p.x + ix * speed * dt));
        p.z = Math.max(-WORLD.halfD + 1.2, Math.min(WORLD.halfD - 1.2, p.z + iz * speed * dt));
        resolveCollisions(p, prevX, prevZ);

        const { floorY, onRamp } = getFloorInfo(p);
        if (onRamp && p.grounded && p.vy <= 0 && Math.abs(p.y - prevFloor.floorY) < 0.45) {
          p.y = floorY;
          p.vy = 0;
          p.grounded = true;
        } else {
          p.vy -= 28 * dt; p.y += p.vy * dt;
          if (p.y <= floorY) { p.y = floorY; p.vy = 0; p.grounded = true; }
        }
      }

      if (p.role === "hider" && !p.caught && seeker && Math.hypot(p.x - seeker.x, p.z - seeker.z) < 1.45 && Math.abs(p.y - seeker.y) < 2.2) {
        p.caught = true;
        playSfx("caught");
        showBanner(tStr("found_msg", { name: p.name }), 1800);
        if (seeker.id === clientId || p.id === clientId) {
          sendNetPacket("player_caught", {
            roomId: (m.room && m.room.id) || state.currentRoomId,
            targetId: p.id,
            byId: seeker.id
          });
        }
      }

      const mesh = playerMeshes.get(p.id);
      if (mesh) {
        const prevMx = mesh.position.x, prevMz = mesh.position.z;
        const moveSpd = Math.hypot(p.x - prevMx, p.z - prevMz) / Math.max(0.008, dt);
        mesh.position.set(p.x, p.y, p.z);
        if (mesh.userData.legL && mesh.userData.legR) {
          if (moveSpd > 0.35 && !p.caught) {
            const phase = state.time * 14 + (p.id.length * 1.7);
            const swing = Math.sin(phase) * Math.min(0.85, moveSpd * 0.08);
            mesh.userData.legL.rotation.x = swing;
            mesh.userData.legR.rotation.x = -swing;
            if (mesh.userData.kneeL) mesh.userData.kneeL.rotation.x = Math.max(0, -swing * 0.85);
            if (mesh.userData.kneeR) mesh.userData.kneeR.rotation.x = Math.max(0, swing * 0.85);
            if (mesh.userData.armL && mesh.userData.armR) {
              mesh.userData.armL.rotation.x = -swing * 0.9;
              mesh.userData.armR.rotation.x = swing * 0.9;
              if (mesh.userData.elbowL) mesh.userData.elbowL.rotation.x = -0.35 - Math.abs(Math.sin(phase)) * 0.45;
              if (mesh.userData.elbowR) mesh.userData.elbowR.rotation.x = -0.35 - Math.abs(Math.cos(phase)) * 0.45;
              mesh.userData.armL.position.y = 1.56 + Math.abs(Math.sin(phase)) * 0.07;
              mesh.userData.armR.position.y = 1.56 + Math.abs(Math.sin(phase)) * 0.07;
            }
            if (mesh.userData.torso) mesh.userData.torso.position.y = 1.18 + Math.abs(Math.sin(phase)) * 0.1;
          } else {
            mesh.userData.legL.rotation.x *= 0.8;
            mesh.userData.legR.rotation.x *= 0.8;
            if (mesh.userData.kneeL) mesh.userData.kneeL.rotation.x *= 0.8;
            if (mesh.userData.kneeR) mesh.userData.kneeR.rotation.x *= 0.8;
            if (mesh.userData.armL && mesh.userData.armR) {
              mesh.userData.armL.rotation.x *= 0.8;
              mesh.userData.armR.rotation.x *= 0.8;
              if (mesh.userData.elbowL) mesh.userData.elbowL.rotation.x *= 0.8;
              if (mesh.userData.elbowR) mesh.userData.elbowR.rotation.x *= 0.8;
              mesh.userData.armL.position.y = 1.56;
              mesh.userData.armR.position.y = 1.56;
            }
            if (mesh.userData.torso) mesh.userData.torso.position.y = 1.18;
          }
        } mesh.rotation.y = p.yaw;
        const distToSeeker = !seeker ? 0 : Math.hypot(p.x - seeker.x, p.z - seeker.z);
        const inSeekerRange = distToSeeker <= SEEKER_VIEW_RANGE;
        const inPulseRange = distToSeeker <= PULSE_WAVE_RANGE;
        const canSee = hasLineOfSight(seeker, p);
        const pulsing = Boolean(seeker && seeker.scanTimer > 0);
        let visible = true, opacity = 1;
        if (me && me.role === "seeker" && p.role === "hider" && !p.caught) {
          if (p.veilTimer > 0 && !(pulsing && inPulseRange)) visible = false;
          else if (!inSeekerRange || !canSee) {
            visible = Boolean(pulsing && inPulseRange);
          }
        }
        if (p.id === clientId && p.role === "hider" && p.veilTimer > 0) opacity = 0.42;
        if (mesh.userData.caughtRing) mesh.userData.caughtRing.visible = !!p.caught;
        if (mesh.userData.seekerAura) {
          const pulse = 1 + 0.16 * Math.sin(state.time * 6);
          mesh.userData.seekerAura.scale.set(pulse, pulse, 1);
        }
        if (p.caught) opacity = 0.32;
        mesh.visible = visible;
        if (mesh.userData.nameSprite) {
          const hideTagBehindWall = (me && me.role === "seeker" && p.role === "hider" && !p.caught && !canSee);
          mesh.userData.nameSprite.visible = visible && !hideTagBehindWall;
          if (mesh.userData.nameSprite.material) {
            mesh.userData.nameSprite.material.transparent = true;
            mesh.userData.nameSprite.material.opacity = hideTagBehindWall ? 0 : opacity;
          }
        }
        mesh.userData.materials.forEach(mat => {
          mat.transparent = opacity < 0.99;
          mat.opacity = opacity;
          if (mat.emissive) {
            const baseHex = (mat.userData && mat.userData.baseEmissive !== undefined) ? mat.userData.baseEmissive : 0x000000;
            const baseInt = (mat.userData && mat.userData.baseEmissiveIntensity !== undefined) ? mat.userData.baseEmissiveIntensity : 0;
            if (p.caught) {
              mat.emissive.setHex(0x881337);
              mat.emissiveIntensity = 0.55;
            } else if (p.id === clientId && p.role === "hider" && p.veilTimer > 0) {
              mat.emissive.setHex(0x38bdf8);
              mat.emissiveIntensity = 0.55;
            } else {
              mat.emissive.setHex(baseHex);
              mat.emissiveIntensity = baseInt;
            }
          }
        });
        const showMarker = Boolean(pulsing && inPulseRange && p.role === "hider" && !p.caught && me && me.role === "seeker");
        setRevealMarker(p.id, p, showMarker);
      }
    }

    updateOccluders(me, dt);

    const hiders = m.players.filter(p => p.role === "hider"), uncaught = hiders.filter(p => !p.caught);
    const meFloor = me ? getFloorInfo(me).floorY : 0;
    const storey = meFloor < 0.6 ? 0 : Math.round(meFloor / 3.2);
    const floorLbl = storey <= 0 ? tStr("floor_ground") : (storey >= 3 ? tStr("floor_roof") : tStr("floor_level", { n: storey }));
    const caughtCount = hiders.length - uncaught.length;
    document.getElementById("hud-alive").textContent = `${floorLbl} • ${uncaught.length} Safe / ${caughtCount} Caught`;
    if (me) {
      document.getElementById("dash-cd").textContent = me.dashCd > 0 ? me.dashCd.toFixed(1) + "s" : tStr("ready");
      const skillReady = me.skillCd <= 0;
      const skillBtn = document.getElementById("btn-skill");
      document.getElementById("skill-cd").textContent = skillReady ? tStr("ready") : me.skillCd.toFixed(1) + "s";
      skillBtn.classList.toggle("ready", skillReady);
      skillBtn.classList.toggle("cooldown", !skillReady);
      const skillActive = (me.role === "hider" && me.veilTimer > 0) || (me.role === "seeker" && me.scanTimer > 0);
      document.getElementById("btn-skill").classList.toggle("skill-active", skillActive);
      if (pulseWaveTimer > 0 && seeker) {
        pulseWaveTimer = Math.max(0, pulseWaveTimer - dt);
        const prog = 1 - (pulseWaveTimer / 1.35);
        const radius = 1.5 + prog * 34;
        pulseWaveRing.visible = true;
        pulseWaveRing.position.set(seeker.x, seeker.y + 0.25, seeker.z);
        pulseWaveRing.scale.set(radius, radius, 1);
        pulseWaveRing.material.opacity = (1 - prog) * 0.85;
      } else {
        pulseWaveRing.visible = false;
      }
      const nearInter = me.y < 2.8 ? pickBestInteractive(me, 4.6) : null;
      const nearDoor = me.y < 2.8 && (Boolean(nearInter) || Boolean(pickBestDoor(me, 6.2)));
      const doorBtn = document.getElementById("btn-door");
      doorBtn.classList.toggle("ready", nearDoor);
      doorBtn.classList.toggle("in-range", nearDoor);
      document.getElementById("door-sub").textContent = nearInter ? nearInter.type.toUpperCase() : (nearDoor ? tStr("toggle") : (me.y >= 2.8 ? tStr("roof") : tStr("near")));
      document.getElementById("jump-sub").textContent = me.y > 6 ? tStr("tower") : (me.grounded ? tStr("roof") : tStr("air"));
    }

    playerMeshes.forEach(mesh => {
        if (mesh && mesh.userData && mesh.userData.nameSprite) {
          const isStill = state.cameraMode === "still";
          const targetScale = isStill ? 2.15 : 1.0;
          const sp = mesh.userData.nameSprite;
          if (sp) {
            if (sp.scale) sp.scale.set(targetScale * 7.6, targetScale * 1.9, 1);
            if (sp.position) sp.position.y = isStill ? 7.8 : 4.95;
          }
        }
      });
      if (state.cameraMode === "follow" && me) {
      camera.position.lerp(new THREE.Vector3(me.x * 0.72, me.y + 19, me.z * 0.72 + 23), Math.min(1, dt * 6));
      camera.lookAt(me.x * 0.55, me.y + 1.5, me.z * 0.55);
    } else {
      camera.position.lerp(new THREE.Vector3(0, 56, 46), Math.min(1, dt * 5));
      camera.lookAt(0, 0, 0);
    }
    if (me && !me.isBot && (!me._lastNet || state.time - me._lastNet > 0.04)) {
      me._lastNet = state.time;
      sendNetPacket("player_state", { roomId: (state.match && state.match.room && state.match.room.id) || state.currentRoomId, id: me.id, name: me.name, role: me.role, x: me.x, y: me.y, z: me.z, yaw: me.yaw, caught: me.caught, veilTimer: me.veilTimer, scanTimer: me.scanTimer });
    }
    const humansForHost = m.players.filter(pl => !pl.isBot).map(pl => pl.id).sort();
    if (humansForHost.length > 0 && humansForHost[0] === clientId && (!m._lastBotNet || state.time - m._lastBotNet > 0.05)) {
      const botList = m.players.filter(pl => pl.isBot);
      if (botList.length) {
        m._lastBotNet = state.time;
        sendNetPacket("bot_states", {
          roomId: m.room ? m.room.id : state.currentRoomId,
          bots: botList.map(b => ({
            id: b.id, name: b.name, role: b.role,
            x: b.x, y: b.y, z: b.z, yaw: b.yaw,
            caught: !!b.caught, veilTimer: b.veilTimer || 0, scanTimer: b.scanTimer || 0
          }))
        });
      }
    }
    const hidersList = m.players.filter(p => p.role === "hider");
    if (hidersList.length > 0 && uncaught.length === 0 && (state.time - (m.startedAt || 0) > 1.5)) {
      finishMatch("seeker", tStr("win_seeker"));
    }
    else if (!m.unlimited && m.timeLeft <= 0) finishMatch("hider", tStr("win_hider", { n: uncaught.length }));
  }

  function renderResultBoard() {
    const m = state.match; if (!m) return;
    const choices = m.postGameChoices || {};
    const labelMap = { replay: "✓ Replay", gate: "⇄ Back to Gate", lobby: "← Lobby" };
    document.getElementById("result-board").innerHTML = m.players.map(p => {
      const roleStatus = p.role === "seeker" ? tStr("hunter") : (p.caught ? tStr("found") : tStr("hidden"));
      const ch = p.isBot ? "replay" : choices[p.id];
      const chBadge = ch ? `<span style="color:#38bdf8;font-weight:700;margin-left:8px;">${labelMap[ch] || ch}</span>` : `<span style="color:#94a3b8;margin-left:8px;">Choosing...</span>`;
      return `<div class="slot-row"><span>${p.name} (${tStr("role_" + p.role)})</span><span>${roleStatus} ${chBadge}</span></div>`;
    }).join("");
  }

  function applyPostGameChoice(playerId, choice) {
    const m = state.match; if (!m || !m.ended) return;
    m.postGameChoices = m.postGameChoices || {};
    m.postGameChoices[playerId] = choice;
    renderResultBoard();

    const humans = m.players.filter(p => !p.isBot);
    const allReplay = humans.length > 0 && humans.every(p => m.postGameChoices[p.id] === "replay");
    const allGate = humans.length > 0 && humans.every(p => m.postGameChoices[p.id] === "gate");
    if (allReplay) {
      const sortedHumanIds = humans.map(p => p.id).sort();
      const replayHostId = (m.room && m.room.hostId && humans.some(h => h.id === m.room.hostId))
        ? m.room.hostId
        : sortedHumanIds[0];
      if (humans.length === 1 || replayHostId === clientId) {
        resultOverlay.classList.add("hidden");
        const syncedRoster = m.players.map(p => ({
          id: p.id, name: p.name, isBot: !!p.isBot,
          preferredRole: (p.preferredRole === "hider" || p.preferredRole === "seeker" || p.preferredRole === "auto") ? p.preferredRole : "auto",
          ts: Date.now()
        }));
        m.room.players = syncedRoster;
        // Re-run the same gate role rules on every replay. Never reuse the
        // previous match's seekerId or role assignment.
        const resolvedReplay = resolveRoles(syncedRoster, null);
        const replaySeeker = resolvedReplay.find(p => p.role === "seeker");
        const replaySeekerId = replaySeeker ? replaySeeker.id : null;
        m.postGameChoices = {};
        startMatch(m.room, { players: resolvedReplay, seekerId: replaySeekerId, isReplay: true });
      }
    } else if (allGate) {
      resultOverlay.classList.add("hidden");
      showWaiting(m.room);
    }
  }

  function submitPostGameChoice(choice) {
    const m = state.match;
    if (!m || !m.ended) {
      if (choice === "lobby") leaveRoom();
      return;
    }
    if (choice === "lobby") {
      sendNetPacket("post_game_choice", { roomId: m.room.id, playerId: clientId, choice: "lobby" });
      leaveRoom();
      return;
    }
    applyPostGameChoice(clientId, choice);
    sendNetPacket("post_game_choice", { roomId: m.room.id, playerId: clientId, choice });
    const note = document.getElementById("result-sync-note");
    if (note) {
      note.textContent = choice === "replay" ? tStr("waiting_replay") : tStr("waiting_gate");
    }
    playSfx("click");
  }

  function removePlayerFromMatch(playerId, reason = "left") {
    const m = state.match;
    if (!m || !playerId) return;
    const idx = m.players.findIndex(p => p.id === playerId);
    if (idx === -1) return;
    const removed = m.players[idx];
    m.players.splice(idx, 1);
    const mesh = playerMeshes.get(playerId);
    if (mesh) { scene.remove(mesh); playerMeshes.delete(playerId); }
    const marker = revealMarkers.get(playerId);
    if (marker) { scene.remove(marker); revealMarkers.delete(playerId); }
    if (m.room) {
      m.room.players = m.room.players.filter(p => p.id !== playerId);
      if (m.room.hostId === playerId) {
        const nextHuman = m.room.players.find(p => !p.isBot);
        m.room.hostId = nextHuman ? nextHuman.id : (m.room.players[0] ? m.room.players[0].id : null);
      }
      if (m.room.seekerTakenBy === playerId) m.room.seekerTakenBy = null;
    }
    if (!m.ended && removed && !removed.isBot) {
      showBanner(`${removed.name} left the match`, 2000);
    }
    if (m.ended) {
      renderResultBoard();
    }
    const remainingHumans = m.players.filter(p => !p.isBot);
    if (!m.ended && remainingHumans.length === 0) {
      m.room && (m.room.status = "waiting");
      finishMatch("hider", "All players left — match concluded.");
      return;
    }
    if (!m.ended && m.seekerId === playerId) {
      if (m.room) m.room.status = "waiting";
      const leftName = removed ? removed.name : "The Seeker";
      finishMatch("hider", `${leftName} (Seeker) left — match concluded.`);
      return;
    }
    rebuildPlayerMeshes();
  }

  function finishMatch(winner, summary) {
    const m = state.match; if (!m || m.ended) return; m.ended = true; stopBgm(); const me = getMe();
    m.postGameChoices = {};
    document.getElementById("result-title").textContent = me && me.role === winner ? tStr("victory") : tStr("match_complete");
    document.getElementById("result-summary").textContent = summary;
    const note = document.getElementById("result-sync-note");
    if (note) note.textContent = tStr("result_sync_note");
    renderResultBoard();
    resultOverlay.classList.remove("hidden");
  }

  let lastTs = performance.now();
  
  function updateInteractivesCooldownVisuals(dt = 0.016) {
    const me = (typeof getMe === "function") ? getMe() : null;
    const myRole = (me && me.role) ? me.role : null;
    for (const it of interactives) {
      if (it.cd > 0) it.cd = Math.max(0, it.cd - dt);
      const roleAllowed = !myRole || isInteractiveAllowedForRole(it, myRole);
      if (it.mesh) it.mesh.visible = roleAllowed;
      if (it.coreMesh) it.coreMesh.visible = roleAllowed;
      if (it.cdRing) it.cdRing.visible = roleAllowed;
      if (!roleAllowed) continue;

      const onCd = it.cd > 0;
      const ratio = it.maxCd > 0 ? (it.cd / it.maxCd) : 0;
      const mats = [];
      if (it.mesh) {
        if (it.mesh.material) mats.push(it.mesh.material);
        if (it.mesh.userData && it.mesh.userData.material) mats.push(it.mesh.userData.material);
        if (it.mesh.children && it.mesh.children.length) {
          for (const ch of it.mesh.children) {
            if (ch && ch.material) mats.push(ch.material);
          }
        }
      }
      if (mats.length) {
        for (const m of mats) {
          if (!m) continue;
          if (onCd) {
            if (m.color) m.color.setHex(0x475569);
            if (m.emissive) {
              m.emissive.setHex(0x1f2937);
              m.emissiveIntensity = 0.15;
            }
          } else {
            if (m.color && it.baseColor) m.color.setHex(it.baseColor);
            if (m.emissive && it.baseEmissive) {
              m.emissive.setHex(it.baseEmissive);
              m.emissiveIntensity = 0.7;
            }
          }
        }
        if (it.mesh) {
          if (onCd) {
            if (it.type === "portal") it.mesh.scale.set(0.72, 0.72, 0.72);
            else if (it.type === "beacon") it.mesh.scale.set(0.62, 0.62, 0.62);
            else if (it.type === "crate") it.mesh.scale.set(0.88, 0.52, 0.88);
            else if (it.type === "shrine") it.mesh.scale.set(0.85, 0.65, 0.85);
          } else {
            it.mesh.scale.set(1, 1, 1);
          }
        }
      }
      if (it.coreMesh && it.coreMesh.material) {
        if (it.coreMesh.material.color) {
          it.coreMesh.material.color.setHex(onCd ? 0x64748b : (it.baseCoreColor || 0x38bdf8));
        }
        it.coreMesh.material.opacity = onCd ? 0.18 : 0.45;
      }
      if (it.cdRing && it.cdRing.material) {
        it.cdRing.material.opacity = onCd ? (0.35 + 0.45 * ratio) : 0;
        const s = onCd ? (0.75 + 0.45 * ratio) : 0.5;
        it.cdRing.scale.set(s, s, 1);
      }
    }
  }

  
  let hookCd = 0;
  const HOOK_MAX_CD = 11.0;
  const HOOK_MAX_RANGE = 16.5;
  const HOOK_SPEED = 42.0;
  let hookAimActive = false;
  let hookDragged = false;
  let hookCancelArmed = false;
  let hookAimPointerId = null;
  let hookAimTouchId = null;
  let hookAimStart = { x: 0, y: 0 };
  let hookAimCurrent = { x: 0, y: 0 };
  let hookAimAngle = 0; // yaw in XZ plane
  let activeHook = null; // { phase: "out"|"pull", x, y, z, dirX, dirZ, dist, targetId, pullTimer }

  const hookHeadMat = new THREE.MeshStandardMaterial({ color: 0xfb7185, emissive: 0xe11d48, emissiveIntensity: 0.9, roughness: 0.25, metalness: 0.6 });
  const hookHeadMesh = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.05, 6), hookHeadMat);
  hookHeadMesh.visible = false;
  scene.add(hookHeadMesh);

  const hookLineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
  const hookLineMat = new THREE.LineBasicMaterial({ color: 0xfda4af, linewidth: 2 });
  const hookLineMesh = new THREE.Line(hookLineGeo, hookLineMat);
  hookLineMesh.visible = false;
  scene.add(hookLineMesh);

  
  function getNearestHiderYaw(me, m) {
    if (!me || !m || !Array.isArray(m.players)) return me ? (me.yaw || 0) : 0;
    let best = null, bestD = Infinity;
    for (const p of m.players) {
      if (!p || p.id === me.id || p.role !== "hider" || p.caught) continue;
      const d = Math.hypot(p.x - me.x, p.z - me.z);
      if (d < bestD) { bestD = d; best = p; }
    }
    if (!best) return me.yaw || 0;
    return Math.atan2(best.x - me.x, best.z - me.z);
  }

  function screenVectorToWorldYaw(dx, dy) {
    // Mirror the finger position relative to the hook button in camera-relative XZ space
    const camRight = new THREE.Vector3();
    const camForward = new THREE.Vector3();
    if (camera) {
      camera.getWorldDirection(camForward);
      camForward.y = 0;
      if (camForward.lengthSq() < 0.0001) camForward.set(0, 0, -1);
      camForward.normalize();
      camRight.crossVectors(camForward, new THREE.Vector3(0, 1, 0)).normalize();
    } else {
      camForward.set(0, 0, -1);
      camRight.set(1, 0, 0);
    }
    const sx = dx;
    const sy = -dy; // up on screen = forward
    const worldX = camRight.x * sx + camForward.x * sy;
    const worldZ = camRight.z * sx + camForward.z * sy;
    return Math.atan2(worldX, worldZ);
  }

  function drawHookAimReticle() {
    const c = document.getElementById("hook-aim-canvas");
    if (!c) return;
    if (!hookAimActive) {
      c.classList.add("hidden");
      return;
    }
    const gfx = (typeof graphicsQuality !== "undefined" && graphicsQuality) || "balanced";
    const dprCap = gfx === "high" ? 2 : (gfx === "performance" ? 0.85 : 1.25);
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    const w = window.innerWidth, h = window.innerHeight;
    if (c.width !== Math.floor(w * dpr) || c.height !== Math.floor(h * dpr)) {
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
    }
    const ctx = c.getContext("2d");
    c.classList.remove("hidden");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const me = getMe();
    const mMesh = me ? playerMeshes.get(me.id) : null;
    let ox = w * 0.5, oy = h * 0.55;
    if (mMesh && camera) {
      const p = new THREE.Vector3(me.x, me.y + 1.0, me.z).project(camera);
      if (p.z < 1) {
        ox = (p.x * 0.5 + 0.5) * w;
        oy = (-p.y * 0.5 + 0.5) * h;
      }
    }
    // Project hookAimAngle ray in screen space
    const dirX = Math.sin(hookAimAngle);
    const dirZ = Math.cos(hookAimAngle);
    const tipWorld = new THREE.Vector3((me ? me.x : 0) + dirX * HOOK_MAX_RANGE, (me ? me.y : 0) + 1.0, (me ? me.z : 0) + dirZ * HOOK_MAX_RANGE).project(camera);
    const tx = (tipWorld.x * 0.5 + 0.5) * w;
    const ty = (-tipWorld.y * 0.5 + 0.5) * h;

    const ang = Math.atan2(ty - oy, tx - ox);
    const len = Math.max(70, Math.min(260, Math.hypot(tx - ox, ty - oy)));
    const halfSpread = 0.11;

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(ang);
    const grad = ctx.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0, "rgba(251, 113, 133, 0.18)");
    grad.addColorStop(1, "rgba(250, 204, 21, 0.55)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len, -Math.tan(halfSpread) * len);
    ctx.lineTo(len, Math.tan(halfSpread) * len);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = hookCancelArmed ? "#94a3b8" : "#fde047";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len, 0);
    ctx.stroke();

    // Hook tip marker
    ctx.fillStyle = "#fb7185";
    ctx.beginPath();
    ctx.arc(len, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function fireSeekerHook(yaw) {
    const me = getMe();
    if (!me || !state.match || state.match.ended || me.role !== "seeker" || me.caught) return;
    if (hookCd > 0 || activeHook) return;
    hookCd = HOOK_MAX_CD;
    me.yaw = yaw;
    activeHook = {
      phase: "out",
      x: me.x,
      y: me.y + 1.1,
      z: me.z,
      dirX: Math.sin(yaw),
      dirZ: Math.cos(yaw),
      dist: 0,
      targetId: null,
      pullTimer: 0
    };
    playSfx("skill");
    showBanner("Chain Hook launched!", 1600);
  }

  function updateHook(dt, me, m) {
    if (hookCd > 0) hookCd = Math.max(0, hookCd - dt);
    const hookBtn = document.getElementById("btn-hook");
    const hookCdEl = document.getElementById("hook-cd");
    const isSeeker = Boolean(me && me.role === "seeker" && !me.caught);
    if (hookBtn) {
      hookBtn.classList.toggle("hidden", !isSeeker);
      hookBtn.classList.toggle("aiming", hookAimActive);
      hookBtn.disabled = !isSeeker || hookCd > 0;
    }
    if (hookCdEl) {
      hookCdEl.textContent = hookCd > 0 ? hookCd.toFixed(1) + "s" : "Ready";
    }
    drawHookAimReticle();

    if (!activeHook || !me || !m || m.ended) {
      hookHeadMesh.visible = false;
      hookLineMesh.visible = false;
      activeHook = null;
      return;
    }

    if (activeHook.phase === "out") {
      const step = HOOK_SPEED * dt;
      activeHook.dist += step;
      activeHook.x += activeHook.dirX * step;
      activeHook.z += activeHook.dirZ * step;

      // Check collision with any alive hider
      for (const p of m.players) {
        if (p.id === me.id || p.role !== "hider" || p.caught) continue;
        const d = Math.hypot(p.x - activeHook.x, p.z - activeHook.z);
        if (d <= 1.75 && Math.abs(p.y - me.y) < 2.6) {
          activeHook.phase = "pull";
          activeHook.targetId = p.id;
          activeHook.pullTimer = 0.75;
          playSfx("skill");
          showBanner(`Hooked ${p.name}! Pulling in!`, 2200);
          break;
        }
      }

      if (activeHook && activeHook.phase === "out" && activeHook.dist >= HOOK_MAX_RANGE) {
        activeHook = null;
      }
    } else if (activeHook.phase === "pull") {
      const target = m.players.find(p => p.id === activeHook.targetId);
      if (!target || target.caught) {
        activeHook = null;
      } else {
        activeHook.pullTimer -= dt;
        const dx = me.x - target.x;
        const dz = me.z - target.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 1.9 && activeHook.pullTimer > 0) {
          const pullSpeed = 19.0;
          const prevX = target.x, prevZ = target.z;
          const step = Math.min(dist - 1.65, pullSpeed * dt);
          const nextX = target.x + (dx / dist) * step;
          const nextZ = target.z + (dz / dist) * step;
          target.x = nextX;
          target.z = nextZ;
          resolveCollisions(target, prevX, prevZ);
          // Prevent collision pushback from launching the hider backward past their starting spot
          const movedDistFromSeeker = Math.hypot(target.x - me.x, target.z - me.z);
          if (movedDistFromSeeker > dist) {
            target.x = prevX;
            target.z = prevZ;
          }
          target.tx = target.x;
          target.tz = target.z;
          target._hookLockTimer = 0.45;
          target._lastPktTs = Date.now();
          activeHook.x = target.x;
          activeHook.z = target.z;
          sendNetPacket("player_state", {
            roomId: (m.room && m.room.id) || state.currentRoomId,
            id: target.id, name: target.name, role: target.role,
            x: target.x, y: target.y, z: target.z, yaw: target.yaw,
            caught: target.caught, veilTimer: target.veilTimer, scanTimer: target.scanTimer,
            hooked: true
          });
        } else {
          if (target) {
            target.tx = target.x;
            target.tz = target.z;
            target._hookLockTimer = 0.25;
          }
          activeHook = null;
        }
      }
    }

    if (activeHook) {
      hookHeadMesh.visible = true;
      hookHeadMesh.position.set(activeHook.x, me.y + 1.1, activeHook.z);
      hookHeadMesh.rotation.set(Math.PI / 2, 0, -Math.atan2(activeHook.dirX, activeHook.dirZ));
      hookLineMesh.visible = true;
      const posAttr = hookLineGeo.getAttribute("position");
      posAttr.setXYZ(0, me.x, me.y + 1.1, me.z);
      posAttr.setXYZ(1, activeHook.x, me.y + 1.1, activeHook.z);
      posAttr.needsUpdate = true;
    } else {
      hookHeadMesh.visible = false;
      hookLineMesh.visible = false;
    }
  }

  function bindHookAimControl() {
    const hookBtn = document.getElementById("btn-hook");
    if (!hookBtn) return;

    const beginAim = (clientX, clientY) => {
      const me = getMe();
      const m = state.match;
      if (!me || !m || m.ended || me.role !== "seeker" || me.caught) return;
      if (hookCd > 0 || activeHook) return;
      hookAimActive = true;
      hookDragged = false;
      const rect = hookBtn.getBoundingClientRect();
      hookAimStart = { x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.5 };
      hookAimCurrent = { x: clientX, y: clientY };
      hookAimAngle = getNearestHiderYaw(me, m);
      drawHookAimReticle();
    };

    const isOverHookButton = (clientX, clientY) => {
      const rect = hookBtn.getBoundingClientRect();
      const pad = 12;
      return (
        clientX >= rect.left - pad &&
        clientX <= rect.right + pad &&
        clientY >= rect.top - pad &&
        clientY <= rect.bottom + pad
      );
    };

    const moveAim = (clientX, clientY) => {
      if (!hookAimActive) return;
      hookAimCurrent = { x: clientX, y: clientY };
      const dx = clientX - hookAimStart.x;
      const dy = clientY - hookAimStart.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 28) {
        hookDragged = true;
        hookCancelArmed = false;
        hookAimAngle = screenVectorToWorldYaw(dx, dy);
      } else if (hookDragged && isOverHookButton(clientX, clientY)) {
        hookCancelArmed = true;
      } else if (!isOverHookButton(clientX, clientY) && dist > 14) {
        hookCancelArmed = false;
      }
      drawHookAimReticle();
    };

    const cancelOrFire = (fire) => {
      if (!hookAimActive) return;
      const me = getMe();
      const m = state.match;
      const shouldCancel = !fire || (hookDragged && hookCancelArmed);
      const yaw = hookDragged ? hookAimAngle : getNearestHiderYaw(me, m);
      hookAimActive = false;
      hookDragged = false;
      hookCancelArmed = false;
      hookAimPointerId = null;
      hookAimTouchId = null;
      drawHookAimReticle();
      if (!shouldCancel) {
        fireSeekerHook(yaw);
      } else if (fire) {
        try { if (navigator.vibrate) navigator.vibrate([22, 30, 22]); } catch (_) {}
        showBanner("Hook disarmed", 1200);
      }
    };

    hookBtn.addEventListener("touchstart", e => {
      e.preventDefault();
      e.stopPropagation();
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      hookAimTouchId = t.identifier;
      beginAim(t.clientX, t.clientY);
    }, { passive: false });

    document.addEventListener("touchmove", e => {
      if (!hookAimActive || hookAimTouchId === null) return;
      for (let i = 0; i < e.touches.length; i++) {
        if (e.touches[i].identifier === hookAimTouchId) {
          e.preventDefault();
          moveAim(e.touches[i].clientX, e.touches[i].clientY);
          return;
        }
      }
    }, { passive: false });

    const onHookTouchEnd = e => {
      if (!hookAimActive || hookAimTouchId === null) return;
      for (let i = 0; i < e.touches.length; i++) {
        if (e.touches[i].identifier === hookAimTouchId) return;
      }
      cancelOrFire(true);
    };
    document.addEventListener("touchend", onHookTouchEnd, { passive: true });
    document.addEventListener("touchcancel", () => cancelOrFire(false), { passive: true });

    hookBtn.addEventListener("pointerdown", e => {
      if (e.pointerType === "touch") return;
      e.preventDefault();
      e.stopPropagation();
      hookAimPointerId = e.pointerId;
      beginAim(e.clientX, e.clientY);
    });
    window.addEventListener("pointermove", e => {
      if (!hookAimActive || hookAimPointerId !== e.pointerId) return;
      moveAim(e.clientX, e.clientY);
    });
    window.addEventListener("pointerup", e => {
      if (!hookAimActive || hookAimPointerId !== e.pointerId) return;
      cancelOrFire(true);
    });
  }
  bindHookAimControl();

  function loop(ts) {
    try {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      state.time += dt;
      updateInteractivesCooldownVisuals(dt);
      if (state.screen === "lobby") {
        drawLobbyValley();
      } else if (!state.match && waitingOverlay && !waitingOverlay.classList.contains("hidden")) {
        // Gate Assembly cinematic trailer backdrop (camera orbit, shifting shadows, foliage, river, motes, props)
        const t = state.time * 0.16;
        const r = 46;
        camera.position.set(Math.sin(t) * r, 26 + Math.sin(t * 0.7) * 4, Math.cos(t) * r);
        camera.lookAt(0, 2.5, 0);

        // Moving sunlight so shadows sweep gently across the realm
        if (typeof sun !== "undefined" && sun) {
          const sunAng = state.time * 0.22;
          sun.position.set(Math.cos(sunAng) * 52, 38 + Math.sin(sunAng * 0.8) * 6, Math.sin(sunAng) * 44);
          sun.updateMatrixWorld();
        }
        // Flowing river texture + bands
        if (riverTex) {
          riverTex.offset.y -= dt * 0.16;
          riverTex.offset.x = Math.sin(state.time * 0.6) * 0.055 + Math.cos(state.time * 1.15) * 0.022;
        }
        if (riverMesh) {
          riverMesh.position.y = 0.02 + Math.sin(state.time * 2.1) * 0.032 + Math.cos(state.time * 3.4) * 0.012;
        }
        if (riverFlowBands && riverFlowBands.length) {
          for (const rb of riverFlowBands) {
            if (!rb || !rb.mesh) continue;
            const sway = ((state.time * 5.2 + rb.phase * 7) % 64) - 32;
            if (rb.isVert) rb.mesh.position.z = sway;
            else rb.mesh.position.x = sway;
          }
        }
        // Trees & grass tufts swaying in the breeze
        if (windTrees && windTrees.length) {
          for (const wt of windTrees) {
            if (wt && wt.crown) {
              wt.crown.rotation.z = Math.sin(state.time * 1.5 + wt.phase) * 0.06;
              wt.crown.rotation.x = Math.cos(state.time * 1.1 + wt.phase) * 0.03;
            }
          }
        }
        if (grassTufts && grassTufts.length) {
          for (const gt of grassTufts) {
            if (gt && gt.mesh) {
              gt.mesh.rotation.z = Math.sin(state.time * 2.1 + gt.phase) * 0.14;
            }
          }
        }
        // Drifting sunlight shafts
        if (sunShafts && sunShafts.length) {
          for (const sf of sunShafts) {
            if (sf && sf.mesh) {
              sf.mesh.position.x = sf.baseX + Math.sin(state.time * 0.38 + sf.phase) * 5.5;
            }
          }
        }
        // Animated interactives (portals & beacons pulsing/spinning)
        if (interactives && interactives.length) {
          for (const it of interactives) {
            if (!it || !it.mesh) continue;
            if (it.type === "portal") it.mesh.rotation.z += dt * 1.25;
            if (it.type === "beacon") {
              it.mesh.rotation.y += dt * 1.6;
              it.mesh.position.y = Math.sin(state.time * 2.2 + it.x) * 0.18;
            }
            if (it.type === "shrine") {
              it.mesh.rotation.y += dt * 0.9;
            }
          }
        }
        
      if (dreamButterflies && dreamButterflies.length) {
        for (const bf of dreamButterflies) {
          const tt = state.time * 1.4 + bf.phase;
          bf.group.position.x = bf.bx + Math.sin(tt * 0.7) * bf.radius;
          bf.group.position.z = bf.bz + Math.cos(tt * 0.5) * bf.radius;
          bf.group.position.y = bf.by + Math.sin(tt * 1.8) * 0.45;
          const flap = Math.sin(state.time * 18 + bf.phase) * 0.95;
          bf.wL.rotation.y = flap;
          bf.wR.rotation.y = -flap;
        }
      }
        
        if (manorBats && manorBats.length) {
          for (const bt of manorBats) {
            const tt = state.time * 1.9 + bt.phase;
            const nx = bt.bx + Math.sin(tt * 0.65) * bt.radius;
            const nz = bt.bz + Math.cos(tt * 0.52) * bt.radius;
            const dx = nx - bt.group.position.x, dz = nz - bt.group.position.z;
            const btPos = navigateFlyer(bt, nx, nz, dt, state.time); bt.group.position.set(btPos.x, btPos.y, btPos.z);
            if (Math.hypot(dx, dz) > 0.001) bt.group.rotation.y = Math.atan2(dx, dz);
            const flap = Math.sin(state.time * 20 + bt.phase) * 0.9;
            bt.wL.rotation.z = -flap;
            bt.wR.rotation.z = flap;
          }
        }
        if (neonDrones && neonDrones.length) {
          for (const dr of neonDrones) {
            const tt = state.time * 1.2 + dr.phase;
            const nx = dr.bx + Math.sin(tt * 0.55) * dr.radius;
            const nz = dr.bz + Math.cos(tt * 0.42) * dr.radius;
            const dx = nx - dr.group.position.x, dz = nz - dr.group.position.z;
            const drPos = navigateFlyer(dr, nx, nz, dt, state.time); dr.group.position.set(drPos.x, drPos.y, drPos.z);
            if (Math.hypot(dx, dz) > 0.001) dr.group.rotation.y = Math.atan2(dx, dz);
            dr.ring.rotation.z += dt * 3.2; dr.group.rotation.y += Math.sin(state.time * 2.4 + dr.phase) * dt * 1.4;
          }
        }
        if (windMotes) {
          windMotes.rotation.y += dt * 0.08;
          windMotes.position.y = Math.sin(state.time * 0.8) * 0.9;
        }
      } else {
        updateMatch(dt);
      }
      if (renderer && scene && camera) {
        if (renderer.domElement && renderer.domElement.parentElement !== mount) {
          const mountEl = document.getElementById("three-mount");
          if (mountEl && renderer.domElement.parentElement !== mountEl) {
            mountEl.appendChild(renderer.domElement);
          }
        }
        renderer.render(scene, camera);
      }
    } catch (err) {
      console.error("[AetherVeil loop error]", err);
      if (typeof showBanner === "function") {
        showBanner("Render error: " + (err && err.message ? err.message : String(err)), 4500);
      }
    }
    requestAnimationFrame(loop);
  }

  if (nameInput) {
    nameInput.addEventListener("pointerdown", (e) => {
      e.stopPropagation();
      inputFocusGuardUntil = Date.now() + 1200;
      closeCustomDropdown();
    }, { passive: true });
    nameInput.addEventListener("focus", () => {
      inputFocusGuardUntil = Date.now() + 1200;
    });
    nameInput.addEventListener("blur", () => {
      inputFocusGuardUntil = 0;
    });
  }
  
  const hostStartBtn = document.getElementById("btn-host-start");
  if (hostStartBtn) {
    hostStartBtn.addEventListener("click", () => {
      const room = state.rooms.find(r => r.id === state.currentRoomId);
      if (!room || room.hostId !== clientId || room.players.length < 2) return;
      if (startCountdownRoomId === room.id && startCountdownTimer) return;
      playSfx("click");
      sendNetPacket("match_countdown", { roomId: room.id, hostId: clientId });
      scheduleMatchStart(room);
    });
  }

  applyLanguage(); syncRoleButtons(); renderLobby(); checkOrientation(); initOnlineRelays();
  // Defer initial mountThemedSelect refresh slightly so lobby cards are painted on first launch
  setTimeout(() => { if (state.screen === "lobby" && !openDdMenu) renderLobby(); }, 80);
  window.dispatchEvent(new Event("resize")); requestAnimationFrame(loop);
})();
