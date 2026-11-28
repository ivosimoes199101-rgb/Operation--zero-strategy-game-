/* === FASE 6 — CSS: CARTÃO DE ALVO REPOSICIONADO E AVISO COMPACTO AUTO-RECOLHÍVEL === */
/* Substitui os blocos de #oz-xcom-combat-card e #tactical.active #battle-log no game.js */

const OZ_PHASE6_CSS_SNIPPET = `
#oz-xcom-combat-card {
  position: absolute !important;
  top: max(106px, calc(env(safe-area-inset-top) + 100px)) !important;
  right: max(8px, env(safe-area-inset-right)) !important;
  z-index: 23 !important;
  width: min(196px, 46vw) !important;
  background: rgba(18, 9, 12, 0.86) !important;
  border: 1px solid rgba(248, 113, 113, 0.55) !important;
  border-left: 3px solid #f87171 !important;
  border-radius: 7px !important;
  padding: 5px 7px !important;
  backdrop-filter: blur(8px) !important;
  -webkit-backdrop-filter: blur(8px) !important;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.58) !important;
  color: #f8fafc !important;
  pointer-events: auto !important;
}

#tactical.active #battle-log {
  pointer-events: auto !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  background: rgba(7, 13, 21, 0.84) !important;
  backdrop-filter: blur(8px) !important;
  border: 1px solid rgba(148, 163, 184, 0.24) !important;
  border-left: 3px solid #4ef2a1 !important;
  border-radius: 6px !important;
  padding: 4px 8px !important;
  margin: 0 !important;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
  font-size: clamp(0.62rem, 1.85vw, 0.74rem) !important;
  line-height: 1.2 !important;
  color: #e2e8f0 !important;
  max-height: 2.6em !important;
  overflow: hidden !important;
  cursor: pointer !important;
  transition: opacity 220ms ease, max-height 220ms ease !important;
}

#tactical.active #battle-log.oz-log-collapsed {
  align-self: flex-start !important;
  width: auto !important;
  max-width: 170px !important;
  opacity: 0.78 !important;
  padding: 3px 8px !important;
}
`;

/* === 1. CÂMARA CINEMATOGRÁFICA, ZOOM, CLAMP E MÉTRICAS ISOMÉTRICAS 2.5D === */

function centerCameraOnUnit(unit, combatFocusEnemy = null) {
  const b = state.battle;
  if (!b || !unit) return;
  const canvas = document.getElementById("iso-battle-canvas");
  if (!canvas) return;
  const m = getIsoMetrics(canvas, true);

  let focusX = unit.x;
  let focusY = unit.y;
  if (combatFocusEnemy && combatFocusEnemy.hp > 0) {
    focusX = unit.x * 0.65 + combatFocusEnemy.x * 0.35;
    focusY = unit.y * 0.65 + combatFocusEnemy.y * 0.35;
  }

  const isoX = (focusX - focusY) * (m.tileW * 0.5);
  const isoY = (focusX + focusY) * (m.tileH * 0.5) - getTileElevation(b, Math.round(focusX), Math.round(focusY)) * getElevationStepPx(m);
  const desiredOriginX = m.w * 0.50 - isoX;
  const desiredOriginY = m.h * 0.45 - isoY;
  b.targetPanX = desiredOriginX - m.baseOriginX;
  b.targetPanY = desiredOriginY - m.baseOriginY;
  clampBattlePan(b, m);
  ensureSmoothCameraLoop();
}

let ozBattleLogHideTimer = null;

function addBattleLog(msg, autoCollapse = true) {
  if (!state.battle) return;
  state.battle.log = msg;
  state.battle.logCollapsed = false;

  const logEl = document.getElementById("battle-log");
  if (logEl) {
    logEl.classList.remove("oz-log-collapsed");
    logEl.innerHTML = `
      <span style="flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${msg}</span>
      <span style="flex-shrink:0;font-size:0.65rem;color:#4ef2a1;opacity:0.85;">▴</span>
    `;
    logEl.onclick = (ev) => {
      ev.stopPropagation();
      if (!state.battle) return;
      if (state.battle.logCollapsed) {
        addBattleLog(state.battle.log, true);
      } else {
        state.battle.logCollapsed = true;
        logEl.classList.add("oz-log-collapsed");
        logEl.innerHTML = `<span style="color:#4ef2a1;font-weight:700;">ⓘ REGISTO</span>`;
      }
    };
  }

  const liveLogEl = document.getElementById("iso-live-log");
  if (liveLogEl) liveLogEl.textContent = msg;

  if (ozBattleLogHideTimer) clearTimeout(ozBattleLogHideTimer);
  if (autoCollapse && logEl) {
    ozBattleLogHideTimer = setTimeout(() => {
      if (!state.battle) return;
      state.battle.logCollapsed = true;
      logEl.classList.add("oz-log-collapsed");
      logEl.innerHTML = `<span style="color:#4ef2a1;font-weight:700;">ⓘ REGISTO</span>`;
    }, 4500);
  }
}

function getBattleZoom(battle) {
  if (!battle || typeof battle.zoom !== "number" || Number.isNaN(battle.zoom)) return 1.72;
  return Math.max(1.28, Math.min(2.65, battle.zoom));
}

function clampBattlePan(battle, m) {
  if (!battle || !m) return;
  const span = GRID_W + GRID_H;
  const boardW = span * (m.tileW * 0.5);
  const boardH = span * (m.tileH * 0.5);

  const safeMarginX = Math.max(88, m.w * 0.14);
  const safeTop = Math.max(108, m.h * 0.16);
  const safeBot = Math.max(155, m.h * 0.24);

  const padX = Math.min(m.w * 0.34, Math.max(safeMarginX, boardW * 0.20));
  const padTop = Math.min(m.h * 0.28, Math.max(safeTop, boardH * 0.18));
  const padBot = Math.min(m.h * 0.34, Math.max(safeBot, boardH * 0.24));

  const minOrigX = Math.min(m.w - padX - boardW * 0.5, m.w * 0.5 - boardW * 0.54);
  const maxOrigX = Math.max(padX + boardW * 0.5, m.w * 0.5 + boardW * 0.54);
  const minOrigY = Math.min(m.h - padBot - boardH, m.h * 0.5 - boardH * 0.62);
  const maxOrigY = Math.max(padTop, m.h * 0.5 + boardH * 0.24);

  const minPanX = minOrigX - m.baseOriginX;
  const maxPanX = maxOrigX - m.baseOriginX;
  const minPanY = minOrigY - m.baseOriginY;
  const maxPanY = maxOrigY - m.baseOriginY;

  if (typeof battle.panX !== "number" || Number.isNaN(battle.panX)) battle.panX = 155;
  if (typeof battle.panY !== "number" || Number.isNaN(battle.panY)) battle.panY = -44;

  if (minPanX <= maxPanX) battle.panX = Math.max(minPanX, Math.min(maxPanX, battle.panX));
  if (minPanY <= maxPanY) battle.panY = Math.max(minPanY, Math.min(maxPanY, battle.panY));
  if (typeof battle.targetPanX === "number" && minPanX <= maxPanX) {
    battle.targetPanX = Math.max(minPanX, Math.min(maxPanX, battle.targetPanX));
  }
  if (typeof battle.targetPanY === "number" && minPanY <= maxPanY) {
    battle.targetPanY = Math.max(minPanY, Math.min(maxPanY, battle.targetPanY));
  }
}

function setBattleZoom(deltaOrFactor, anchorPx = null, anchorPy = null) {
  const b = state.battle;
  if (!b) return;
  const canvas = document.getElementById("iso-battle-canvas");
  const m = canvas ? getIsoMetrics(canvas, true) : null;
  const oldZoom = getBattleZoom(b);
  let nextZoom = typeof deltaOrFactor === "number" && Math.abs(deltaOrFactor) < 0.30
    ? oldZoom + deltaOrFactor
    : deltaOrFactor;
  nextZoom = Math.max(1.28, Math.min(2.65, Number(nextZoom.toFixed(2))));
  if (nextZoom === oldZoom) return;

  b.targetZoom = nextZoom;
  if (m) {
    const ax = typeof anchorPx === "number" ? anchorPx : m.w * 0.5;
    const ay = typeof anchorPy === "number" ? anchorPy : m.h * 0.46;
    const baseOrigX = m.baseOriginX + (b.panX || 0);
    const baseOrigY = m.baseOriginY + (b.panY || 0);
    const ratio = nextZoom / oldZoom;
    const targetOrigX = ax - (ax - baseOrigX) * ratio;
    const targetOrigY = ay - (ay - baseOrigY) * ratio;
    b.targetPanX = targetOrigX - m.baseOriginX;
    b.targetPanY = targetOrigY - m.baseOriginY;
    clampBattlePan(b, { ...m, zoom: nextZoom, panX: b.targetPanX, panY: b.targetPanY });
  }
  ensureSmoothCameraLoop();
}

function getIsoMetrics(canvas, ignoreBattlePan = false) {
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(280, rect.width || canvas.parentElement?.clientWidth || window.innerWidth || 360);
  const h = Math.max(220, rect.height || canvas.parentElement?.clientHeight || window.innerHeight || 420);

  const b = state.battle;
  const zoom = getBattleZoom(b);

  const span = GRID_W + GRID_H;
  const isLandscape = w > h;
  const portraitBoost = isLandscape ? 1.0 : 1.18;
  const maxTileWByWidth = Math.floor((w * 2.95 * portraitBoost) / span);
  const maxTileWByHeight = Math.floor((h * 5.65) / span);
  const upperCap = isLandscape ? 156 : 136;
  const baseTileW = Math.max(36, Math.min(upperCap, Math.min(maxTileWByWidth, maxTileWByHeight)));
  const tileW = Math.max(34, baseTileW * zoom);
  const tileH = Math.max(14, tileW * 0.43);
  const wallH = Math.max(13, tileH * 1.12);

  const boardPixelH = span * tileH * 0.5;
  const baseOriginX = w * 0.5 + (GRID_H - GRID_W) * (tileW * 0.25);
  const topOffset = isLandscape ? 32 : 64;
  const availH = Math.max(140, h - (isLandscape ? 115 : 205));
  const baseOriginY = Math.max(topOffset, Math.round(topOffset + Math.max(0, (availH - boardPixelH) * 0.34)));

  const panX = (!ignoreBattlePan && b && typeof b.panX === "number") ? b.panX : 0;
  const panY = (!ignoreBattlePan && b && typeof b.panY === "number") ? b.panY : 0;

  return {
    w,
    h,
    zoom,
    tileW,
    tileH,
    wallH,
    baseOriginX,
    baseOriginY,
    originX: baseOriginX + panX,
    originY: baseOriginY + panY
  };
}

/* === 2. TERRENO, ÁRVORES ORGÂNICAS, VEGETAÇÃO E OBSTÁCULOS DETALHADOS === */

function drawIsoTerrainColumn(ctx, sx, sy, w, h, elev, surfaceType, gx, gy, canMoveHere, isMoveMode, smokeHere, coverAtMoveTile) {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const stepPx = Math.max(8, Math.round(h * 0.50));
  const hash = ((gx * 73 + gy * 37 + (gx ^ gy) * 13) % 29);

  if (elev > 0) {
    const depthPx = elev * stepPx;
    ctx.beginPath();
    ctx.moveTo(sx - hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx, sy + hh + depthPx);
    ctx.lineTo(sx - hw, sy + depthPx);
    ctx.closePath();
    ctx.fillStyle = surfaceType === "rock_ridge" ? "#43403b" : "#2e383d";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sx + hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx, sy + hh + depthPx);
    ctx.lineTo(sx + hw, sy + depthPx);
    ctx.closePath();
    ctx.fillStyle = surfaceType === "rock_ridge" ? "#252320" : "#1a2125";
    ctx.fill();

    ctx.strokeStyle = "rgba(226, 232, 240, 0.16)";
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(sx - hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx + hw, sy);
    ctx.stroke();
  }

  const palette = {
    forest_ground: ["#223724", "#28402a", "#1e3120", "#2c462e"],
    dirt_road: ["#4e3e2c", "#564531", "#463727"],
    dirt_path: ["#3f3528", "#473c2d", "#382f23"],
    rock_ridge: ["#3e444a", "#474e55", "#353a3f"],
    asphalt_road: ["#21262e", "#262c35", "#1c2128"],
    concrete_sidewalk: ["#4b5561", "#545f6c", "#424b55"],
    industrial_yard: ["#2d353e", "#353e49", "#272e36"],
    tactical_earth: ["#2a332b", "#313b32", "#252d26"]
  };
  const pair = palette[surfaceType] || palette.tactical_earth;
  const baseFill = pair[hash % pair.length];

  drawIsoDiamond(ctx, sx, sy, w + 2.2, h + 1.4, baseFill, null, 0);

  if (surfaceType === "forest_ground" || surfaceType === "tactical_earth") {
    if (hash % 3 === 0) {
      drawIsoDiamond(ctx, sx + (hash % 5) - 2, sy + (hash % 3) - 1, w * 0.56, h * 0.56, "rgba(18, 30, 19, 0.28)", null, 0);
    }
    if (hash < 16) {
      const tuftX = sx + ((hash % 7) - 3) * (w * 0.06);
      const tuftY = sy + ((hash % 5) - 2) * (h * 0.06);
      ctx.strokeStyle = surfaceType === "forest_ground" ? "rgba(116, 184, 88, 0.52)" : "rgba(156, 172, 138, 0.36)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(tuftX - 4.2, tuftY + 1.4);
      ctx.lineTo(tuftX - 6.2, tuftY - 4.0);
      ctx.moveTo(tuftX - 1.2, tuftY + 1.8);
      ctx.lineTo(tuftX - 0.8, tuftY - 4