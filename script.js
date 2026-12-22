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
      sky: 0x6b6387, fog: 0x7c7499, sunColor: 0xffd2b0, sunIntensity: 2.8,
      hemiSky: 0xd9d2f5, hemiGround: 0x4b4759, groundHex: "#666b6e",
      waterColor: 0x3b6e8c, bridgeColor: 0x8c5a3c, treeLeaf: 0x3e6b5c, mtnColor: 0x575266,
      houseHex: 0x8e86a3, roofHex: 0xa84b63, doorHex: 0x8c5332, lampColor: 0xffb36b,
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
      sky: 0xbae3ff, fog: 0xd9f0ff, sunColor: 0xfff8e0, sunIntensity: 2.9,
      hemiSky: 0xfff0fc, hemiGround: 0x89a9cc, groundHex: "#7ec49b",
      waterColor: 0x67d3f2, bridgeColor: 0xf5b7d2, treeLeaf: 0xf4a7c8, mtnColor: 0x8caed6,
      houseHex: 0xfce4f0, roofHex: 0x9d8df1, doorHex: 0xf5b5d6, lampColor: 0xfff0ad,
      propStyle: "dream",
      river: { axis: "x", pos: 0, width: 6.0 },
      bridges: [{ x: -18, z: 0, w: 5.8, d: 8.8, h: 1.0 }, { x: 18, z: 0, w: 5.8, d: 8.8, h: 1.0 }],
      houses: [
        { x: 0, z: -14, w: 14, d: 9.5, storeys: 3, doors: ["west", "east", "south"] },
        { x: -24, z: 13, w: 11, d: 9.5, storeys: 1, doors: ["north", "east"] },
        { x: 24, z: 13, w: 11, d: 9.5, storeys: 2, doors: ["north", "west"] }
      ],
      towers: [
        { x: 0, z: 14, w: 5.4, d: 5.4, h: 7.8, color: 0xc4b5fd },
        { x: -24, z: -14, w: 4.8, d: 4.8, h: 5.6, color: 0xf9a8d4 },
        { x: 24, z: -14, w: 4.8, d: 4.8, h: 6.6, color: 0xf9a8d4 }
      ],
      trees: [[-13, -15], [13, -15], [-31, -6], [31, -6], [-12, 14], [12, 14], [-30, 22], [30, 22]]
    },
    3: {
      id: 3, name: "Neon Grid Hub", tag: "FUTURE REALM",
      desc: "Flowing coolant canal, single & multi-storey cyber blocks, stairs & holo-pylons.",
      sky: 0x3b6e9c, fog: 0x528ab8, sunColor: 0xd9f4ff, sunIntensity: 2.8,
      hemiSky: 0x99e6ff, hemiGround: 0x3a546e, groundHex: "#436373",
      waterColor: 0x22d3ee, bridgeColor: 0x38bdf8, treeLeaf: 0x2dd4bf, mtnColor: 0x36506b,
      houseHex: 0x4c657d, roofHex: 0x0ea5e9, doorHex: 0x38bdf8, lampColor: 0x67e8f9,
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
          target.tx = ps.x; target.ty = ps.y; target.tz = ps.z; target.tyaw = ps.yaw || 0;
          if (target._netInit === undefined) {
            target.x = ps.x; target.y = ps.y; target.z = ps.z; target.yaw = ps.yaw || 0;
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
        if (target && target.role === "hider") {
          const wasCaught = !!target.caught;
          target.caught = true;
          const mesh = playerMeshes.get(target.id);
          if (mesh && mesh.userData && mesh.userData.caughtRing) {
            mesh.userData.caughtRing.visible = true;
          }
          if (!wasCaught) {
            playSfx("caught");
            showBanner(tStr("found_msg", { name: target.name }), 1800);
          }
          if (mCur.ended) renderResultBoard();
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
      wait_subtitle: "Heroes Assembled: {n}/{max} — Auto-starts when full.",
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
      wait_subtitle: "已集結 {n}/{max} 位勇者 — 滿員自動開始。",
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
        bgmMaster.gain.value = 0.055;
        bgmMaster.connect(audioCtx.destination);
      }
      const scales = {
        1: [146.83, 174.61, 220.00, 261.63, 293.66, 220.00, 196.00, 174.61], // Ashen Manor (D minor)
        2: [261.63, 329.63, 392.00, 493.88, 523.25, 493.88, 392.00, 329.63], // Dreamland (C maj7)
        3: [196.00, 233.08, 293.66, 349.23, 392.00, 349.23, 293.66, 233.08]  // Neon Grid (G minor7)
      };
      const notes = scales[themeId] || scales[1];
      bgmStep = 0;
      bgmTimer = setInterval(() => {
        if (!state.bgmOn || state.screen !== "game" || !state.match || state.match.ended) return;
        if (!audioCtx || audioCtx.state === "suspended") return;
        const now = audioCtx.currentTime;
        const freq = notes[bgmStep % notes.length];
        bgmStep += 1;

        const osc = audioCtx.createOscillator();
        const env = audioCtx.createGain();
        osc.type = themeId === 3 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.45, now + 0.08);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
        osc.connect(env);
        env.connect(bgmMaster);
        osc.start(now);
        osc.stop(now + 0.7);
      }, 480);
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
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (lobbyCanvas.width !== Math.floor(w * dpr) || lobbyCanvas.height !== Math.floor(h * dpr)) { lobbyCanvas.width = Math.floor(w * dpr); lobbyCanvas.height = Math.floor(h * dpr); }
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sky = lctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#2d4c6e"); sky.addColorStop(0.55, "#6998a8"); sky.addColorStop(1, "#335458");
    lctx.fillStyle = sky; lctx.fillRect(0, 0, w, h);
  }

  function makeFloorTexture(hex, style) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const g = c.getContext("2d"); g.fillStyle = hex; g.fillRect(0, 0, 256, 256);
    if (style === "dream") {
      g.fillStyle = "rgba(255,255,255,0.22)";
      for (let i = 0; i < 60; i++) g.fillRect((i * 47) % 256, (i * 83) % 256, 6, 4);
    } else if (style === "neon") {
      g.strokeStyle = "rgba(56, 189, 248, 0.25)"; g.lineWidth = 2;
      for (let i = 0; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
    } else {
      g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 1.5;
      for (let i = 0; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
    }
    const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(16, 14); return tex;
  }

  function makeRiverTexture(colorHex) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const g = c.getContext("2d");
    const col = new THREE.Color(colorHex);
    const grad = g.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, "#" + col.clone().multiplyScalar(0.82).getHexString());
    grad.addColorStop(0.5, "#" + col.clone().lerp(new THREE.Color(0xffffff), 0.22).getHexString());
    grad.addColorStop(1, "#" + col.clone().multiplyScalar(0.82).getHexString());
    g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 2;
    for (let y = 0; y < 256; y += 24) {
      g.beginPath();
      for (let x = 0; x <= 256; x += 16) {
        const yy = y + Math.sin((x / 256) * Math.PI * 2 + y * 0.05) * 4;
        if (x === 0) g.moveTo(x, yy); else g.lineTo(x, yy);
      }
      g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 8);
    return tex;
  }

  const lobbyScreen = document.getElementById("lobby-screen"), gameScreen = document.getElementById("game-screen");
  const roomsGrid = document.getElementById("rooms-grid"), nameInput = document.getElementById("player-name");
  const soundToggle = document.getElementById("sound-toggle"), waitingOverlay = document.getElementById("waiting-overlay");
  const resultOverlay = document.getElementById("result-overlay"), statusBanner = document.getElementById("status-banner");
  const rotateHint = document.getElementById("rotate-hint");

  const mount = document.getElementById("three-mount");
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.24;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.5, 420);
  camera.position.set(0, 56, 46);

  const hemiLight = new THREE.HemisphereLight(0xe6f4ff, 0x5c6970, 1.05); scene.add(hemiLight);
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.7);
  sun.position.set(44, 42, 28); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.035;
  const sd = 52; sun.shadow.camera.left = -sd; sun.shadow.camera.right = sd; sun.shadow.camera.top = sd; sun.shadow.camera.bottom = -sd;
  sun.shadow.camera.near = 6; sun.shadow.camera.far = 160; scene.add(sun);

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
  let windMotes = null;
  let sunShafts = [];
  let accentRings = [];
  let interactives = [];
  let hidingProps = [];

  function addTree(x, z, leafColor, scale = 1, collide = true) {
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c5338, roughness: 0.85, transparent: true, opacity: 1 });
    const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.72, transparent: true, opacity: 1 });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35 * scale, 0.52 * scale, 2.6 * scale, 7), trunkMat);
    trunk.position.set(x, 1.3 * scale, z); trunk.castShadow = true; trunk.receiveShadow = true;
    const crown = new THREE.Mesh(new THREE.ConeGeometry(2.1 * scale, 4.6 * scale, 7), leafMat);
    crown.position.set(x, 4.2 * scale, z); crown.castShadow = true; crown.receiveShadow = true;
    mapGroup.add(trunk, crown);
    windTrees.push({ crown, phase: (x * 0.37 + z * 0.29) });
    occluders.push({ cx: x, cz: z, mats: [trunkMat, leafMat], topY: 6.0 * scale, radius: 5.5 });
    if (collide) wallColliders.push({ minX: x - 0.65 * scale, maxX: x + 0.65 * scale, minZ: z - 0.65 * scale, maxZ: z + 0.65 * scale, minY: 0, topY: 2.2 * scale, blocksLOS: false });
  }

  function addMountain(x, z, r, h, color) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), new THREE.MeshStandardMaterial({ color, roughness: 0.92 }));
    m.position.set(x, h * 0.5 - 0.5, z); m.receiveShadow = true; mapGroup.add(m);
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

    for (let i = 0; i < 160; i++) {
      const gx = ((i * 37 + (i % 7) * 5) % (WORLD.halfW * 2 - 6)) - (WORLD.halfW - 3);
      const gz = ((i * 53 + (i % 5) * 7) % (WORLD.halfD * 2 - 6)) - (WORLD.halfD - 3);
      const nearRiver = river.axis === "z" ? Math.abs(gx - river.pos) < river.width * 0.65 : Math.abs(gz - river.pos) < river.width * 0.65;
      const onHouse = houseZones.some(h => gx >= h.minX - 1.5 && gx <= h.maxX + 1.5 && gz >= h.minZ - 1.5 && gz <= h.maxZ + 1.5);
      if (nearRiver || onHouse) continue;

      if (style === "neon" && i % 11 === 0) {
        const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.8, 0.45), crystalMat);
        pylon.position.set(gx, 0.9, gz); pylon.castShadow = true; mapGroup.add(pylon);
      } else if (style === "manor" && i % 13 === 0) {
        const tomb = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.35), stoneMat);
        tomb.position.set(gx, 0.65, gz); tomb.castShadow = true; mapGroup.add(tomb);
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

  function buildThemeMap(themeId) {
    const t = THEMES[themeId] || THEMES[1];
    scene.remove(mapGroup); mapGroup = new THREE.Group(); scene.add(mapGroup);
    wallColliders = []; occluders = []; stairRamps = []; roofPlatforms = []; houseZones = []; doors = [];
    windTrees = []; grassTufts = []; sunShafts = []; riverFlowBands = []; stairOccludeMats = []; interactives = []; hidingProps = []; windMotes = null;
    riverZone = { axis: t.river.axis, pos: t.river.pos, halfW: t.river.width * 0.5 };

    scene.background = new THREE.Color(t.sky);
    scene.fog = new THREE.FogExp2(t.fog, 0.0028);
    sun.color.setHex(t.sunColor); sun.intensity = t.sunIntensity;
    sunOrb.material.color.setHex(t.sunColor);
    hemiLight.color.setHex(t.hemiSky); hemiLight.groundColor.setHex(t.hemiGround);

    const floorMat = new THREE.MeshStandardMaterial({ map: makeFloorTexture(t.groundHex, t.propStyle), roughness: 0.78 });
    const ground = new THREE.Mesh(new THREE.BoxGeometry(WORLD.halfW * 2 + 44, 1.5, WORLD.halfD * 2 + 44), floorMat);
    ground.position.set(0, -0.75, 0); ground.receiveShadow = true; mapGroup.add(ground);

    // Smooth flowing river (no distracting rectangular wave boxes)
    riverTex = makeRiverTexture(t.waterColor);
    const waterMat = new THREE.MeshStandardMaterial({ map: riverTex, color: t.waterColor, roughness: 0.16, metalness: 0.45, transparent: true, opacity: 0.92 });
    const wGeo = t.river.axis === "z" ? new THREE.BoxGeometry(t.river.width, 0.3, WORLD.halfD * 2 + 12) : new THREE.BoxGeometry(WORLD.halfW * 2 + 12, 0.3, t.river.width);
    riverMesh = new THREE.Mesh(wGeo, waterMat);
    riverMesh.position.set(t.river.axis === "z" ? t.river.pos : 0, 0.02, t.river.axis === "x" ? t.river.pos : 0);
    riverMesh.receiveShadow = true; mapGroup.add(riverMesh);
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
      mapGroup.add(band);
      riverFlowBands.push({ mesh: band, lane, phase: i * 0.85, isVert: isVertRiver });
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
    const moteColor = themeId === 1 ? 0xe2e8f0 : (themeId === 2 ? 0xf9a8d4 : 0x38bdf8);
    const moteMat = new THREE.PointsMaterial({ color: moteColor, size: themeId === 3 ? 0.42 : 0.48, transparent: true, opacity: 0.72, depthWrite: false });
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
      sunShafts.push({ mesh: shaft, baseX: shaft.position.x, phase: i * 1.3 });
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

    const houseMat = new THREE.MeshStandardMaterial({ color: t.houseHex, roughness: 0.74, transparent: true, opacity: 1 });
    const roofMat = new THREE.MeshStandardMaterial({ color: t.roofHex, roughness: 0.65, transparent: true, opacity: 1 });
    const doorMat = new THREE.MeshStandardMaterial({ color: t.doorHex, roughness: 0.65 });
    const bridgeMat = new THREE.MeshStandardMaterial({ color: t.bridgeColor, roughness: 0.7 });
    const lampMat = new THREE.MeshStandardMaterial({ color: t.lampColor, emissive: t.lampColor, emissiveIntensity: 2.0 });

    function addWall(x, z, w, d, yBase, h, mat, blocksLOS = true) {
      const mMat = mat.clone();
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mMat);
      m.position.set(x, yBase + h * 0.5, z); m.castShadow = true; m.receiveShadow = true; mapGroup.add(m);
      wallColliders.push({ minX: x - w * 0.5, maxX: x + w * 0.5, minZ: z - d * 0.5, maxZ: z + d * 0.5, minY: yBase, topY: yBase + h, blocksLOS });
      occluders.push({ cx: x, cz: z, mats: [mMat], topY: yBase + h, radius: Math.max(w, d) * 0.65 + 4 });
    }

    t.bridges.forEach(b => {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(b.w, 0.45, b.d), bridgeMat);
      deck.position.set(b.x, b.h * 0.5, b.z); deck.castShadow = true; deck.receiveShadow = true; mapGroup.add(deck);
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
          const deckMat = roofMat.clone();
          const deck = new THREE.Mesh(new THREE.BoxGeometry(w - 0.3, 0.35, d - 0.3), deckMat);
          deck.position.set(x, yBase, z); deck.receiveShadow = true; mapGroup.add(deck);
          roofPlatforms.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, topY: yBase + 0.18, isBridge: false });
          occluders.push({ cx: x, cz: z, mats: [deckMat], topY: yBase + 0.18, radius: Math.max(w, d) * 0.72 });
        }
      }

      const topH = storeys * storeyH;
      const rMat = roofMat.clone();
      const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.5, d + 0.6), rMat);
      roof.position.set(x, topH + 0.25, z); roof.castShadow = true; roof.receiveShadow = true; mapGroup.add(roof);
      roofPlatforms.push({ minX: x - hw - 0.3, maxX: x + hw + 0.3, minZ: z - hd - 0.3, maxZ: z + hd + 0.3, topY: topH + 0.5, isBridge: false });
      occluders.push({ cx: x, cz: z, mats: [rMat], topY: topH + 0.5, radius: Math.max(w, d) * 0.72 });

      // Outdoor & multi-storey staircases to reach upper decks and rooftops cleanly
      if (storeys >= 1) addStaircase(x, z + hd * 0.45, 2.8, 0, storeyH, "north", bridgeMat);
      if (storeys >= 2) addStaircase(x - hw * 0.45, z, 2.8, storeyH, storeyH * 2, "north", bridgeMat);
      if (storeys >= 3) addStaircase(x + hw * 0.45, z, 2.8, storeyH * 2, storeyH * 3, "south", bridgeMat);

      doorSides.forEach((side, dIdx) => {
        const isHoriz = side === "north" || side === "south";
        const dx = side === "west" ? x - hw : (side === "east" ? x + hw : x);
        const dz = side === "north" ? z - hd : (side === "south" ? z + hd : z);
        const pivot = new THREE.Group(); pivot.position.set(dx, 0, dz); pivot.rotation.y = isHoriz ? 0 : Math.PI / 2;
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(doorGap - 0.2, storeyH - 0.4, 0.45), doorMat);
        leaf.position.set(0, (storeyH - 0.4) * 0.5, 0); leaf.castShadow = true; leaf.receiveShadow = true;
        pivot.add(leaf); mapGroup.add(pivot);
        doors.push({ id: `door_${idx}_${dIdx}`, x: dx, z: dz, isHoriz, width: doorGap, height: storeyH, roofY: topH, open: false, openAnim: 0, pivot, leaf });
      });

      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), lampMat); bulb.position.set(x, topH - 0.5, z);
      const pt = new THREE.PointLight(t.lampColor, 2.4, 16, 1.5); pt.position.set(x, topH - 0.7, z);
      mapGroup.add(bulb, pt);
    });

    t.towers.forEach(tw => {
      const tMat = new THREE.MeshStandardMaterial({ color: tw.color, roughness: 0.72, transparent: true, opacity: 1 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(tw.w, tw.h, tw.d), tMat);
      body.position.set(tw.x, tw.h * 0.5, tw.z); body.castShadow = true; body.receiveShadow = true; mapGroup.add(body);
      roofPlatforms.push({ minX: tw.x - tw.w * 0.55, maxX: tw.x + tw.w * 0.55, minZ: tw.z - tw.d * 0.55, maxZ: tw.z + tw.d * 0.55, topY: tw.h, isBridge: false });
      wallColliders.push({ minX: tw.x - tw.w * 0.5, maxX: tw.x + tw.w * 0.5, minZ: tw.z - tw.d * 0.5, maxZ: tw.z + tw.d * 0.5, minY: 0, topY: tw.h, blocksLOS: true });
      occluders.push({ cx: tw.x, cz: tw.z, mats: [tMat], topY: tw.h, radius: Math.max(tw.w, tw.d) * 0.8 + 3 });

      // Towers use jump/dash access; no detached exterior staircase
    });

    t.trees.forEach(([tx, tz], i) => addTree(tx, tz, t.treeLeaf, 0.9 + (i % 3) * 0.15, true));
    addGroundProps(t.propStyle, t.river);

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
      if (it.cd > 0) it.cd = Math.max(0, it.cd - dt);
      const onCd = it.cd > 0;
      const ratio = it.maxCd > 0 ? (it.cd / it.maxCd) : 0;
      if (it.mesh && it.mesh.material) {
        if (onCd) {
          it.mesh.material.color.setHex(0x475569);
          if (it.mesh.material.emissive) {
            it.mesh.material.emissive.setHex(0x1f2937);
            it.mesh.material.emissiveIntensity = 0.15;
          }
          if (it.type === "portal") {
            it.mesh.scale.set(0.72, 0.72, 0.72);
          } else if (it.type === "beacon") {
            it.mesh.scale.set(0.62, 0.62, 0.62);
          } else if (it.type === "crate") {
            it.mesh.scale.set(0.88, 0.52, 0.88);
          } else if (it.type === "shrine") {
            it.mesh.scale.set(0.85, 0.65, 0.85);
          }
        } else {
          if (it.baseColor) it.mesh.material.color.setHex(it.baseColor);
          if (it.mesh.material.emissive && it.baseEmissive) {
            it.mesh.material.emissive.setHex(it.baseEmissive);
            it.mesh.material.emissiveIntensity = 0.7;
          }
          it.mesh.scale.set(1, 1, 1);
        }
      }
      if (it.coreMesh && it.coreMesh.material) {
        it.coreMesh.material.color.setHex(onCd ? 0x64748b : (it.baseCoreColor || 0x38bdf8));
        it.coreMesh.material.opacity = onCd ? 0.18 : 0.45;
      }
      if (it.cdRing && it.cdRing.material) {
        it.cdRing.material.opacity = onCd ? (0.35 + 0.45 * ratio) : 0;
        const s = onCd ? (0.75 + 0.45 * ratio) : 0.5;
        it.cdRing.scale.set(s, s, 1);
      }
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

    if (seeker && !seeker.caught) { viewRangeRing.visible = true; viewRangeFill.visible = true; viewRangeRing.position.set(seeker.x, seeker.y + 0.08, seeker.z); viewRangeFill.position.set(seeker.x, seeker.y + 0.05, seeker.z); }
    else { viewRangeRing.visible = false; viewRangeFill.visible = false; }

    for (const p of m.players) {
      p.dashCd = Math.max(0, p.dashCd - dt); p.dashTimer = Math.max(0, p.dashTimer - dt); p.skillCd = Math.max(0, p.skillCd - dt); p.veilTimer = Math.max(0, p.veilTimer - dt); p.scanTimer = Math.max(0, p.scanTimer - dt);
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
          const catchPayload = {
            roomId: (m.room && m.room.id) || state.currentRoomId,
            targetId: p.id,
            byId: seeker.id
          };
          sendNetPacket("player_caught", catchPayload);
          setTimeout(() => {
            if (state.match && !state.match.ended) sendNetPacket("player_caught", catchPayload);
          }, 400);
        }
      }

      const mesh = playerMeshes.get(p.id);
      if (mesh) {
        mesh.position.set(p.x, p.y, p.z); mesh.rotation.y = p.yaw;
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
      m.postGameChoices = {};
      if (humans.length === 1 || replayHostId === clientId) {
        resultOverlay.classList.add("hidden");
        const syncedRoster = m.players.map(p => ({
          id: p.id, name: p.name, isBot: !!p.isBot, preferredRole: p.preferredRole || "auto", ts: Date.now()
        }));
        m.room.players = syncedRoster;
        const durationSec = (typeof m.room.matchDuration === "number") ? m.room.matchDuration : MATCH_DURATION;
        const endsAt = durationSec === 0 ? null : (Date.now() + durationSec * 1000);
        const replayPayload = {
          roomId: m.room.id,
          players: syncedRoster,
          seekerId: null,
          durationSec,
          endsAt,
          isReplay: true,
          replayNonce: Date.now()
        };
        startMatch(m.room, replayPayload);
        sendNetPacket("match_start", replayPayload);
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
  function loop(ts) { const dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts; state.time += dt; if (state.screen === "lobby") drawLobbyValley(); else updateMatch(dt); renderer.render(scene, camera); requestAnimationFrame(loop); }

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
