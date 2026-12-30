(() => {
  const CYR_MAP = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'h', 'ґ': 'g', 'д': 'd', 'е': 'e', 'є': 'ye',
    'ж': 'zh', 'з': 'z', 'и': 'y', 'і': 'i', 'ї': 'yi', 'й': 'y', 'к': 'k', 'л': 'l',
    'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
    'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'ь': '', 'ю': 'yu',
    'я': 'ya', 'ы': 'y', 'э': 'e', 'ё': 'yo', 'ъ': ''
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
      this.role = 'offline'; // 'offline' | 'host' | 'client'
      this.roomSlug = '';
      this.myNick = 'APEX_UA';
      this.conns = new Map(); // peerId -> DataConnection
      this.bc = null;
      this.myTabId = 'tab_' + Math.random().toString(36).slice(2, 8);
      this.remotePlayers = new Map(); // playerId -> state
      this.onStatusChange = null;
      this.onPlayersChange = null;
      this.onRemoteStart = null;
      this.onRemoteState = null;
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

    disconnect() {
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
      this.role = 'offline';
      this.roomSlug = '';
      this._notifyStatus('ОФЛАЙН', false);
      this._notifyPlayers();
    }

    _setupLocalBroadcast(slug) {
      if (!('BroadcastChannel' in window)) return;
      if (this.bc) this.bc.close();
      this.bc = new BroadcastChannel('apex_drift_3d_' + slug);
      this.bc.onmessage = (ev) => {
        const data = ev.data;
        if (!data || data.senderId === this.myTabId) return;
        this._handleIncomingPacket(data.senderId, data);
      };
    }

    _handleIncomingPacket(senderId, pkt) {
      if (!pkt || !pkt.type) return;
      if (pkt.type === 'hello') {
        if (!this.remotePlayers.has(senderId)) {
          this.remotePlayers.set(senderId, { id: senderId, nick: pkt.nick || 'ГРАВЕЦЬ' });
          this._notifyPlayers();
        }
        if (this.role === 'host') {
          this._sendTo(senderId, { type: 'hello', nick: this.myNick, senderId: this.myTabId });
        }
      } else if (pkt.type === 'start') {
        if (this.onRemoteStart) this.onRemoteStart(pkt.mapId, pkt.gameMode);
      } else if (pkt.type === 'state') {
        const isNew = !this.remotePlayers.has(senderId);
        this.remotePlayers.set(senderId, { ...pkt, id: senderId, lastSeen: Date.now() });
        if (isNew) this._notifyPlayers();
        if (this.onRemoteState) this.onRemoteState(senderId, pkt);

        // If host receives client state, relay to other clients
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

    hostRoom(myNick) {
      this.disconnect();
      this.myNick = (myNick || 'APEX_UA').trim().toUpperCase().slice(0, 10) || 'APEX_UA';
      const slug = slugifyNick(this.myNick);
      this.roomSlug = slug;
      this.role = 'host';
      this._setupLocalBroadcast(slug);
      this._notifyStatus('ПІДКЛЮЧЕННЯ...', false);

      if (typeof window.Peer === 'undefined') {
        this._notifyStatus(`ЛОКАЛЬНА КІМНАТА (${this.myNick})`, true);
        return;
      }

      const peerId = `apexdrift3d-${slug}`;
      try {
        this.peer = new window.Peer(peerId, { debug: 0 });
        this.peer.on('open', () => {
          this._notifyStatus(`ХОСТ: ${this.myNick}`, true);
          this._notifyPlayers();
        });
        this.peer.on('connection', (conn) => {
          conn.on('open', () => {
            this.conns.set(conn.peer, conn);
            conn.send({ type: 'hello', nick: this.myNick, senderId: this.myTabId });
          });
          conn.on('data', (data) => {
            const sid = data && data.senderId ? data.senderId : conn.peer;
            this._handleIncomingPacket(sid, data);
          });
          conn.on('close', () => {
            this.conns.delete(conn.peer);
            this.remotePlayers.delete(conn.peer);
            this._notifyPlayers();
          });
        });
        this.peer.on('error', (err) => {
          if (err && err.type === 'unavailable-id') {
            this._notifyStatus(`ЛОКАЛ (НІК ЗАЙНЯТИЙ ОНЛАЙН)`, true);
          } else {
            this._notifyStatus(`ОНЛАЙН (ЛОКАЛ): ${this.myNick}`, true);
          }
        });
      } catch {
        this._notifyStatus(`ЛОКАЛЬНА КІМНАТА: ${this.myNick}`, true);
      }
    }

    joinRoom(myNick, friendNick) {
      if (!friendNick || !friendNick.trim()) return;
      this.disconnect();
      this.myNick = (myNick || 'APEX_UA').trim().toUpperCase().slice(0, 10) || 'APEX_UA';
      const slug = slugifyNick(friendNick);
      this.roomSlug = slug;
      this.role = 'client';
      this._setupLocalBroadcast(slug);
      this._notifyStatus(`ПОШУК ${friendNick.toUpperCase()}...`, false);

      if (this.bc) {
        this.bc.postMessage({ type: 'hello', nick: this.myNick, senderId: this.myTabId });
      }

      if (typeof window.Peer === 'undefined') {
        this._notifyStatus(`КІМНАТА: ${friendNick.toUpperCase()}`, true);
        return;
      }

      const hostPeerId = `apexdrift3d-${slug}`;
      try {
        this.peer = new window.Peer(undefined, { debug: 0 });
        this.peer.on('open', () => {
          const conn = this.peer.connect(hostPeerId, { reliable: false });
          conn.on('open', () => {
            this.conns.set(hostPeerId, conn);
            this._notifyStatus(`У КІМНАТІ: ${friendNick.toUpperCase()}`, true);
            conn.send({ type: 'hello', nick: this.myNick, senderId: this.myTabId });
          });
          conn.on('data', (data) => {
            const sid = data && data.senderId ? data.senderId : hostPeerId;
            this._handleIncomingPacket(sid, data);
          });
          conn.on('close', () => {
            this.conns.delete(hostPeerId);
            this.remotePlayers.delete(hostPeerId);
            this._notifyStatus('ХОСТ ВІДКЛЮЧИВСЯ', false);
            this._notifyPlayers();
          });
        });
        this.peer.on('error', () => {
          this._notifyStatus(`НЕ ЗНАЙДЕНО (${friendNick.toUpperCase()})`, false);
        });
      } catch {
        this._notifyStatus(`ПОМИЛКА МЕРЕЖІ`, false);
      }
    }

    broadcastStart(mapId, gameMode) {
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
