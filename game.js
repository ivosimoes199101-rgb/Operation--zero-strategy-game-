// ============================================================================
// OPERATION ZERO - MÓDULO DE TERRENO E MAPA ISOMÉTRICO (NÍVEL 01: 40x30)
// ============================================================================

const MAP_CONFIG = {
  cols: 40,
  rows: 30,
  tileWidth: 128,
  tileHeight: 64,
  sectors: 6
};

// Catálogo completo de tiles realistas 128x64
const TILE_ASSETS = {
  grass_1: 'assets/tiles/tile_grass_01.png',
  grass_2: 'assets/tiles/tile_grass_02.png',
  grass_3: 'assets/tiles/tile_grass_03.png',
  moss_1:  'assets/tiles/tile_moss_01.png',
  dirt_1:  'assets/tiles/tile_dirt_01.png',
  dirt_2:  'assets/tiles/tile_dirt_02.png',
  path_1:  'assets/tiles/tile_path_01.png',
  stone_1: 'assets/tiles/tile_stone_01.png',
  mud_1:   'assets/tiles/tile_mud_01.png'
};

const loadedTiles = {};

/**
 * Pré-carrega todos os tiles 128x64 antes de iniciar a renderização
 */
function preloadTiles(onComplete) {
  const keys = Object.keys(TILE_ASSETS);
  let loadedCount = 0;

  if (keys.length === 0) {
    if (onComplete) onComplete();
    return;
  }

  keys.forEach((key) => {
    const img = new Image();
    img.src = TILE_ASSETS[key];
    img.onload = () => {
      loadedTiles[key] = img;
      loadedCount++;
      if (loadedCount === keys.length && onComplete) onComplete();
    };
    img.onerror = () => {
      console.warn(`[OPERATION ZERO] Falha ao carregar tile: ${TILE_ASSETS[key]}`);
      loadedCount++;
      if (loadedCount === keys.length && onComplete) onComplete();
    };
  });
}

/**
 * Gera a grelha completa 40x30 (6 setores) do Nível 01: Primeiro Contacto
 * Utiliza hash determinístico e espelhamento horizontal para evitar costuras/repetição
 */
function generateLevel01Map() {
  const map = [];

  for (let r = 0; r < MAP_CONFIG.rows; r++) {
    const row = [];
    for (let c = 0; c < MAP_CONFIG.cols; c++) {
      // Hash determinístico por coordenada
      const hash = ((c * 73856093) ^ (r * 19349663)) >>> 0;
      const rand = (hash % 100) / 100;

      // Identificação do setor (6 setores: 3 colunas x 2 linhas)
      const sectorX = Math.floor(c / (MAP_CONFIG.cols / 3));
      const sectorY = Math.floor(r / (MAP_CONFIG.rows / 2));
      const sectorId = sectorY * 3 + sectorX + 1;

      let type = 'grass_1';

      // Trilho tático principal que atravessa os setores (Oeste -> Este)
      const pathCenter = 14 + Math.round(Math.sin(c * 0.25) * 3);
      const distToPath = Math.abs(r - pathCenter);

      // Clareira / Zona de Resgate e Extração (Setor 5/6)
      const distToCamp = Math.hypot(c - 28, r - 15);

      // Zona pantanosa / lama no Setor Norte-Centro
      const distToSwamp = Math.hypot(c - 18, r - 6);

      if (distToCamp < 4.5) {
        type = rand < 0.65 ? 'stone_1' : 'dirt_2';
      } else if (distToPath <= 1) {
        type = rand < 0.7 ? 'path_1' : 'dirt_1';
      } else if (distToPath === 2) {
        type = rand < 0.5 ? 'dirt_1' : 'grass_3';
      } else if (distToSwamp < 3.5) {
        type = rand < 0.6 ? 'mud_1' : 'moss_1';
      } else {
        // Floresta densa com variação natural de todas as texturas
        if (rand < 0.30) type = 'grass_1';
        else if (rand < 0.58) type = 'grass_2';
        else if (rand < 0.80) type = 'grass_3';
        else if (rand < 0.92) type = 'moss_1';
        else type = 'dirt_2';
      }

      row.push({
        col: c,
        row: r,
        sector: sectorId,
        type: type,
        flipX: (hash & 1) === 1
      });
    }
    map.push(row);
  }

  return map;
}

/**
 * Converte coordenadas de grelha (col, row) para coordenadas isométricas no mundo
 */
function isoToScreen(col, row) {
  return {
    x: (col - row) * (MAP_CONFIG.tileWidth / 2),
    y: (col + row) * (MAP_CONFIG.tileHeight / 2)
  };
}

/**
 * Renderiza o terreno 40x30 no Canvas 2D sem costuras entre losangos
 */
function drawTerrainMap(ctx, map, camera) {
  const halfW = MAP_CONFIG.tileWidth / 2;
  const halfH = MAP_CONFIG.tileHeight / 2;

  for (let r = 0; r < MAP_CONFIG.rows; r++) {
    for (let c = 0; c < MAP_CONFIG.cols; c++) {
      const tile = map[r][c];
      const img = loadedTiles[tile.type];

      const pos = isoToScreen(c, r);
      const screenX = pos.x * camera.zoom + camera.offsetX;
      const screenY = pos.y * camera.zoom + camera.offsetY;

      // Culling para manter performance no Android
      if (
        screenX + MAP_CONFIG.tileWidth * camera.zoom < 0 ||
        screenX - MAP_CONFIG.tileWidth * camera.zoom > ctx.canvas.width ||
        screenY + MAP_CONFIG.tileHeight * camera.zoom < 0 ||
        screenY - MAP_CONFIG.tileHeight * camera.zoom > ctx.canvas.height
      ) {
        continue;
      }

      if (img) {
        ctx.save();
        ctx.translate(screenX, screenY);
        if (tile.flipX) {
          ctx.scale(-1, 1);
        }

        // Overlap de +2px na largura e +1px na altura para eliminar linhas da grelha
        const drawW = (MAP_CONFIG.tileWidth + 2) * camera.zoom;
        const drawH = (MAP_CONFIG.tileHeight + 1) * camera.zoom;

        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      } else {
        // Fallback discreto caso algum ficheiro PNG ainda não tenha sido enviado para o repo
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(screenX, screenY - halfH * camera.zoom);
        ctx.lineTo(screenX + halfW * camera.zoom, screenY);
        ctx.lineTo(screenX, screenY + halfH * camera.zoom);
        ctx.lineTo(screenX - halfW * camera.zoom, screenY);
        ctx.closePath();
        ctx.fillStyle = '#263322';
        ctx.fill();
        ctx.restore();
      }
    }
  }
}

export { MAP_CONFIG, TILE_ASSETS, loadedTiles, preloadTiles, generateLevel01Map, isoToScreen, drawTerrainMap };
