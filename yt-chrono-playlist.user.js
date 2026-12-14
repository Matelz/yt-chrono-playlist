// ==UserScript==
// @name         YouTube Chronological Playlist Button
// @namespace    https://github.com/Matelz/yt-chrono-playlist
// @version      1.0.0
// @description  Adds a discreet button on YouTube watch pages that reopens the video with &list=ULcxqQ59vzyTk (chronological uploads playlist).
// @author       Matt
// @license      MIT
// @icon         https://www.youtube.com/favicon.ico
// @homepageURL  https://github.com/Matelz/yt-chrono-playlist
// @supportURL   https://github.com/Matelz/yt-chrono-playlist/issues
// @updateURL    https://raw.githubusercontent.com/Matelz/yt-chrono-playlist/main/yt-chrono-playlist.user.js
// @downloadURL  https://raw.githubusercontent.com/Matelz/yt-chrono-playlist/main/yt-chrono-playlist.user.js
// @match        https://www.youtube.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const LIST_ID = 'ULcxqQ59vzyTk';
  const BTN_ID = 'yt-chrono-btn';

  // --- Styles (textContent is safe under YouTube's Trusted Types policy) ---
  const style = document.createElement('style');
  style.textContent = `
    #${BTN_ID} {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 36px;
      padding: 0 12px;
      margin-left: 8px;
      border: none;
      border-radius: 18px;
      background: var(--yt-spec-badge-chip-background, rgba(255,255,255,0.1));
      color: var(--yt-spec-text-primary, #fff);
      font-family: "Roboto", "Arial", sans-serif;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      opacity: 0.75;
      transition: opacity .15s, background .15s;
      white-space: nowrap;
    }
    #${BTN_ID}:hover { opacity: 1; background: var(--yt-spec-10-percent-layer, rgba(255,255,255,0.2)); }
    #${BTN_ID}.active { opacity: 1; outline: 1px solid var(--yt-spec-text-secondary, #aaa); }
    #${BTN_ID} svg { width: 18px; height: 18px; fill: currentColor; }
  `;
  document.head.appendChild(style);

  // --- Helpers ---
  function getVideoId() {
    const url = new URL(location.href);
    if (url.pathname === '/watch') return url.searchParams.get('v');
    const shorts = url.pathname.match(/^\/shorts\/([\w-]{11})/);
    return shorts ? shorts[1] : null;
  }

  function isActive() {
    return new URL(location.href).searchParams.get('list') === LIST_ID;
  }

  function buildChronoUrl(videoId) {
    const url = new URL('https://www.youtube.com/watch');
    url.searchParams.set('v', videoId);
    url.searchParams.set('list', LIST_ID);
    // Keep the timestamp if one was in the original URL
    const t = new URL(location.href).searchParams.get('t');
    if (t) url.searchParams.set('t', t);
    return url.toString();
  }

  function makeIcon() {
    // Clock icon built with DOM APIs (no innerHTML -> no Trusted Types errors)
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    const path = document.createElementNS(NS, 'path');
    path.setAttribute(
      'd',
      'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z'
    );
    svg.appendChild(path);
    return svg;
  }

  function createButton() {
    const btn = document.createElement('button');
    btn.id = BTN_ID;
    btn.type = 'button';
    btn.title = 'Play channel uploads in chronological order from this video';
    btn.appendChild(makeIcon());
    btn.appendChild(document.createTextNode('Chrono'));

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = getVideoId();
      if (!id || isActive()) return;
      location.href = buildChronoUrl(id);
    });
    return btn;
  }

  function updateState(btn) {
    btn.classList.toggle('active', isActive());
    btn.title = isActive()
      ? 'Chronological playlist is active'
      : 'Play channel uploads in chronological order from this video';
  }

  // --- Injection ---
  function inject() {
    if (location.pathname !== '/watch') return;

    let btn = document.getElementById(BTN_ID);
    // Preferred spot: right after the Subscribe button in the owner row
    const anchor =
      document.querySelector('ytd-watch-metadata #owner #subscribe-button') ||
      document.querySelector('ytd-watch-metadata #owner') ||
      document.querySelector('#top-level-buttons-computed');

    if (!anchor) return;

    if (!btn) {
      btn = createButton();
    }
    // Re-attach if YouTube re-rendered the area and dropped the button
    if (!btn.isConnected) {
      if (anchor.id === 'subscribe-button') anchor.after(btn);
      else anchor.appendChild(btn);
    }
    updateState(btn);
  }

  // YouTube is a SPA: re-run on its navigation events and on DOM changes
  window.addEventListener('yt-navigate-finish', inject);
  document.addEventListener('yt-page-data-updated', inject);

  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      inject();
    });
  }).observe(document.body, { childList: true, subtree: true });

  inject();
})();
