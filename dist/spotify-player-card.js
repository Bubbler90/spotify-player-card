/*
 * Spotify Player Card for Home Assistant
 * A full Spotify-style player card built on the SpotifyPlus integration
 * (https://github.com/thlucas1/homeassistantcomponent_spotifyplus).
 *
 * Config:
 *   type: custom:spotify-player-card
 *   entity: media_player.spotifyplus_xxx   (required)
 *   height: 640                             (optional, px)
 *   default_tab: player                     (player | queue | library | search | devices)
 *   layout: full                            (full | footer)  footer = compact bar that expands at page end
 *   auto_expand: false                      (optional, true = also expand when scrolling to the page end)
 *   compact_height: 10vh                    (optional, height of the compact footer bar)
 */

const CARD_VERSION = "0.2.2";

const ICONS = {
  play: "M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z",
  pause: "M6 5h4v14H6zM14 5h4v14h-4z",
  next: "M17.7 3a.7.7 0 0 0-.7.7v6.8L5.05 3.6A.7.7 0 0 0 4 4.2v15.6a.7.7 0 0 0 1.05.6L17 13.5v6.8a.7.7 0 0 0 .7.7h1.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7z",
  prev: "M6.3 3a.7.7 0 0 1 .7.7v6.8l11.95-6.9a.7.7 0 0 1 1.05.6v15.6a.7.7 0 0 1-1.05.6L7 13.5v6.8a.7.7 0 0 1-.7.7H4.7a.7.7 0 0 1-.7-.7V3.7a.7.7 0 0 1 .7-.7z",
  shuffle: "M18.79 3.3a1 1 0 0 0-1.41 1.4L18.67 6H17a6 6 0 0 0-4.86 2.48l-.9 1.24 1.24 1.7 1.28-1.76A4 4 0 0 1 17 8h1.67l-1.29 1.3a1 1 0 0 0 1.41 1.4L22.5 7l-3.71-3.7zM8.4 14.33A4 4 0 0 1 5.17 16H3a1 1 0 1 0 0 2h2.17a6 6 0 0 0 4.85-2.48l.94-1.3-1.24-1.7-1.32 1.81zM17.38 13.3a1 1 0 0 1 1.41 0l3.71 3.7-3.71 3.7a1 1 0 0 1-1.41-1.4L18.67 18H17a6 6 0 0 1-4.86-2.48L8.4 9.67A4 4 0 0 0 5.17 8H3a1 1 0 1 1 0-2h2.17a6 6 0 0 1 4.85 2.48l3.75 5.15A4 4 0 0 0 17 16h1.67l-1.29-1.3a1 1 0 0 1 0-1.4z",
  repeat: "M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z",
  heart: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
  heartOutline: "M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z",
  volume: "M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
  mute: "M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z",
  devices: "M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z",
  queue: "M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18A3 3 0 0 0 16 14a3 3 0 1 0 3 3V8h3V6h-5z",
  library: "M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z",
  search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
  home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
  close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  up: "M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z",
  down: "M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z",
  back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
  addQueue: "M14 10H3v2h11v-2zm0-4H3v2h11V6zm4 8v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM3 16h7v-2H3v2z",
  music: "M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z",
  speaker: "M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 1.99 2 1.99L17 22c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 2c1.1 0 2 .9 2 2s-.9 2-2 2a2 2 0 1 1 0-4zm0 16c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
};

const svg = (name, size = 24) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const fmtTime = (sec) => {
  if (!isFinite(sec) || sec < 0) sec = 0;
  sec = Math.floor(sec);
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
};

const idFromUri = (uri) => (uri ? String(uri).split(":").pop() : "");

// Normalise the different item shapes returned by SpotifyPlus into one row model.
function toRow(raw) {
  if (!raw) return null;
  // TrackSaved / PlaylistTrack / PlayHistory wrap a track, AlbumSaved wraps an album, ShowSaved wraps a show.
  let it = raw.track || raw.item || (raw.added_at && raw.album) || (raw.added_at && raw.show) || raw;
  if (!it || !it.uri) return null;
  const type = it.type || String(it.uri).split(":")[1];
  const artists = (it.artists || []).map((a) => a.name).join(", ");
  let image = it.image_url || it.album?.image_url || it.images?.[0]?.url || it.album?.images?.[0]?.url || "";
  let sub = "";
  if (type === "track") sub = artists;
  else if (type === "album") sub = `Album · ${artists}`;
  else if (type === "artist") sub = "Künstler";
  else if (type === "playlist") sub = `Playlist · ${it.owner?.display_name || ""}`;
  else if (type === "episode") sub = it.show?.name || "Folge";
  else if (type === "show") sub = "Podcast";
  return { uri: it.uri, id: it.id || idFromUri(it.uri), name: it.name, sub, image, type, duration: it.duration_ms };
}

class SpotifyPlayerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._tab = "player";
    this._libTab = "playlists";
    this._detail = null; // { title, sub, image, uri, rows }
    this._panelCache = {};
    this._liked = null;
    this._likedFor = null;
    this._dragging = { seek: false, vol: false };
    this._searchQuery = "";
    this._searchResult = null;
    this._built = false;
  }

  static getStubConfig(hass) {
    const ent = Object.keys(hass?.states || {}).find(
      (e) => e.startsWith("media_player.") && hass.states[e].attributes.sp_user_id !== undefined
    );
    return { entity: ent || "media_player.spotifyplus" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("Bitte eine SpotifyPlus media_player-Entität angeben (entity).");
    this._config = { height: 640, default_tab: "player", layout: "full", compact_height: "10vh", auto_expand: false, ...config };
    this._footer = this._config.layout === "footer";
    if (this._footer && this.isConnected) this._attachScroll();
    else if (!this._footer) this._detachScroll();
    this._tab = this._config.default_tab;
    if (this._built) this._renderPanel();
  }

  getCardSize() {
    if (this._footer) return 3;
    return Math.ceil((this._config?.height || 640) / 50);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this._built) this._build();
    const st = this._state;
    const oldSt = old?.states[this._config.entity];
    if (st !== oldSt) this._updatePlayer();
  }

  get _state() {
    return this._hass?.states[this._config.entity];
  }

  connectedCallback() {
    this._timer = setInterval(() => this._tickProgress(), 500);
    if (this._footer) this._attachScroll();
  }

  disconnectedCallback() {
    clearInterval(this._timer);
    this._detachScroll();
  }

  // ---------- footer: compact <-> expanded on scroll ----------
  _scrollParent() {
    // Walk up through shadow roots to find the element that actually scrolls the dashboard.
    let node = this;
    while (node) {
      node = node.parentElement || node.getRootNode?.().host;
      if (!node || node === document.body || node === document.documentElement) break;
      const oy = getComputedStyle(node).overflowY;
      if ((oy === "auto" || oy === "scroll") && node.scrollHeight > node.clientHeight + 1) return node;
    }
    return null;
  }

  _attachScroll() {
    this._detachScroll();
    this._lastTop = null;
    this._onScroll = (e) => this._handleScroll(e);
    window.addEventListener("scroll", this._onScroll, { passive: true });
    // Already at the very end (e.g. right after collapsing): a further downward swipe/wheel expands.
    this._onWheel = (e) => {
      if (e.deltaY > 0) this._pushDown();
    };
    this._onTouchStart = (e) => (this._touchY = e.touches[0]?.clientY);
    this._onTouchMove = (e) => {
      const y = e.touches[0]?.clientY;
      if (this._touchY != null && y != null && this._touchY - y > 40) {
        this._touchY = null;
        this._pushDown();
      }
    };
    window.addEventListener("wheel", this._onWheel, { passive: true });
    window.addEventListener("touchstart", this._onTouchStart, { passive: true });
    window.addEventListener("touchmove", this._onTouchMove, { passive: true });
    // The scroll container can appear late (dashboard still rendering), so look again shortly.
    const hook = () => {
      const sp = this._scrollParent();
      if (sp && sp !== this._scrollEl) {
        this._scrollEl?.removeEventListener("scroll", this._onScroll);
        this._scrollEl = sp;
        sp.addEventListener("scroll", this._onScroll, { passive: true });
      }
    };
    hook();
    this._hookTimer = setTimeout(hook, 1500);
  }

  _detachScroll() {
    if (this._onScroll) {
      window.removeEventListener("scroll", this._onScroll);
      window.removeEventListener("wheel", this._onWheel);
      window.removeEventListener("touchstart", this._onTouchStart);
      window.removeEventListener("touchmove", this._onTouchMove);
      this._scrollEl?.removeEventListener("scroll", this._onScroll);
    }
    this._scrollEl = null;
    clearTimeout(this._hookTimer);
  }

  _handleScroll(e) {
    const t = e.currentTarget;
    const el = t === window ? document.scrollingElement || document.documentElement : t;
    const top = el.scrollTop;
    const view = t === window ? Math.max(window.innerHeight, el.clientHeight) : el.clientHeight;
    const max = el.scrollHeight - view;
    const delta = this._lastTop == null ? 0 : top - this._lastTop;
    this._lastTop = top;
    if (this._expanded) this._anchorTop = Math.max(this._anchorTop ?? top, top);
    if (Date.now() - (this._modeChangedAt || 0) < 600) return;
    if (!this._expanded) {
      // Expand when the user scrolls down to the very end of the page.
      if (this._config.auto_expand && delta > 0 && max - top < 48) this._setExpanded(true, el);
    } else {
      // Collapse as soon as the user scrolls back up a bit.
      if (this._anchorTop - top > 60) this._setExpanded(false);
    }
  }

  _scrollInfo() {
    const el = this._scrollEl || document.scrollingElement || document.documentElement;
    const view = el === this._scrollEl ? el.clientHeight : Math.max(window.innerHeight, el.clientHeight);
    return { el, atBottom: el.scrollHeight - view - el.scrollTop < 48 };
  }

  _pushDown() {
    if (!this._config.auto_expand || this._expanded || Date.now() - (this._modeChangedAt || 0) < 600) return;
    const { el, atBottom } = this._scrollInfo();
    if (atBottom) this._setExpanded(true, el);
  }

  _setExpanded(v, scrollEl = null) {
    if (!this._footer || this._expanded === v) return;
    this._expanded = v;
    this._modeChangedAt = Date.now();
    this._anchorTop = null;
    if (!v) {
      // Next time it opens, show the player first.
      this._closePicker();
      if (this._tab !== "player" || this._detail) {
        this._tab = "player";
        this._detail = null;
        this._renderPanel();
      }
    }
    this._applyMode();
    if (v) {
      // Bring the whole expanded player into view (it sits at the end of the page).
      const el = scrollEl || this._scrollInfo().el;
      setTimeout(() => {
        this._modeChangedAt = Date.now();
        el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
        setTimeout(() => {
          const r = this.getBoundingClientRect();
          if (r.top < 0 || r.bottom > window.innerHeight + 1) this.scrollIntoView({ block: "end", behavior: "smooth" });
        }, 450);
      }, 360);
    }
  }

  _applyMode() {
    const root = this.shadowRoot.querySelector(".root");
    if (!root) return;
    root.classList.toggle("footer", this._footer);
    root.classList.toggle("compact", this._footer && !this._expanded);
    root.classList.toggle("expanded", this._footer && !!this._expanded);
  }

  // ---------- service helpers ----------
  _call(domain, service, data = {}) {
    return this._hass.callService(domain, service, { entity_id: this._config.entity, ...data });
  }

  _isIdle() {
    const st = this._state;
    if (!st) return true;
    const a = st.attributes;
    if (["off", "idle", "unavailable", "unknown", "standby"].includes(st.state)) return true;
    return !a.source && !a.sp_device_name;
  }

  _playPause() {
    if (this._isIdle()) return this._openPicker();
    return this._call("media_player", "media_play_pause");
  }

  _toggleShuffle() {
    return this._call("media_player", "shuffle_set", { shuffle: !this._state?.attributes.shuffle });
  }

  _cycleRepeat() {
    const cur = this._state?.attributes.repeat || "off";
    return this._call("media_player", "repeat_set", { repeat: { off: "all", all: "one", one: "off" }[cur] || "off" });
  }

  // Last played track (and its context), used for idle display and resuming.
  async _loadLastPlayed(force = false) {
    if (this._lastLoading) return this._lastLoading;
    if (!force && this._last && Date.now() - this._last.at < 300000) return this._last;
    this._lastLoading = (async () => {
      try {
        const res = await this._sp("get_player_recent_tracks", { limit: 1 });
        const h = res?.items?.[0];
        const row = toRow(h);
        this._last = row ? { ...row, context: h?.context?.uri || null, at: Date.now() } : { at: Date.now() };
      } catch (e) {
        this._last = { at: Date.now() };
      }
      this._lastLoading = null;
      this._updatePlayer();
      return this._last;
    })();
    return this._lastLoading;
  }

  // ---------- device picker (play from idle) ----------
  _openPicker() {
    if (this._footer && !this._expanded) this._setExpanded(true);
    const sheet = this.shadowRoot.getElementById("sheet");
    sheet.classList.remove("hidden");
    this._pickerDevices = [...(this._state?.attributes.source_list || [])];
    this._paintPicker();
    this._refreshPicker();
    this._loadLastPlayed();
  }

  _closePicker() {
    this.shadowRoot.getElementById("sheet")?.classList.add("hidden");
  }

  async _refreshPicker() {
    this._pickerLoading = true;
    this._paintPicker();
    const res = await this._safe(() => this._sp("get_spotify_connect_devices", { refresh: true }), "Geräte laden fehlgeschlagen");
    const names = (res?.Items || []).map((d) => d.Name).filter(Boolean);
    this._pickerDevices = [...new Set([...(this._pickerDevices || []), ...names])];
    this._pickerLoading = false;
    this._paintPicker();
  }

  _paintPicker() {
    const list = this.shadowRoot.getElementById("sheet-list");
    if (!list) return;
    const names = this._pickerDevices || [];
    const last = this._last?.name ? `<div class="sheet-last">Startet: <b>${esc(this._last.name)}</b> · ${esc(this._last.sub)}</div>` : "";
    this.shadowRoot.getElementById("sheet-info").innerHTML = last;
    if (!names.length) {
      list.innerHTML = this._pickerLoading
        ? `<div class="loading"><div class="spinner"></div></div>`
        : `<div class="empty-msg">Keine Geräte gefunden. Öffne Spotify auf einem Gerät oder schalte den Lautsprecher ein.</div>`;
      return;
    }
    list.innerHTML =
      names
        .map(
          (n) => `<div class="row device-row" data-src="${esc(n)}"><div class="thumb ph">${svg("speaker", 22)}</div>
          <div class="row-text"><div class="row-title">${esc(n)}</div><div class="row-sub">Spotify Connect</div></div></div>`
        )
        .join("") + (this._pickerLoading ? `<div class="loading small"><div class="spinner"></div></div>` : "");
  }

  async _playOnDevice(name, row) {
    row?.classList.add("busy");
    const last = await this._loadLastPlayed(true);
    const dev = { device_id: name };
    let ok = false;
    if (last?.uri && last.context && !/:collection$/.test(last.context)) {
      ok = await this._safe(
        () => this._spNoResp("player_media_play_context", { context_uri: last.context, offset_uri: last.uri, ...dev }).then(() => true),
        "Fortsetzen im Kontext fehlgeschlagen"
      );
    }
    if (!ok && last?.uri) {
      ok = await this._safe(() => this._spNoResp("player_media_play_tracks", { uris: last.uri, ...dev }).then(() => true), "Abspielen fehlgeschlagen");
    }
    if (!ok) {
      ok = await this._safe(() => this._spNoResp("player_transfer_playback", { device_id: name, play: true }).then(() => true), "Gerätewechsel fehlgeschlagen");
    }
    row?.classList.remove("busy");
    if (ok) {
      this._closePicker();
      this._toast(`Wiedergabe auf ${name}`);
    }
  }

  async _sp(service, data = {}) {
    const res = await this._hass.callWS({
      type: "call_service",
      domain: "spotifyplus",
      service,
      service_data: { entity_id: this._config.entity, ...data },
      return_response: true,
    });
    return res?.response?.result;
  }

  async _spNoResp(service, data = {}) {
    return this._hass.callService("spotifyplus", service, { entity_id: this._config.entity, ...data });
  }

  _toast(msg) {
    const ev = new Event("hass-notification", { bubbles: true, composed: true });
    ev.detail = { message: msg };
    this.dispatchEvent(ev);
  }

  async _safe(fn, errMsg = "Aktion fehlgeschlagen") {
    try {
      return await fn();
    } catch (e) {
      console.error("spotify-player-card", e);
      this._toast(`${errMsg}: ${e?.message || e}`);
      return undefined;
    }
  }

  // ---------- DOM ----------
  _build() {
    this._built = true;
    const h = this._config.height;
    this.shadowRoot.innerHTML = `
      <style>${STYLES}</style>
      <ha-card>
        <div class="root" style="--card-height:${h}px; --compact-height:${this._config.compact_height}">
          <div class="bg" id="bg"></div>
          <div class="compact-view" id="compact">
            <div class="c-top">
              <img id="c-cover" alt="" />
              <div class="c-text">
                <div class="title" id="c-title"></div>
                <div class="artist" id="c-artist"></div>
              </div>
              <button class="icon like" id="c-like" title="Zu Lieblingssongs hinzufügen">${svg("heartOutline", 22)}</button>
            </div>
            <div class="c-controls">
              <button class="icon toggle" id="c-shuffle" title="Zufallswiedergabe">${svg("shuffle", 22)}</button>
              <button class="icon" id="c-prev" title="Zurück">${svg("prev", 26)}</button>
              <button class="playbtn small" id="c-play" title="Wiedergabe">${svg("play", 22)}</button>
              <button class="icon" id="c-next" title="Weiter">${svg("next", 26)}</button>
              <button class="icon toggle" id="c-repeat" title="Wiederholen">${svg("repeat", 22)}<i class="one">1</i></button>
            </div>
            <button class="icon" id="c-expand" title="Player öffnen">${svg("up", 26)}</button>
            <div class="c-progress"><div id="c-progress"></div></div>
          </div>
          <button class="collapse" id="collapse" title="Verkleinern">${svg("down", 28)}</button>
          <div class="panel" id="panel"></div>
          <div class="bar" id="bar">
            <div class="now">
              <img id="mini-cover" alt="" />
              <div class="now-text">
                <div class="title" id="mini-title"></div>
                <div class="artist" id="mini-artist"></div>
              </div>
              <button class="icon like" id="mini-like" title="Zu Lieblingssongs hinzufügen">${svg("heartOutline", 20)}</button>
            </div>
            <div class="mini-controls">
              <button class="icon" id="mini-play" title="Wiedergabe">${svg("play", 22)}</button>
            </div>
            <div class="mini-progress"><div id="mini-progress"></div></div>
          </div>
          <nav class="tabs" id="tabs">
            ${[
              ["player", "home", "Player"],
              ["queue", "queue", "Warteschlange"],
              ["library", "library", "Bibliothek"],
              ["search", "search", "Suche"],
              ["devices", "devices", "Geräte"],
            ]
              .map(([k, i, l]) => `<button data-tab="${k}">${svg(i, 22)}<span>${l}</span></button>`)
              .join("")}
          </nav>
          <div class="sheet hidden" id="sheet">
            <div class="sheet-card">
              <h3>Auf welchem Gerät abspielen?</h3>
              <div id="sheet-info"></div>
              <div class="list" id="sheet-list"></div>
              <div class="sheet-actions">
                <button class="link" id="sheet-refresh">Liste aktualisieren</button>
                <button class="link" id="sheet-cancel">Abbrechen</button>
              </div>
            </div>
          </div>
        </div>
      </ha-card>`;
    const $ = (id) => this.shadowRoot.getElementById(id);
    this._el = { panel: $("panel"), bg: $("bg"), bar: $("bar"), tabs: $("tabs") };
    this._el.tabs.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-tab]");
      if (!b) return;
      this._tab = b.dataset.tab;
      this._detail = null;
      this._renderPanel();
    });
    $("mini-play").addEventListener("click", () => this._playPause());
    $("c-play").addEventListener("click", () => this._playPause());
    $("c-prev").addEventListener("click", () => this._call("media_player", "media_previous_track"));
    $("c-next").addEventListener("click", () => this._call("media_player", "media_next_track"));
    $("c-shuffle").addEventListener("click", () => this._toggleShuffle());
    $("c-repeat").addEventListener("click", () => this._cycleRepeat());
    $("c-like").addEventListener("click", () => this._toggleLike());
    $("c-expand").addEventListener("click", () => this._setExpanded(true));
    $("compact").querySelector(".c-top").addEventListener("click", (e) => {
      if (!e.target.closest("button")) this._setExpanded(true);
    });
    $("collapse").addEventListener("click", () => this._setExpanded(false));
    $("sheet-cancel").addEventListener("click", () => this._closePicker());
    $("sheet-refresh").addEventListener("click", () => this._refreshPicker());
    $("sheet").addEventListener("click", (e) => {
      if (e.target.id === "sheet") return this._closePicker();
      const row = e.target.closest(".row[data-src]");
      if (row) this._playOnDevice(row.dataset.src, row);
    });
    $("mini-like").addEventListener("click", () => this._toggleLike());
    this._el.bar.querySelector(".now").addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      this._tab = "player";
      this._detail = null;
      this._renderPanel();
    });
    this._applyMode();
    this._renderPanel();
  }

  _renderPanel() {
    if (!this._built) return;
    this._el.tabs.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.tab === this._tab));
    this._el.bar.classList.toggle("hidden", this._tab === "player");
    const p = this._el.panel;
    p.scrollTop = 0;
    if (this._tab === "player") this._renderPlayer(p);
    else if (this._tab === "queue") this._renderQueue(p);
    else if (this._tab === "library") this._renderLibrary(p);
    else if (this._tab === "search") this._renderSearch(p);
    else if (this._tab === "devices") this._renderDevices(p);
    this._updatePlayer();
  }

  // ---------- Player view ----------
  _renderPlayer(p) {
    p.innerHTML = `
      <div class="player">
        <div class="ctx" id="ctx"></div>
        <img class="cover" id="cover" alt="" />
        <div class="meta">
          <div class="meta-text">
            <div class="title big" id="title"></div>
            <div class="artist" id="artist"></div>
          </div>
          <button class="icon like" id="like" title="Zu Lieblingssongs hinzufügen">${svg("heartOutline", 26)}</button>
        </div>
        <div class="seek">
          <input type="range" id="seek" min="0" max="100" step="1" value="0" />
          <div class="times"><span id="pos">0:00</span><span id="dur">0:00</span></div>
        </div>
        <div class="controls">
          <button class="icon toggle" id="shuffle" title="Zufallswiedergabe">${svg("shuffle", 24)}</button>
          <button class="icon" id="prev" title="Zurück">${svg("prev", 30)}</button>
          <button class="playbtn" id="play" title="Wiedergabe">${svg("play", 30)}</button>
          <button class="icon" id="next" title="Weiter">${svg("next", 30)}</button>
          <button class="icon toggle" id="repeat" title="Wiederholen">${svg("repeat", 24)}<i class="one">1</i></button>
        </div>
        <div class="bottom">
          <button class="icon device" id="device" title="Gerät wählen">${svg("speaker", 18)}<span id="devname"></span></button>
          <div class="volume">
            <button class="icon" id="mute" title="Stumm">${svg("volume", 20)}</button>
            <input type="range" id="vol" min="0" max="100" step="1" value="50" />
          </div>
        </div>
      </div>`;
    const $ = (id) => p.querySelector("#" + id);
    $("play").addEventListener("click", () => this._playPause());
    $("prev").addEventListener("click", () => this._call("media_player", "media_previous_track"));
    $("next").addEventListener("click", () => this._call("media_player", "media_next_track"));
    $("shuffle").addEventListener("click", () => this._toggleShuffle());
    $("repeat").addEventListener("click", () => this._cycleRepeat());
    $("like").addEventListener("click", () => this._toggleLike());
    $("device").addEventListener("click", () => {
      this._tab = "devices";
      this._renderPanel();
    });
    $("mute").addEventListener("click", () =>
      this._call("media_player", "volume_mute", { is_volume_muted: !this._state?.attributes.is_volume_muted })
    );
    const seek = $("seek");
    seek.addEventListener("input", () => {
      this._dragging.seek = true;
      p.querySelector("#pos").textContent = fmtTime(Number(seek.value));
      this._paintRange(seek);
    });
    seek.addEventListener("change", () => {
      this._dragging.seek = false;
      this._call("media_player", "media_seek", { seek_position: Number(seek.value) });
    });
    const vol = $("vol");
    vol.addEventListener("input", () => {
      this._dragging.vol = true;
      this._paintRange(vol);
    });
    vol.addEventListener("change", () => {
      this._dragging.vol = false;
      this._call("media_player", "volume_set", { volume_level: Number(vol.value) / 100 });
    });
  }

  _paintRange(r) {
    const max = Number(r.max) || 1;
    const pct = Math.min(100, Math.max(0, (Number(r.value) / max) * 100));
    r.style.setProperty("--pct", pct + "%");
  }

  _position() {
    const a = this._state?.attributes || {};
    let pos = Number(a.media_position || 0);
    if (this._state?.state === "playing" && a.media_position_updated_at) {
      pos += (Date.now() - new Date(a.media_position_updated_at).getTime()) / 1000;
    }
    const dur = Number(a.media_duration || 0);
    return { pos: dur ? Math.min(pos, dur) : pos, dur };
  }

  _tickProgress() {
    if (!this._built || !this._state) return;
    const { pos, dur } = this._position();
    const root = this.shadowRoot;
    const mini = root.getElementById("mini-progress");
    const pct = dur ? (pos / dur) * 100 + "%" : "0";
    if (mini) mini.style.width = pct;
    const cp = root.getElementById("c-progress");
    if (cp) cp.style.width = pct;
    if (this._tab !== "player" || this._dragging.seek) return;
    const seek = root.getElementById("seek");
    if (!seek) return;
    seek.max = Math.max(1, Math.floor(dur));
    seek.value = Math.floor(pos);
    this._paintRange(seek);
    root.getElementById("pos").textContent = fmtTime(pos);
    root.getElementById("dur").textContent = fmtTime(dur);
  }

  _imageUrl() {
    const a = this._state?.attributes || {};
    if (a.entity_picture) return this._hass.hassUrl ? this._hass.hassUrl(a.entity_picture) : a.entity_picture;
    if (a.sp_nowplaying_image_url && a.sp_nowplaying_image_url !== "unknown") return a.sp_nowplaying_image_url;
    return "";
  }

  _updatePlayer() {
    if (!this._built) return;
    const st = this._state;
    const root = this.shadowRoot;
    const set = (id, fn) => {
      const el = root.getElementById(id);
      if (el) fn(el);
    };
    if (!st) {
      set("title", (e) => (e.textContent = `Entität ${this._config.entity} nicht gefunden`));
      set("mini-title", (e) => (e.textContent = `Entität ${this._config.entity} nicht gefunden`));
      return;
    }
    const a = st.attributes;
    const playing = st.state === "playing";
    const idle = this._isIdle() && !a.media_title;
    if (idle) this._loadLastPlayed();
    const last = idle && this._last?.name ? this._last : null;
    const title = idle ? (last ? last.name : "Nichts wird abgespielt") : a.media_title || "";
    const artist = idle ? (last ? `Zuletzt gehört · ${last.sub}` : "Tippe auf Play und wähle ein Gerät") : a.media_artist || "";
    const img = idle ? last?.image || "" : this._imageUrl();
    this.shadowRoot.querySelector(".root")?.classList.toggle("is-idle", idle);

    set("bg", (e) => (e.style.backgroundImage = img ? `url("${img}")` : "none"));
    for (const [c, t, ar] of [["cover", "title", "artist"], ["mini-cover", "mini-title", "mini-artist"], ["c-cover", "c-title", "c-artist"]]) {
      set(c, (e) => {
        if (img && e.getAttribute("src") !== img) e.src = img;
        e.classList.toggle("empty", !img);
        if (!img) e.removeAttribute("src");
      });
      set(t, (e) => (e.textContent = title));
      set(ar, (e) => (e.textContent = artist));
    }
    set("ctx", (e) => {
      const pl = a.sp_playlist_name;
      e.innerHTML = idle ? `<span>Zuletzt gehört</span>` : pl && pl !== "unknown" ? `<span>Wiedergabe von Playlist</span><b>${esc(pl)}</b>` : `<span>${esc(a.app_name || "Spotify")}</span>`;
    });
    set("play", (e) => (e.innerHTML = svg(playing ? "pause" : "play", 30)));
    set("mini-play", (e) => (e.innerHTML = svg(playing ? "pause" : "play", 22)));
    set("c-play", (e) => (e.innerHTML = svg(playing ? "pause" : "play", 22)));
    for (const id of ["shuffle", "c-shuffle"]) set(id, (e) => e.classList.toggle("on", !!a.shuffle));
    for (const id of ["repeat", "c-repeat"])
      set(id, (e) => {
        e.classList.toggle("on", !!a.repeat && a.repeat !== "off");
        e.classList.toggle("is-one", a.repeat === "one");
      });
    set("devname", (e) => (e.textContent = a.source || a.sp_device_name || "Kein Gerät aktiv"));
    set("device", (e) => e.classList.toggle("on", !!a.source));
    set("mute", (e) => (e.innerHTML = svg(a.is_volume_muted ? "mute" : "volume", 20)));
    if (!this._dragging.vol) {
      set("vol", (e) => {
        e.value = Math.round((a.volume_level ?? 0) * 100);
        this._paintRange(e);
      });
    }
    this._tickProgress();

    // Like status (re-check when the track changes)
    const track = a.media_content_id || a.sp_track_uri_origin;
    if (!idle && track && track !== this._likedFor && a.sp_item_type !== "podcast") {
      this._likedFor = track;
      this._liked = null;
      this._sp("check_track_favorites", { ids: idFromUri(track) })
        .then((r) => {
          if (this._likedFor !== track) return;
          const vals = Object.values(r || {});
          this._liked = vals.length ? !!vals[0] : null;
          this._paintLike();
        })
        .catch(() => {});
    }
    this._paintLike();

    if (this._tab === "devices") this._paintDevices();
    if (this._tab === "queue" && this._queueFor !== track) {
      this._queueFor = track;
      this._loadQueue();
    }
  }

  _paintLike() {
    for (const [id, size] of [["like", 26], ["mini-like", 20], ["c-like", 22]]) {
      const el = this.shadowRoot.getElementById(id);
      if (!el) continue;
      el.innerHTML = svg(this._liked ? "heart" : "heartOutline", size);
      el.classList.toggle("on", !!this._liked);
      el.title = this._liked ? "Aus Lieblingssongs entfernen" : "Zu Lieblingssongs hinzufügen";
    }
  }

  async _toggleLike() {
    const a = this._state?.attributes || {};
    const uri = a.media_content_id || a.sp_track_uri_origin;
    if (!uri) return;
    const id = idFromUri(uri);
    const want = !this._liked;
    this._liked = want;
    this._paintLike();
    await this._safe(
      () => this._spNoResp(want ? "save_track_favorites" : "remove_track_favorites", { ids: id }),
      "Liken fehlgeschlagen"
    );
    this._toast(want ? "Zu Lieblingssongs hinzugefügt" : "Aus Lieblingssongs entfernt");
    delete this._panelCache["lib:tracks"];
  }

  // ---------- generic list rendering ----------
  _rowsHtml(rows, opts = {}) {
    if (!rows.length) return `<div class="empty-msg">${esc(opts.empty || "Keine Einträge")}</div>`;
    return rows
      .map((r, i) => {
        const round = r.type === "artist" ? " round" : "";
        const img = r.image
          ? `<img class="thumb${round}" src="${esc(r.image)}" alt="" loading="lazy" />`
          : `<div class="thumb ph${round}">${svg("music", 20)}</div>`;
        const num = opts.numbered ? `<div class="num">${i + 1}</div>` : "";
        const dur = r.duration ? `<div class="dur">${fmtTime(r.duration / 1000)}</div>` : "";
        const add =
          r.type === "track" || r.type === "episode"
            ? `<button class="icon small" data-act="queue" data-i="${i}" title="Zur Warteschlange hinzufügen">${svg("addQueue", 20)}</button>`
            : "";
        const playing = this._state?.attributes.media_content_id === r.uri ? " playing" : "";
        return `<div class="row${playing}" data-i="${i}">${num}${opts.noThumb ? "" : img}
          <div class="row-text"><div class="row-title">${esc(r.name)}</div><div class="row-sub">${esc(r.sub)}</div></div>
          ${dur}${add}</div>`;
      })
      .join("");
  }

  _bindRows(container, rows, onClick) {
    container.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-act]");
      if (btn) {
        e.stopPropagation();
        const r = rows[Number(btn.dataset.i)];
        if (btn.dataset.act === "queue") this._addToQueue(r);
        return;
      }
      const row = e.target.closest(".row[data-i]");
      if (row) onClick(rows[Number(row.dataset.i)], Number(row.dataset.i));
    });
  }

  async _addToQueue(r) {
    await this._safe(() => this._spNoResp("add_player_queue_items", { uris: r.uri }), "Hinzufügen fehlgeschlagen");
    this._toast(`„${r.name}“ zur Warteschlange hinzugefügt`);
    delete this._panelCache.queue;
  }

  async _playItem(r, context = null) {
    if (r.type === "track" || r.type === "episode") {
      if (context) {
        return this._safe(() => this._spNoResp("player_media_play_context", { context_uri: context, offset_uri: r.uri }));
      }
      return this._safe(() => this._spNoResp("player_media_play_tracks", { uris: r.uri }));
    }
    return this._safe(() => this._spNoResp("player_media_play_context", { context_uri: r.uri }));
  }

  _loading(p) {
    p.innerHTML = `<div class="loading"><div class="spinner"></div></div>`;
  }

  // ---------- Queue ----------
  _renderQueue(p) {
    p.innerHTML = `<h2>Warteschlange</h2><div id="queue-body"></div>`;
    this._queueFor = this._state?.attributes.media_content_id;
    this._loadQueue();
  }

  async _loadQueue() {
    const body = this.shadowRoot.getElementById("queue-body");
    if (!body) return;
    if (!this._panelCache.queue) this._loading(body);
    const res = await this._safe(() => this._sp("get_player_queue_info"), "Warteschlange laden fehlgeschlagen");
    if (!res || this._tab !== "queue") return;
    this._panelCache.queue = res;
    const now = toRow(res.currently_playing);
    const next = (res.queue || []).map(toRow).filter(Boolean);
    const b = this.shadowRoot.getElementById("queue-body");
    if (!b) return;
    b.innerHTML = `
      <h3>Aktueller Titel</h3><div class="list" id="q-now">${now ? this._rowsHtml([now]) : '<div class="empty-msg">Nichts wird abgespielt</div>'}</div>
      <h3>Als Nächstes</h3><div class="list" id="q-next">${this._rowsHtml(next, { empty: "Die Warteschlange ist leer" })}</div>`;
    this._bindRows(b.querySelector("#q-next"), next, async (r, i) => {
      // Skip forward to the selected queue entry.
      for (let k = 0; k <= i; k++) await this._call("media_player", "media_next_track");
    });
  }

  // ---------- Library ----------
  _renderLibrary(p) {
    if (this._detail) return this._renderDetail(p);
    const chips = [
      ["playlists", "Playlists"],
      ["tracks", "Lieblingssongs"],
      ["albums", "Alben"],
      ["artists", "Künstler"],
      ["recent", "Zuletzt gehört"],
      ["shows", "Podcasts"],
    ];
    p.innerHTML = `<h2>Deine Bibliothek</h2>
      <div class="chips">${chips
        .map(([k, l]) => `<button class="chip${k === this._libTab ? " active" : ""}" data-k="${k}">${l}</button>`)
        .join("")}</div>
      <input class="filter" id="lib-filter" placeholder="In Bibliothek filtern" />
      <div id="lib-body" class="list"></div>`;
    p.querySelector(".chips").addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      this._libTab = b.dataset.k;
      this._renderPanel();
    });
    p.querySelector("#lib-filter").addEventListener("input", (e) => this._filterLib(e.target.value));
    this._loadLibrary();
  }

  async _loadLibrary() {
    const key = "lib:" + this._libTab;
    const body = this.shadowRoot.getElementById("lib-body");
    let rows = this._panelCache[key];
    if (!rows) {
      this._loading(body);
      const tab = this._libTab;
      const map = {
        playlists: ["get_playlist_favorites", { limit_total: 200 }],
        tracks: ["get_track_favorites", { limit_total: 200 }],
        albums: ["get_album_favorites", { limit_total: 200 }],
        artists: ["get_artists_followed", { limit_total: 200 }],
        recent: ["get_player_recent_tracks", { limit: 50 }],
        shows: ["get_show_favorites", { limit_total: 100 }],
      };
      const [svc, data] = map[tab];
      const res = await this._safe(() => this._sp(svc, data), "Bibliothek laden fehlgeschlagen");
      if (this._libTab !== tab || this._tab !== "library") return;
      rows = (res?.items || []).map(toRow).filter(Boolean);
      if (tab === "tracks") {
        rows.unshift({ uri: "__liked__", name: "Alle Lieblingssongs abspielen", sub: `${rows.length} Songs`, type: "liked", image: "" });
      }
      this._panelCache[key] = rows;
    }
    this._libRows = rows;
    this._filterLib(this.shadowRoot.getElementById("lib-filter")?.value || "");
  }

  _filterLib(q) {
    const body = this.shadowRoot.getElementById("lib-body");
    if (!body || !this._libRows) return;
    q = q.trim().toLowerCase();
    const rows = q ? this._libRows.filter((r) => `${r.name} ${r.sub}`.toLowerCase().includes(q)) : this._libRows;
    body.innerHTML = this._rowsHtml(rows);
    const fresh = body.cloneNode(true); // drop old listeners
    body.replaceWith(fresh);
    this._bindRows(fresh, rows, (r) => this._openItem(r));
  }

  async _openItem(r) {
    if (r.type === "liked") return this._safe(() => this._spNoResp("player_media_play_track_favorites", { shuffle: true }));
    if (r.type === "track" || r.type === "episode") return this._playItem(r);
    this._detail = { title: r.name, sub: r.sub, image: r.image, uri: r.uri, type: r.type, rows: null };
    this._renderPanel();
    let rows = [];
    if (r.type === "playlist") {
      const res = await this._safe(() => this._sp("get_playlist_items", { playlist_id: r.id, limit_total: 300 }));
      rows = (res?.items || []).map(toRow).filter(Boolean);
    } else if (r.type === "album") {
      const res = await this._safe(() => this._sp("get_album_tracks", { album_id: r.id, limit_total: 200 }));
      rows = (res?.items || []).map(toRow).filter(Boolean).map((x) => ({ ...x, image: x.image || r.image }));
    } else if (r.type === "artist") {
      const res = await this._safe(() => this._sp("get_artist_top_tracks", { artist_id: r.id }));
      rows = (Array.isArray(res) ? res : res?.items || []).map(toRow).filter(Boolean);
    } else if (r.type === "show") {
      const res = await this._safe(() => this._sp("get_show_episodes", { show_id: r.id, limit_total: 50 }));
      rows = (res?.items || []).map(toRow).filter(Boolean).map((x) => ({ ...x, image: x.image || r.image }));
    }
    if (!this._detail || this._detail.uri !== r.uri) return;
    this._detail.rows = rows;
    this._renderPanel();
  }

  _renderDetail(p) {
    const d = this._detail;
    const kind = { playlist: "Playlist", album: "Album", artist: "Künstler", show: "Podcast" }[d.type] || "";
    p.innerHTML = `
      <button class="back" id="back">${svg("back", 22)}<span>Zurück</span></button>
      <div class="detail-head">
        ${d.image ? `<img class="detail-cover${d.type === "artist" ? " round" : ""}" src="${esc(d.image)}" alt="" />` : ""}
        <div><div class="kind">${kind}</div><h2>${esc(d.title)}</h2><div class="row-sub">${esc(d.sub)}</div></div>
      </div>
      <div class="detail-actions">
        <button class="playbtn" id="d-play" title="Abspielen">${svg("play", 28)}</button>
        <button class="icon toggle" id="d-shuffle" title="Zufällig abspielen">${svg("shuffle", 26)}</button>
      </div>
      <div class="list" id="d-list"></div>`;
    p.querySelector("#back").addEventListener("click", () => {
      this._detail = null;
      this._renderPanel();
    });
    p.querySelector("#d-play").addEventListener("click", () =>
      this._safe(() => this._spNoResp("player_media_play_context", { context_uri: d.uri }))
    );
    p.querySelector("#d-shuffle").addEventListener("click", () =>
      this._safe(() => this._spNoResp("player_media_play_context", { context_uri: d.uri, shuffle: true }))
    );
    const list = p.querySelector("#d-list");
    if (!d.rows) return this._loading(list);
    list.innerHTML = this._rowsHtml(d.rows, { numbered: d.type === "album" || d.type === "artist" });
    const ctx = d.type === "artist" ? null : d.uri;
    this._bindRows(list, d.rows, (r) => (d.type === "artist" ? this._playItem(r) : this._playItem(r, ctx)));
  }

  // ---------- Search ----------
  _renderSearch(p) {
    if (this._detail) return this._renderDetail(p);
    p.innerHTML = `<h2>Suche</h2>
      <form id="sform" class="sform"><input class="filter big" id="q" type="search" autocomplete="off" placeholder="Was möchtest du hören?" value="${esc(this._searchQuery)}" />
      <button type="button" class="clear${this._searchQuery ? "" : " hidden"}" id="qclear" title="Suche leeren">${svg("close", 22)}</button></form>
      <div id="s-body"></div>`;
    const q = p.querySelector("#q");
    p.querySelector("#sform").addEventListener("submit", (e) => {
      e.preventDefault();
      q.blur();
      this._doSearch(q.value);
    });
    const clear = p.querySelector("#qclear");
    clear.addEventListener("click", () => {
      clearTimeout(t);
      q.value = "";
      clear.classList.add("hidden");
      this._doSearch("");
      q.focus();
    });
    let t;
    q.addEventListener("input", () => {
      clear.classList.toggle("hidden", !q.value);
      clearTimeout(t);
      t = setTimeout(() => this._doSearch(q.value), 600);
    });
    if (this._searchResult) this._paintSearch();
    else setTimeout(() => q.focus(), 50);
  }

  async _doSearch(query) {
    query = query.trim();
    this._searchQuery = query;
    const body = this.shadowRoot.getElementById("s-body");
    if (!query) {
      this._searchResult = null;
      if (body) body.innerHTML = "";
      return;
    }
    this._loading(body);
    const res = await this._safe(
      () => this._sp("search_all", { criteria: query, criteria_type: "track,artist,album,playlist,show", limit_total: 10 }),
      "Suche fehlgeschlagen"
    );
    if (this._searchQuery !== query) return;
    this._searchResult = res || {};
    this._paintSearch();
  }

  _paintSearch() {
    const body = this.shadowRoot.getElementById("s-body");
    if (!body) return;
    const r = this._searchResult;
    const sec = (k) => (r?.[k]?.items || []).map(toRow).filter(Boolean);
    const groups = [
      ["tracks", "Songs"],
      ["artists", "Künstler"],
      ["albums", "Alben"],
      ["playlists", "Playlists"],
      ["shows", "Podcasts"],
    ]
      .map(([k, l]) => [l, sec(k)])
      .filter(([, rows]) => rows.length);
    if (!groups.length) {
      body.innerHTML = `<div class="empty-msg">Keine Ergebnisse für „${esc(this._searchQuery)}“</div>`;
      return;
    }
    body.innerHTML = groups.map(([l], gi) => `<h3>${l}</h3><div class="list" data-g="${gi}"></div>`).join("");
    groups.forEach(([, rows], gi) => {
      const list = body.querySelector(`[data-g="${gi}"]`);
      list.innerHTML = this._rowsHtml(rows);
      this._bindRows(list, rows, (row) => this._openItem(row));
    });
  }

  // ---------- Devices ----------
  _renderDevices(p) {
    p.innerHTML = `<h2>Mit einem Gerät verbinden</h2>
      <div class="list" id="dev-list"></div>
      <button class="link" id="dev-refresh">Geräteliste aktualisieren</button>`;
    p.querySelector("#dev-refresh").addEventListener("click", async () => {
      const list = this.shadowRoot.getElementById("dev-list");
      this._loading(list);
      const res = await this._safe(() => this._sp("get_spotify_connect_devices", { refresh: true }));
      this._extraDevices = (res?.Items || []).map((d) => d.Name).filter(Boolean);
      this._paintDevices();
    });
    p.querySelector("#dev-list").addEventListener("click", async (e) => {
      const row = e.target.closest(".row[data-src]");
      if (!row) return;
      const src = row.dataset.src;
      if (src === this._state?.attributes.source) return;
      row.classList.add("busy");
      await this._safe(() => this._call("media_player", "select_source", { source: src }), "Gerätewechsel fehlgeschlagen");
    });
    this._paintDevices();
  }

  _paintDevices() {
    const list = this.shadowRoot.getElementById("dev-list");
    if (!list) return;
    const a = this._state?.attributes || {};
    const names = [...new Set([...(a.source_list || []), ...(this._extraDevices || [])])];
    if (!names.length) {
      list.innerHTML = `<div class="empty-msg">Keine Spotify-Connect-Geräte gefunden. Öffne Spotify auf einem Gerät und aktualisiere die Liste.</div>`;
      return;
    }
    list.innerHTML = names
      .map((n) => {
        const active = n === a.source;
        return `<div class="row device-row${active ? " active" : ""}" data-src="${esc(n)}">
          <div class="thumb ph">${svg(active ? "volume" : "speaker", 22)}</div>
          <div class="row-text"><div class="row-title">${esc(n)}</div>
          <div class="row-sub">${active ? "Aktuelles Gerät" : "Spotify Connect"}</div></div></div>`;
      })
      .join("");
  }
}

const STYLES = `
:host { --sp-green: #1ed760; --sp-bg: #121212; --sp-elev: #242424; --sp-text: #fff; --sp-sub: #b3b3b3; }
ha-card { display: block; overflow: hidden; background: var(--sp-bg); color: var(--sp-text); border-radius: var(--ha-card-border-radius, 12px); }
.root { position: relative; height: var(--card-height); display: flex; flex-direction: column; transition: height .35s cubic-bezier(.2,.8,.2,1); font-family: "Circular", "Helvetica Neue", Helvetica, Arial, sans-serif; }
.bg { position: absolute; inset: 0; background-size: cover; background-position: center; filter: blur(60px) saturate(1.4) brightness(.45); transform: scale(1.4); opacity: .9; pointer-events: none; }
.bg::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(18,18,18,.2), #121212 85%); }
.panel { position: relative; flex: 1; overflow-y: auto; padding: 16px 16px 8px; scrollbar-width: thin; scrollbar-color: #555 transparent; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; padding: 0; }
svg { fill: currentColor; display: block; }
.icon { color: var(--sp-sub); display: inline-flex; align-items: center; justify-content: center; position: relative; padding: 6px; border-radius: 50%; transition: color .15s, transform .1s; }
.icon:hover { color: #fff; }
.icon:active { transform: scale(.92); }
.icon.on, .like.on { color: var(--sp-green); }
.toggle.on::after { content: ""; position: absolute; bottom: -2px; left: 50%; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: var(--sp-green); }
.toggle .one { display: none; position: absolute; top: 2px; right: 0; font-style: normal; font-size: 9px; font-weight: 700; background: var(--sp-green); color: #000; border-radius: 50%; width: 12px; height: 12px; line-height: 12px; text-align: center; }
.toggle.is-one .one { display: block; }
.playbtn { width: 56px; height: 56px; border-radius: 50%; background: #fff; color: #000; display: inline-flex; align-items: center; justify-content: center; transition: transform .1s; flex: none; }
.playbtn:hover { transform: scale(1.05); }
.playbtn:active { transform: scale(.95); }
.title { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.title.big { font-size: 22px; }
.artist { color: var(--sp-sub); font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; }
/* player */
.player { display: flex; flex-direction: column; height: 100%; min-height: 0; gap: 14px; }
.ctx { text-align: center; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--sp-sub); display: flex; flex-direction: column; gap: 2px; }
.ctx b { color: #fff; text-transform: none; letter-spacing: 0; font-size: 13px; }
.cover { flex: 1 1 auto; min-height: 120px; max-height: 360px; width: 100%; object-fit: contain; border-radius: 8px; filter: drop-shadow(0 8px 24px rgba(0,0,0,.5)); }
.cover.empty, #mini-cover.empty { visibility: hidden; }
.meta { display: flex; align-items: center; gap: 12px; }
.meta-text { flex: 1; min-width: 0; }
input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 4px; border-radius: 2px; background: linear-gradient(to right, #fff var(--pct, 0%), rgba(255,255,255,.3) var(--pct, 0%)); outline: none; margin: 8px 0; cursor: pointer; }
input[type=range]:hover { background: linear-gradient(to right, var(--sp-green) var(--pct, 0%), rgba(255,255,255,.3) var(--pct, 0%)); }
input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 12px; height: 12px; border-radius: 50%; background: #fff; opacity: 0; transition: opacity .15s; }
input[type=range]:hover::-webkit-slider-thumb, input[type=range]:active::-webkit-slider-thumb { opacity: 1; }
input[type=range]::-moz-range-thumb { width: 12px; height: 12px; border: 0; border-radius: 50%; background: #fff; }
.times { display: flex; justify-content: space-between; font-size: 11px; color: var(--sp-sub); font-variant-numeric: tabular-nums; }
.controls { display: flex; align-items: center; justify-content: space-between; padding: 0 4px; }
.controls .icon:not(.toggle) { color: #fff; }
.bottom { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.device { border-radius: 16px; gap: 6px; font-size: 12px; padding: 6px 8px; max-width: 55%; }
.device span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.volume { display: flex; align-items: center; gap: 4px; width: 42%; max-width: 180px; }
/* mini bar */
.bar { position: relative; margin: 0 8px; background: rgba(40,40,40,.92); border-radius: 8px; display: flex; align-items: center; padding: 6px 8px; gap: 8px; backdrop-filter: blur(10px); }
.bar.hidden { display: none; }
.now { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; cursor: pointer; }
#mini-cover { width: 40px; height: 40px; border-radius: 4px; object-fit: cover; flex: none; }
.now-text { flex: 1; min-width: 0; font-size: 13px; }
.now-text .artist { font-size: 12px; }
#mini-play { color: #fff; }
.mini-progress { position: absolute; left: 8px; right: 8px; bottom: 0; height: 2px; background: rgba(255,255,255,.2); border-radius: 1px; overflow: hidden; }
.mini-progress div { height: 100%; width: 0; background: #fff; }
/* tabs */
.tabs { position: relative; display: flex; justify-content: space-around; padding: 8px 4px 10px; background: linear-gradient(180deg, rgba(18,18,18,.6), #000 60%); }
.tabs button { display: flex; flex-direction: column; align-items: center; gap: 3px; font-size: 10px; color: var(--sp-sub); flex: 1; padding: 4px 0; }
.tabs button.active { color: #fff; }
/* lists */
h2 { font-size: 22px; margin: 4px 0 14px; }
h3 { font-size: 16px; margin: 18px 0 6px; }
.list { display: flex; flex-direction: column; }
.row { display: flex; align-items: center; gap: 12px; padding: 6px 8px; margin: 0 -8px; border-radius: 6px; cursor: pointer; min-height: 48px; }
.row:hover { background: rgba(255,255,255,.08); }
.row.playing .row-title { color: var(--sp-green); }
.row.busy { opacity: .5; }
.thumb { width: 48px; height: 48px; border-radius: 4px; object-fit: cover; flex: none; background: #333; }
.thumb.round { border-radius: 50%; }
.thumb.ph { display: flex; align-items: center; justify-content: center; color: var(--sp-sub); }
.row-text { flex: 1; min-width: 0; }
.row-title { font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.row-sub { font-size: 13px; color: var(--sp-sub); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; }
.num { width: 20px; text-align: right; color: var(--sp-sub); font-variant-numeric: tabular-nums; }
.dur { font-size: 13px; color: var(--sp-sub); font-variant-numeric: tabular-nums; }
.icon.small { padding: 4px; }
.device-row.active .row-title, .device-row.active .thumb { color: var(--sp-green); }
.chips { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; margin-bottom: 10px; scrollbar-width: none; }
.chip { white-space: nowrap; background: rgba(255,255,255,.1); border-radius: 16px; padding: 6px 12px; font-size: 13px; }
.chip.active { background: var(--sp-green); color: #000; }
.filter { width: 100%; box-sizing: border-box; background: rgba(255,255,255,.1); color: #fff; border: 0; border-radius: 4px; padding: 8px 12px; font: inherit; font-size: 14px; margin-bottom: 8px; outline: none; }
.filter.big { background: #fff; color: #000; font-size: 16px; padding: 12px 14px; border-radius: 6px; }
.empty-msg { color: var(--sp-sub); padding: 16px 0; font-size: 14px; }
.back { display: flex; align-items: center; gap: 6px; color: var(--sp-sub); margin-bottom: 10px; font-size: 14px; }
.back:hover { color: #fff; }
.detail-head { display: flex; gap: 16px; align-items: flex-end; }
.detail-head h2 { margin: 4px 0; }
.detail-cover { width: 120px; height: 120px; object-fit: cover; border-radius: 4px; box-shadow: 0 8px 24px rgba(0,0,0,.5); flex: none; }
.detail-cover.round { border-radius: 50%; }
.kind { font-size: 12px; color: var(--sp-sub); }
.detail-actions { display: flex; align-items: center; gap: 16px; margin: 16px 0 8px; }
.detail-actions .playbtn { background: var(--sp-green); }
.link { color: var(--sp-sub); font-size: 13px; text-decoration: underline; margin-top: 12px; }
.loading { display: flex; justify-content: center; padding: 32px 0; }
.spinner { width: 28px; height: 28px; border: 3px solid rgba(255,255,255,.2); border-top-color: var(--sp-green); border-radius: 50%; animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
/* footer layout */
.compact-view, .collapse { display: none; }
.root.footer.expanded { height: min(var(--card-height), calc(100dvh - 72px)); }
.root.footer.compact { height: var(--compact-height); min-height: 64px; max-height: 130px; }
.root.compact > .panel, .root.compact > .bar, .root.compact > .tabs { display: none; }
.root.compact .compact-view { position: relative; display: flex; align-items: center; gap: 4px; height: 100%; box-sizing: border-box; padding: 6px 6px 8px 10px; }
.compact-view .c-top { flex: 1; }
.compact-view #c-shuffle, .compact-view #c-repeat { display: none; }
@media (min-width: 520px) { .compact-view #c-shuffle, .compact-view #c-repeat { display: inline-flex; } }
.compact-view .c-controls { gap: 2px; }
.compact-view .playbtn.small { width: 38px; height: 38px; }
.root.compact .bg { filter: blur(18px) saturate(1.3) brightness(.55); transform: scale(1.2); }
.root.compact .bg::after { background: linear-gradient(180deg, rgba(0,0,0,.15), rgba(0,0,0,.55)); }
.c-top { display: flex; align-items: center; gap: 10px; cursor: pointer; min-width: 0; }
#c-cover { width: 44px; height: 44px; border-radius: 4px; object-fit: cover; flex: none; box-shadow: 0 4px 12px rgba(0,0,0,.4); }
#c-cover.empty { visibility: hidden; }
.c-text { flex: 1; min-width: 0; font-size: 14px; }
.c-text .artist { font-size: 12px; color: rgba(255,255,255,.75); }
#c-expand { color: #fff; padding: 4px; }
.c-controls { display: flex; align-items: center; }
.c-controls .icon:not(.toggle) { color: #fff; }
.sform { position: relative; }
.sform .filter.big { padding-right: 44px; }
.sform input::-webkit-search-cancel-button { -webkit-appearance: none; display: none; }
.clear { position: absolute; right: 6px; top: 6px; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; color: #000; border-radius: 50%; }
.clear.hidden { display: none; }
.c-progress { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgba(255,255,255,.2); }
.c-progress div { height: 100%; width: 0; background: #fff; }
.root.expanded .collapse { display: flex; position: absolute; top: 4px; right: 6px; z-index: 3; color: #fff; background: rgba(0,0,0,.3); border-radius: 50%; padding: 4px; }
/* device picker sheet */
.sheet { position: absolute; inset: 0; z-index: 5; background: rgba(0,0,0,.6); display: flex; align-items: flex-end; }
.sheet.hidden { display: none; }
.sheet-card { width: 100%; max-height: 80%; overflow-y: auto; background: #282828; border-radius: 12px 12px 0 0; padding: 16px 16px 12px; box-sizing: border-box; }
.sheet-card h3 { margin: 0 0 6px; }
.sheet-last { font-size: 13px; color: var(--sp-sub); margin-bottom: 8px; }
.sheet-last b { color: #fff; font-weight: 600; }
.sheet-actions { display: flex; justify-content: space-between; }
.loading.small { padding: 8px 0; }
.loading.small .spinner { width: 18px; height: 18px; border-width: 2px; }
`;

customElements.define("spotify-player-card", SpotifyPlayerCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "spotify-player-card",
  name: "Spotify Player Card",
  description: "Vollständiger Spotify-Player mit Warteschlange, Bibliothek, Suche, Liken und Geräteauswahl (benötigt SpotifyPlus).",
  preview: false,
});
console.info(`%c SPOTIFY-PLAYER-CARD %c v${CARD_VERSION} `, "background:#1ed760;color:#000;font-weight:700", "background:#121212;color:#fff");
