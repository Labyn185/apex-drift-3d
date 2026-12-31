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
      this._sessionSeq = 0;
      this.onStatusChange = null;
      this.onPlayersChange = null;
      this.onRemoteStart = null;
      this.onRemoteState = null;
      this.onRemoteMapSync = null;
    }

    setContext(mapId, gameMode) {
      if (mapId) this.currentMapId = mapId;
      if (gameMode) this.currentGameMode = gameMode;
    }

    _notifyStatus(text, isOnline) {
      if (this.onStatusChange) this.onStatusChange(text, isOnline);
    }

    _notifyPlayers() {
      if (this.onPlayersChange) {
        const seen = new Set([this.myNick]);
        const list = [this.myNick];
        for (const p of this.remotePlayers.values()) {
          if (p.nick && !seen.has(p.nick)) {
            seen.add(p.nick);
            list.push(p.nick);
          }
        }
        this.onPlayersChange(list);
      }
    }

    disconnect(silent = false) {
      this._sessionSeq++;
      if (this._retryTimer) {
        clearTimeout(this._retryTimer);
        this._retryTimer = null;
      }
      if (this._passiveTimer) {
        clearTimeout(this._passiveTimer);
        this._passiveTimer = null;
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
      this.remotePlayers.clear();
      this.hasBcPeer = false;
      this.role = 'offline';
      this.roomSlug = '';
      this.targetNick = '';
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

    _handleIncomingPacket(senderId, pkt, viaBc = false) {
      if (!pkt || !pkt.type) return;

      if (pkt.type === 'hello') {
        if (viaBc) this.hasBcPeer = true;
        const wasPassive = this.role === 'passive';
        if (wasPassive) {
          this.role = 'host';
          this._notifyStatus(`ХОСТ: ${this.myNick}`, true);
        } else if (this.role === 'client') {
          this._notifyStatus(`У КІМНАТІ: ${this.targetNick || pkt.nick || 'ДРУГ'}`, true);
        }

        const existing = this.remotePlayers.get(senderId);
        if (!existing || existing.nick !== pkt.nick) {
          this.remotePlayers.set(senderId, { id: senderId, nick: pkt.nick || 'ГРАВЕЦЬ', lastSeen: Date.now() });
          this._notifyPlayers();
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
        if (this.role === 'host') {
          for (const [pid, conn] of this.conns.entries()) {
            if (pid !== senderId && conn.open) {
              try { conn.send(pkt); } catch {}
            }
          }
        }
        if (this.onRemoteStart) this.onRemoteStart(pkt.mapId, pkt.gameMode);
      } else if (pkt.type === 'state') {
        if (viaBc) this.hasBcPeer = true;
        if (this.role === 'passive') {
          this.role = 'host';
          this._notifyStatus(`ХОСТ: ${this.myNick}`, true);
        } else if (this.role === 'client') {
          this._notifyStatus(`У КІМНАТІ: ${this.targetNick || pkt.nick || 'ДРУГ'}`, true);
        }

        const prev = this.remotePlayers.get(senderId);
        const isNew = !prev || prev.nick !== pkt.nick;
        this.remotePlayers.set(senderId, { ...pkt, id: senderId, lastSeen: Date.now() });
        if (isNew) this._notifyPlayers();
        if (this.onRemoteState) this.onRemoteState(senderId, pkt);

        // Relay state if acting as PeerJS host with multiple clients
        if (this.role === 'host') {
          for (const [pid, conn] of this.conns.entries()) {
            if (pid !== senderId && conn.open) {
              try { conn.send(pkt); } catch {}
            }
          }
        }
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

      // Announce presence to any tab already waiting on this nickname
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

      // Only claim public PeerJS nick ID automatically when user customized their nick off default APEX_UA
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
      this._notifyStatus('СТВОРЕННЯ КІМНАТИ...', false);
      this._notifyPlayers();

      // Announce on same-browser tabs immediately in case a friend tab is waiting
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
      // Re-ping BroadcastChannel briefly in case other tab just finished initializing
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
              this._notifyPlayers();
              if (!this.hasBcPeer && this.role === 'client') {
                this._notifyStatus('ХОСТ ВІДКЛЮЧИВСЯ', false);
              }
            });
          });

          p.on('error', () => {
            if (seq !== this._sessionSeq) return;
            // Never overwrite an active same-browser BroadcastChannel session!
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

    broadcastStart(mapId, gameMode) {
      this.setContext(mapId, gameMode);
      if (this.role === 'offline') return;
      const pkt = { type: 'start', mapId, gameMode, senderId: this.myTabId };
      for (const conn of this.conns.values()) {
        if (conn.open) {
          try { conn.send(pkt); } catch {}
        }
      }
      if (this.bc) this.bc.postMessage(pkt);
    }

    broadcastState(state) {
      if (this.role === 'offline') return;
      const pkt = { type: 'state', ...state, senderId: this.myTabId };
      for (const conn of this.conns.values()) {
        if (conn.open) {
          try { conn.send(pkt); } catch {}
        }
      }
      if (this.bc) this.bc.postMessage(pkt);
    }
  }

  window.multiplayer = new MultiplayerManager();
})();
