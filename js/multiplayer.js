(() => {
  const CYR_MAP = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'h', 'ґ': 'g', 'д': 'd', 'е': 'e', 'є': 'ye',
    'ж': 'zh', 'з': 'z', 'и': 'y', 'і': 'i', 'ї': 'yi', 'й': 'y', 'к': 'k', 'л': 'l',
    'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
    'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'ь': '', 'ю': 'yu',
    'я': 'ya', 'ы': 'y', 'э': 'e', 'ё': 'yo', 'ъ': ''
  };

  const PEER_CONFIG = {
    debug: 0,
    config: {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
      ]
    }
  };

  window.PUBLIC_SERVERS = [
    { id: 'srv1', name: 'Сервер 1 • Європа', badge: 'ОСНОВНИЙ', peerId: 'apexdrift3d-pub-srv1' },
    { id: 'srv2', name: 'Сервер 2 • Дріфт Арена', badge: 'ДРІФТ', peerId: 'apexdrift3d-pub-srv2' },
    { id: 'srv3', name: 'Сервер 3 • Україна', badge: 'UA', peerId: 'apexdrift3d-pub-srv3' }
  ];

  function slugifyNick(nick) {
    const low = (nick || 'apex').trim().toLowerCase();
    let out = '';
    for (const ch of low) {
      if (CYR_MAP[ch] !== undefined) out += CYR_MAP[ch];
      else if (/[a-z0-9]/.test(ch)) out += ch;
      else if (ch === ' ' || ch === '_' || ch === '-') out += '-';
    }
    return out.replace(/-+/g, '-').replace(/^-|-$/g, '') || 'player';
  }

  class MultiplayerManager {
    constructor() {
      this.peer = null;
      this.role = 'offline'; // 'offline' | 'passive' | 'host' | 'client'
      this.roomSlug = '';
      this.myNick = 'APEX_UA';
      this.targetNick = '';
      this.currentMapId = 'city_highway';
      this.currentGameMode = 'online';
      this.conns = new Map(); // peerId -> DataConnection
      this.bc = null;
      this.hasBcPeer = false;
      this.myTabId = 'tab_' + Math.random().toString(36).slice(2, 10);
      this.remotePlayers = new Map(); // playerId -> state
      this._retryTimer = null;
      this._passiveTimer = null;
      this._heartbeatTimer = null;
      this._sessionSeq = 0;
      this.onStatusChange = null;
      this.onPlayersChange = null;
      this.onRemoteStart = null;
      this.onRemoteState = null;
      this.onRemoteMapSync = null;
      this.onRemoteLeave = null;
      this.onRemoteLeaveRace = null;
      this.activeServerId = null;
      this.publicCounts = { srv1: null, srv2: null, srv3: null };
      this.onServerCountsChange = null;
      this._probing = false;

      window.addEventListener('beforeunload', () => {
        this._sendBye();
      });
    }

    setContext(mapId, gameMode) {
      if (mapId) this.currentMapId = mapId;
      if (gameMode) this.currentGameMode = gameMode;
    }

    _notifyStatus(text, isOnline) {
      if (this.onStatusChange) this.onStatusChange(text, isOnline);
    }

    _notifyPlayers() {
      if (!this.onPlayersChange) return;
      const counts = new Map();
      const addLabel = (nick) => {
        const clean = nick || 'ГРАВЕЦЬ';
        const c = (counts.get(clean) || 0) + 1;
        counts.set(clean, c);
        return c === 1 ? clean : `${clean} #${c}`;
      };
      const list = [addLabel(this.myNick)];
      for (const p of this.remotePlayers.values()) {
        list.push(addLabel(p.nick));
      }
      if (this.activeServerId) {
        this.publicCounts[this.activeServerId] = list.length;
        if (this.onServerCountsChange) this.onServerCountsChange({ ...this.publicCounts });
      }
      this.onPlayersChange(list);
    }

    _startHeartbeat() {
      if (this._heartbeatTimer) clearInterval(this._heartbeatTimer);
      this._heartbeatTimer = setInterval(() => {
        if (this.role !== 'host' && this.role !== 'client') return;
        const now = Date.now();
        let removed = false;
        for (const [pid, p] of this.remotePlayers.entries()) {
          if (p.lastSeen && now - p.lastSeen > 9500) {
            this.remotePlayers.delete(pid);
            if (this.onRemoteLeave) this.onRemoteLeave(pid);
            removed = true;
          }
        }
        if (removed) this._notifyPlayers();
        this._broadcastRaw({
          type: 'ping',
          nick: this.myNick,
          mapId: this.currentMapId,
          senderId: this.myTabId
        });
      }, 3000);
    }

    _sendBye() {
      if (this.role === 'offline') return;
      this._broadcastRaw({ type: 'bye', senderId: this.myTabId });
    }

    _broadcastRaw(pkt) {
      for (const conn of this.conns.values()) {
        if (conn.open) {
          try { conn.send(pkt); } catch {}
        }
      }
      if (this.bc) {
        try { this.bc.postMessage(pkt); } catch {}
      }
    }

    disconnect(silent = false) {
      this._sendBye();
      this._sessionSeq++;
      if (this._retryTimer) {
        clearTimeout(this._retryTimer);
        this._retryTimer = null;
      }
      if (this._passiveTimer) {
        clearTimeout(this._passiveTimer);
        this._passiveTimer = null;
      }
      if (this._heartbeatTimer) {
        clearInterval(this._heartbeatTimer);
        this._heartbeatTimer = null;
      }
      if (this.bc) {
        this.bc.close();
        this.bc = null;
      }
      for (const c of this.conns.values()) {
        try { c.close(); } catch {}
      }
      this.conns.clear();
      if (this.peer) {
        try { this.peer.destroy(); } catch {}
        this.peer = null;
      }
      for (const pid of this.remotePlayers.keys()) {
        if (this.onRemoteLeave) this.onRemoteLeave(pid);
      }
      this.remotePlayers.clear();
      this.hasBcPeer = false;
      this.role = 'offline';
      this.roomSlug = '';
      this.targetNick = '';
      this.activeServerId = null;
      if (!silent) {
        this._notifyStatus('ОФЛАЙН', false);
        this._notifyPlayers();
      }
    }

    _setupLocalBroadcast(slug) {
      if (!('BroadcastChannel' in window)) return;
      if (this.bc) this.bc.close();
      this.bc = new BroadcastChannel('apex_drift_3d_' + slug);
      this.bc.onmessage = (ev) => {
        const data = ev.data;
        if (!data || data.senderId === this.myTabId) return;
        this._handleIncomingPacket(data.senderId, data, true);
      };
    }

    _sendReply(senderId, pkt, viaBc) {
      if (viaBc && this.bc) {
        try { this.bc.postMessage(pkt); } catch {}
      }
      this._sendTo(senderId, pkt);
    }

    _relayToPeers(senderId, pkt) {
      if (this.role !== 'host') return;
      for (const [pid, conn] of this.conns.entries()) {
        if (pid !== senderId && conn.open) {
          try { conn.send(pkt); } catch {}
        }
      }
    }

    _handleIncomingPacket(senderId, pkt, viaBc = false) {
      if (!pkt || !pkt.type) return;

      if (pkt.type === 'probe') {
        if (viaBc && this.bc && (this.role === 'host' || this.role === 'client')) {
          try {
            this.bc.postMessage({
              type: 'probe_ack',
              serverId: this.activeServerId,
              count: 1 + this.remotePlayers.size,
              senderId: this.myTabId
            });
          } catch {}
        }
        return;
      }
      if (pkt.type === 'probe_ack') return;

      if (pkt.type === 'bye') {
        if (this.remotePlayers.has(senderId)) {
          this.remotePlayers.delete(senderId);
          this._notifyPlayers();
        }
        if (this.onRemoteLeave) this.onRemoteLeave(senderId);
        this._relayToPeers(senderId, pkt);
        return;
      }

      if (pkt.type === 'leave_race') {
        if (this.onRemoteLeaveRace) this.onRemoteLeaveRace(senderId);
        this._relayToPeers(senderId, pkt);
        return;
      }

      if (pkt.type === 'map_sync') {
        if (pkt.mapId && this.onRemoteMapSync) this.onRemoteMapSync(pkt.mapId);
        this._relayToPeers(senderId, pkt);
        return;
      }

      if (pkt.type === 'ping') {
        const ex = this.remotePlayers.get(senderId);
        if (ex) {
          ex.lastSeen = Date.now();
          if (pkt.nick && ex.nick !== pkt.nick) {
            ex.nick = pkt.nick;
            this._notifyPlayers();
          }
        }
        return;
      }

      if (pkt.type === 'hello') {
        if (viaBc) this.hasBcPeer = true;
        const wasPassive = this.role === 'passive';
        if (wasPassive) {
          this.role = 'host';
          this._startHeartbeat();
          this._notifyStatus(`ХОСТ: ${this.myNick}`, true);
        } else if (this.role === 'client') {
          this._notifyStatus(`У КІМНАТІ: ${this.targetNick || pkt.nick || 'ДРУГ'}`, true);
        }

        const existing = this.remotePlayers.get(senderId);
        if (!existing || existing.nick !== pkt.nick) {
          this.remotePlayers.set(senderId, { id: senderId, nick: pkt.nick || 'ГРАВЕЦЬ', lastSeen: Date.now() });
          this._notifyPlayers();
        } else {
          existing.lastSeen = Date.now();
        }

        if (this.role === 'client' && pkt.mapId && this.onRemoteMapSync) {
          this.onRemoteMapSync(pkt.mapId);
        }

        if ((this.role === 'host' || this.role === 'client') && pkt.replyNeeded !== false) {
          this._sendReply(senderId, {
            type: 'hello',
            nick: this.myNick,
            mapId: this.currentMapId,
            gameMode: this.currentGameMode,
            senderId: this.myTabId,
            replyNeeded: false
          }, viaBc);
        }
      } else if (pkt.type === 'start') {
        this._relayToPeers(senderId, pkt);
        if (this.onRemoteStart) this.onRemoteStart(pkt.mapId, pkt.gameMode);
      } else if (pkt.type === 'state') {
        if (viaBc) this.hasBcPeer = true;
        if (this.role === 'passive') {
          this.role = 'host';
          this._startHeartbeat();
          this._notifyStatus(`ХОСТ: ${this.myNick}`, true);
        } else if (this.role === 'client') {
          this._notifyStatus(`У КІМНАТІ: ${this.targetNick || pkt.nick || 'ДРУГ'}`, true);
        }

        const prev = this.remotePlayers.get(senderId);
        const isNew = !prev || prev.nick !== pkt.nick;
        this.remotePlayers.set(senderId, { ...pkt, id: senderId, lastSeen: Date.now() });
        if (isNew) this._notifyPlayers();
        if (this.onRemoteState) this.onRemoteState(senderId, pkt);
        this._relayToPeers(senderId, pkt);
      }
    }

    _sendTo(peerId, pkt) {
      const conn = this.conns.get(peerId);
      if (conn && conn.open) {
        try { conn.send(pkt); } catch {}
      }
    }

    // Quietly expose player's nickname in BroadcastChannel & PeerJS so friends find them just by entering their nick!
    publishNick(myNick) {
      const clean = (myNick || 'APEX_UA').trim().toUpperCase().slice(0, 10) || 'APEX_UA';
      this.myNick = clean;
      if (this.role === 'host' || this.role === 'client') return;

      const slug = slugifyNick(clean);
      if (this.role === 'passive' && this.roomSlug === slug && this.bc) {
        return;
      }

      this.disconnect(true);
      this.myNick = clean;
      this.roomSlug = slug;
      this.role = 'passive';
      this._setupLocalBroadcast(slug);
      this._notifyStatus('ОФЛАЙН (ДОСТУПНИЙ ПО НІКУ)', false);
      this._notifyPlayers();

      if (clean !== 'APEX_UA' && this.bc) {
        this.bc.postMessage({
          type: 'hello',
          nick: this.myNick,
          mapId: this.currentMapId,
          gameMode: this.currentGameMode,
          senderId: this.myTabId,
          replyNeeded: true
        });
      }

      if (clean !== 'APEX_UA' && typeof window.Peer !== 'undefined') {
        const seq = this._sessionSeq;
        this._passiveTimer = setTimeout(() => {
          if (seq !== this._sessionSeq || this.role !== 'passive') return;
          this._openHostPeer(slug, true, seq);
        }, 500);
      }
    }

    _openHostPeer(slug, isPassive, seq) {
      if (typeof window.Peer === 'undefined') {
        if (!isPassive) this._notifyStatus(`ЛОКАЛЬНА КІМНАТА (${this.myNick})`, true);
        return;
      }
      if (this.peer) {
        try { this.peer.destroy(); } catch {}
        this.peer = null;
      }
      const peerId = `apexdrift3d-${slug}`;
      try {
        const p = new window.Peer(peerId, PEER_CONFIG);
        this.peer = p;
        p.on('open', () => {
          if (seq !== this._sessionSeq) return;
          if (!isPassive || this.role === 'host') {
            this._notifyStatus(`ХОСТ: ${this.myNick}`, true);
          } else {
            this._notifyStatus(`ДОСТУПНИЙ ОНЛАЙН (${this.myNick})`, true);
          }
          this._notifyPlayers();
        });
        p.on('connection', (conn) => {
          if (seq !== this._sessionSeq) return;
          conn.on('open', () => {
            if (seq !== this._sessionSeq) return;
            this.conns.set(conn.peer, conn);
            if (this.role === 'passive') {
              this.role = 'host';
              this._startHeartbeat();
              this._notifyStatus(`ХОСТ: ${this.myNick}`, true);
            }
            conn.send({
              type: 'hello',
              nick: this.myNick,
              mapId: this.currentMapId,
              gameMode: this.currentGameMode,
              senderId: this.myTabId,
              replyNeeded: false
            });
          });
          conn.on('data', (data) => {
            const sid = data && data.senderId ? data.senderId : conn.peer;
            this._handleIncomingPacket(sid, data, false);
          });
          conn.on('close', () => {
            this.conns.delete(conn.peer);
            this.remotePlayers.delete(conn.peer);
            if (this.onRemoteLeave) this.onRemoteLeave(conn.peer);
            this._notifyPlayers();
          });
        });
        p.on('error', (err) => {
          if (seq !== this._sessionSeq) return;
          if (!isPassive) {
            if (err && err.type === 'unavailable-id') {
              this._notifyStatus(`ЛОКАЛ (${this.myNick} ВЖЕ ОНЛАЙН)`, true);
            } else {
              this._notifyStatus(`ОНЛАЙН (ЛОКАЛ): ${this.myNick}`, true);
            }
          }
        });
      } catch {
        if (!isPassive) this._notifyStatus(`ЛОКАЛЬНА КІМНАТА: ${this.myNick}`, true);
      }
    }

    hostRoom(myNick) {
      this.disconnect(true);
      this.myNick = (myNick || 'APEX_UA').trim().toUpperCase().slice(0, 10) || 'APEX_UA';
      const slug = slugifyNick(this.myNick);
      this.roomSlug = slug;
      this.role = 'host';
      this._setupLocalBroadcast(slug);
      this._startHeartbeat();
      this._notifyStatus('СТВОРЕННЯ КІМНАТИ...', false);
      this._notifyPlayers();

      if (this.bc) {
        this.bc.postMessage({
          type: 'hello',
          nick: this.myNick,
          mapId: this.currentMapId,
          gameMode: this.currentGameMode,
          senderId: this.myTabId,
          replyNeeded: true
        });
      }

      this._openHostPeer(slug, false, this._sessionSeq);
    }

    joinRoom(myNick, friendNick) {
      if (!friendNick || !friendNick.trim()) return;
      this.disconnect(true);
      this.myNick = (myNick || 'APEX_UA').trim().toUpperCase().slice(0, 10) || 'APEX_UA';
      this.targetNick = friendNick.trim().toUpperCase().slice(0, 10);
      const slug = slugifyNick(friendNick);
      this.roomSlug = slug;
      this.role = 'client';
      this._setupLocalBroadcast(slug);
      this._startHeartbeat();
      this._notifyStatus(`ПОШУК ${this.targetNick}...`, false);
      this._notifyPlayers();

      const sendBcHello = () => {
        if (this.bc && this.role === 'client') {
          this.bc.postMessage({
            type: 'hello',
            nick: this.myNick,
            senderId: this.myTabId,
            replyNeeded: true
          });
        }
      };

      sendBcHello();
      setTimeout(sendBcHello, 300);

      if (typeof window.Peer === 'undefined') {
        setTimeout(() => {
          if (this.role === 'client' && !this.hasBcPeer && this.remotePlayers.size === 0) {
            this._notifyStatus(`НЕ ЗНАЙДЕНО (${this.targetNick})`, false);
          }
        }, 1200);
        return;
      }

      const hostPeerId = `apexdrift3d-${slug}`;
      const seq = this._sessionSeq;
      let retriesLeft = 2;

      const attemptPeerConnect = () => {
        if (seq !== this._sessionSeq || this.role !== 'client' || this.hasBcPeer) return;
        try {
          if (this.peer) {
            try { this.peer.destroy(); } catch {}
          }
          const p = new window.Peer(undefined, PEER_CONFIG);
          this.peer = p;

          p.on('open', () => {
            if (seq !== this._sessionSeq || this.hasBcPeer) return;
            const conn = p.connect(hostPeerId, { reliable: false });
            conn.on('open', () => {
              if (seq !== this._sessionSeq) return;
              this.conns.set(hostPeerId, conn);
              this._notifyStatus(`У КІМНАТІ: ${this.targetNick}`, true);
              conn.send({
                type: 'hello',
                nick: this.myNick,
                senderId: this.myTabId,
                replyNeeded: true
              });
            });
            conn.on('data', (data) => {
              const sid = data && data.senderId ? data.senderId : hostPeerId;
              this._handleIncomingPacket(sid, data, false);
            });
            conn.on('close', () => {
              this.conns.delete(hostPeerId);
              this.remotePlayers.delete(hostPeerId);
              if (this.onRemoteLeave) this.onRemoteLeave(hostPeerId);
              this._notifyPlayers();
              if (!this.hasBcPeer && this.role === 'client') {
                this._notifyStatus('ХОСТ ВІДКЛЮЧИВСЯ', false);
              }
            });
          });

          p.on('error', () => {
            if (seq !== this._sessionSeq) return;
            if (this.hasBcPeer || this.remotePlayers.size > 0) return;

            sendBcHello();
            if (retriesLeft > 0) {
              retriesLeft--;
              this._notifyStatus(`ПОШУК ${this.targetNick}...`, false);
              this._retryTimer = setTimeout(attemptPeerConnect, 1400);
            } else {
              this._notifyStatus(`НЕ ЗНАЙДЕНО (${this.targetNick})`, false);
            }
          });
        } catch {
          if (!this.hasBcPeer && this.remotePlayers.size === 0) {
            this._notifyStatus(`ПОМИЛКА МЕРЕЖІ`, false);
          }
        }
      };

      attemptPeerConnect();
    }

    broadcastMapSync(mapId) {
      this.setContext(mapId, this.currentGameMode);
      if (this.role !== 'host') return;
      this._broadcastRaw({ type: 'map_sync', mapId, senderId: this.myTabId });
    }

    broadcastLeaveRace() {
      if (this.role !== 'host' && this.role !== 'client') return;
      this._broadcastRaw({ type: 'leave_race', senderId: this.myTabId });
    }

    broadcastStart(mapId, gameMode) {
      this.setContext(mapId, gameMode);
      if (this.role === 'offline') return;
      this._broadcastRaw({ type: 'start', mapId, gameMode, senderId: this.myTabId });
    }

    broadcastState(state) {
      if (this.role !== 'host' && this.role !== 'client') return;
      this._broadcastRaw({ type: 'state', ...state, senderId: this.myTabId });
    }

    joinPublicServer(serverId, myNick) {
      const srv = (window.PUBLIC_SERVERS || []).find((s) => s.id === serverId);
      if (!srv) return;
      this.disconnect(true);
      this.myNick = (myNick || 'APEX_UA').trim().toUpperCase().slice(0, 10) || 'APEX_UA';
      this.activeServerId = srv.id;
      this.roomSlug = 'pub-' + srv.id;
      this.targetNick = srv.name;
      this.role = 'host';
      this._setupLocalBroadcast('pub_' + srv.id);
      this._startHeartbeat();
      this._notifyStatus(`ПІДКЛЮЧЕННЯ ДО ${srv.name}...`, false);
      this._notifyPlayers();

      if (this.bc) {
        this.bc.postMessage({
          type: 'hello',
          nick: this.myNick,
          mapId: this.currentMapId,
          gameMode: this.currentGameMode,
          senderId: this.myTabId,
          replyNeeded: true
        });
      }

      if (typeof window.Peer === 'undefined') {
        this._notifyStatus(`${srv.name} (${1 + this.remotePlayers.size} ОНЛАЙН)`, true);
        return;
      }

      const seq = this._sessionSeq;
      const connectAsClient = () => {
        if (seq !== this._sessionSeq) return;
        this.role = 'client';
        try {
          if (this.peer) {
            try { this.peer.destroy(); } catch {}
          }
          const cp = new window.Peer(undefined, PEER_CONFIG);
          this.peer = cp;
          cp.on('open', () => {
            if (seq !== this._sessionSeq) return;
            const conn = cp.connect(srv.peerId, { reliable: false });
            conn.on('open', () => {
              if (seq !== this._sessionSeq) return;
              this.conns.set(srv.peerId, conn);
              this._notifyStatus(`${srv.name} • ОНЛАЙН`, true);
              conn.send({
                type: 'hello',
                nick: this.myNick,
                senderId: this.myTabId,
                replyNeeded: true
              });
            });
            conn.on('data', (data) => {
              const sid = data && data.senderId ? data.senderId : srv.peerId;
              this._handleIncomingPacket(sid, data, false);
            });
            conn.on('close', () => {
              this.conns.delete(srv.peerId);
              this.remotePlayers.delete(srv.peerId);
              if (this.onRemoteLeave) this.onRemoteLeave(srv.peerId);
              this._notifyPlayers();
              if (seq === this._sessionSeq && this.activeServerId === srv.id) {
                setTimeout(() => {
                  if (seq === this._sessionSeq && this.activeServerId === srv.id) {
                    this.joinPublicServer(srv.id, this.myNick);
                  }
                }, 400 + Math.random() * 600);
              }
            });
          });
          cp.on('error', () => {
            if (seq !== this._sessionSeq) return;
            this._notifyStatus(`${srv.name} (ЛОКАЛ)`, true);
          });
        } catch {
          this._notifyStatus(`${srv.name} (ЛОКАЛ)`, true);
        }
      };

      try {
        const hp = new window.Peer(srv.peerId, PEER_CONFIG);
        this.peer = hp;
        hp.on('open', () => {
          if (seq !== this._sessionSeq) return;
          this.role = 'host';
          this._notifyStatus(`${srv.name} • ОНЛАЙН`, true);
          this._notifyPlayers();
        });
        hp.on('connection', (conn) => {
          if (seq !== this._sessionSeq) return;
          let handledProbe = false;
          conn.on('open', () => {
            if (seq !== this._sessionSeq) return;
            // Wait briefly for first packet in case it's a lightweight server count probe
            setTimeout(() => {
              if (!handledProbe && seq === this._sessionSeq && conn.open && !this.conns.has(conn.peer)) {
                this.conns.set(conn.peer, conn);
                conn.send({
                  type: 'hello',
                  nick: this.myNick,
                  mapId: this.currentMapId,
                  gameMode: this.currentGameMode,
                  senderId: this.myTabId,
                  replyNeeded: false
                });
              }
            }, 60);
          });
          conn.on('data', (data) => {
            if (data && data.type === 'probe') {
              handledProbe = true;
              try {
                conn.send({ type: 'probe_ack', serverId: srv.id, count: 1 + this.remotePlayers.size });
              } catch {}
              setTimeout(() => { try { conn.close(); } catch {} }, 120);
              return;
            }
            if (!this.conns.has(conn.peer)) this.conns.set(conn.peer, conn);
            const sid = data && data.senderId ? data.senderId : conn.peer;
            this._handleIncomingPacket(sid, data, false);
          });
          conn.on('close', () => {
            this.conns.delete(conn.peer);
            if (!handledProbe) {
              this.remotePlayers.delete(conn.peer);
              if (this.onRemoteLeave) this.onRemoteLeave(conn.peer);
              this._notifyPlayers();
            }
          });
        });
        hp.on('error', (err) => {
          if (seq !== this._sessionSeq) return;
          if (err && err.type === 'unavailable-id') {
            connectAsClient();
          } else {
            this._notifyStatus(`${srv.name} (ЛОКАЛ)`, true);
          }
        });
      } catch {
        this._notifyStatus(`${srv.name} (ЛОКАЛ)`, true);
      }
    }

    probePublicServers() {
      const servers = window.PUBLIC_SERVERS || [];
      if (this.activeServerId && (this.role === 'host' || this.role === 'client')) {
        this.publicCounts[this.activeServerId] = 1 + this.remotePlayers.size;
      }
      if (this._probing) {
        if (this.onServerCountsChange) this.onServerCountsChange({ ...this.publicCounts });
        return;
      }
      this._probing = true;

      const emit = () => {
        if (this.onServerCountsChange) this.onServerCountsChange({ ...this.publicCounts });
      };

      // 1) Check same-browser tabs via BroadcastChannel
      const bcDone = {};
      if ('BroadcastChannel' in window) {
        for (const srv of servers) {
          if (this.activeServerId === srv.id) continue;
          try {
            const ch = new BroadcastChannel('apex_drift_3d_pub_' + srv.id);
            ch.onmessage = (ev) => {
              if (ev.data && ev.data.type === 'probe_ack') {
                bcDone[srv.id] = true;
                this.publicCounts[srv.id] = Math.max(1, ev.data.count || 1);
                emit();
              }
            };
            ch.postMessage({ type: 'probe', senderId: this.myTabId });
            setTimeout(() => ch.close(), 1200);
          } catch {}
        }
      }

      if (typeof window.Peer === 'undefined') {
        for (const srv of servers) {
          if (this.activeServerId !== srv.id && !bcDone[srv.id]) this.publicCounts[srv.id] = 0;
        }
        this._probing = false;
        emit();
        return;
      }

      // 2) Probe remote PeerJS hosts for servers we aren't currently in
      const targets = servers.filter((s) => s.id !== this.activeServerId);
      if (!targets.length) {
        this._probing = false;
        emit();
        return;
      }
      let remaining = targets.length;
      let probePeer = null;
      const finishOne = () => {
        remaining--;
        if (remaining <= 0) {
          this._probing = false;
          emit();
          if (probePeer) {
            setTimeout(() => { try { probePeer.destroy(); } catch {} }, 150);
          }
        }
      };

      try {
        probePeer = new window.Peer(undefined, PEER_CONFIG);
        probePeer.on('open', () => {
          for (const srv of targets) {
            let settled = false;
            const settle = (count) => {
              if (settled) return;
              settled = true;
              if (!bcDone[srv.id]) this.publicCounts[srv.id] = count;
              emit();
              finishOne();
            };
            const t = setTimeout(() => settle(0), 2000);
            try {
              const c = probePeer.connect(srv.peerId, { reliable: true });
              c.on('open', () => {
                try { c.send({ type: 'probe' }); } catch {}
              });
              c.on('data', (d) => {
                if (d && d.type === 'probe_ack') {
                  clearTimeout(t);
                  settle(Math.max(1, d.count || 1));
                  try { c.close(); } catch {}
                }
              });
              c.on('error', () => {
                clearTimeout(t);
                settle(0);
              });
            } catch {
              clearTimeout(t);
              settle(0);
            }
          }
        });
        probePeer.on('error', () => {
          for (const srv of targets) {
            if (!bcDone[srv.id] && this.publicCounts[srv.id] === null) this.publicCounts[srv.id] = 0;
          }
          this._probing = false;
          emit();
        });
      } catch {
        this._probing = false;
        emit();
      }
    }
  }

  window.multiplayer = new MultiplayerManager();
})();
