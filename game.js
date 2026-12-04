/**
 * OPERATION ZERO — LEVEL 01: THE LANDING ZONE
 * Motor 2.5D Isométrico (128x64) com suporte para tiles HD realistas e fallback automático.
 */

const CONFIG = {
  MAP_WIDTH: 40,
  MAP_HEIGHT: 30,
  TILE_WIDTH: 128,
  TILE_HEIGHT: 64,
  TILE_BASE_PATH: 'assets/tiles/',
  CAMERA_SPEED: 14,
  ZOOM_MIN: 0.5,
  ZOOM_MAX: 2.0,
  ZOOM_DEFAULT: 1.0
};

const TILE_FILES = {
  GRASS_01: 'tile_grass_01_HD.png',
  GRASS_02: 'tile_grass_02_HD.png',
  FOREST_01: 'tile_forest_01_HD.png',
  FOREST_02: 'tile_forest_02_HD.png',
  TRANS_GRASS_FOREST_01: 'tile_trans_grass_forest_01_HD.png'
};

// Códigos numéricos da grelha do mapa (40x30)
const TERRAIN = {
  GRASS_01: 0,
  GRASS_02: 1,
  TRANS_GRASS_FOREST_01: 2,
  FOREST_01: 3,
  FOREST_02: 4
};

const TERRAIN_KEY_MAP = {
  [TERRAIN.GRASS_01]: 'GRASS_01',
  [TERRAIN.GRASS_02]: 'GRASS_02',
  [TERRAIN.TRANS_GRASS_FOREST_01]: 'TRANS_GRASS_FOREST_01',
  [TERRAIN.FOREST_01]: 'FOREST_01',
  [TERRAIN.FOREST_02]: 'FOREST_02'
};

class OperationZeroGame {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      throw new Error(`Canvas "${canvasId}" não encontrado no DOM.`);
    }
    this.ctx = this.canvas.getContext('2d');

    this.tiles = {};
    this.loadedCount = 0;
    this.totalAssets = Object.keys(TILE_FILES).length;

    // Estado da câmara e interação
    this.camera = {
      x: 0,
      y: 0,
      zoom: CONFIG.ZOOM_DEFAULT
    };

    this.pointer = {
      isDragging: false,
      lastX: 0,
      lastY: 0,
      hoveredTile: null,
      selectedTile: null
    };

    this.keys = {};
    this.map = this.generateLandingZoneMap(CONFIG.MAP_WIDTH, CONFIG.MAP_HEIGHT);

    this.resizeCanvas();
    this.centerCameraOnMap();
    this.bindEvents();
  }

  /**
   * Hash determinístico por coordenada para variação natural entre variantes 01 e 02
   */
  coordHash(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  /**
   * Gera o mapa tático 40x30 (LEVEL 01: THE LANDING ZONE)
   * - Clareira de aterragem (LZ) no quadrante sudoeste/central
   * - Anel de transição relva -> floresta
   * - Floresta densa periférica e zonas de cobertura tática
   */
  generateLandingZoneMap(width, height) {
    const grid = Array.from({ length: height }, () => Array(width).fill(TERRAIN.GRASS_01));

    // Coordenadas centrais da Zona de Aterragem (Landing Zone)
    const lzCenterX = 14;
    const lzCenterY = 18;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const h = this.coordHash(x, y);

        // Distância elíptica à clareira principal da LZ
        const dx = (x - lzCenterX) / 9.5;
        const dy = (y - lzCenterY) / 7.5;
        const distLZ = Math.sqrt(dx * dx + dy * dy);

        // Distância às bordas do mapa (perímetro florestal)
        const edgeDist = Math.min(x, y, width - 1 - x, height - 1 - y);

        // 1. Clareira aberta da LZ (relva com variação 01/02)
        if (distLZ < 0.85) {
          grid[y][x] = h < 0.65 ? TERRAIN.GRASS_01 : TERRAIN.GRASS_02;
          continue;
        }

        // 2. Corredor tático de avanço para nordeste
        const inCorridor = x >= 16 && x <= 32 && Math.abs((y - 18) + (x - 16) * 0.55) < 2.4;
        if (inCorridor && edgeDist > 2) {
          grid[y][x] = h < 0.55 ? TERRAIN.GRASS_01 : TERRAIN.GRASS_02;
          continue;
        }

        // 3. Orla da floresta densa nos limites do mapa
        if (edgeDist <= 2) {
          grid[y][x] = h < 0.5 ? TERRAIN.FOREST_01 : TERRAIN.FOREST_02;
          continue;
        }

        // 4. Transição natural entre clareira e floresta densa
        if (distLZ >= 0.85 && distLZ < 1.18) {
          grid[y][x] = TERRAIN.TRANS_GRASS_FOREST_01;
          continue;
        }

        // 5. Restante terreno: floresta densa com pequenas clareiras e bordas de transição
        if (h < 0.14) {
          grid[y][x] = TERRAIN.TRANS_GRASS_FOREST_01;
        } else if (h < 0.57) {
          grid[y][x] = TERRAIN.FOREST_01;
        } else {
          grid[y][x] = TERRAIN.FOREST_02;
        }
      }
    }

    // Segunda passagem: garante que qualquer tile de floresta adjacente a relva aberta
    // tenha uma transição suave sempre que possível
    const refined = grid.map(row => [...row]);
    const dirs = [
      [-1, 0], [1, 0], [0, -1], [0, 1]
    ];

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const current = grid[y][x];
        if (current === TERRAIN.FOREST_01 || current === TERRAIN.FOREST_02) {
          const touchesGrass = dirs.some(([ox, oy]) => {
            const neighbor = grid[y + oy][x + ox];
            return neighbor === TERRAIN.GRASS_01 || neighbor === TERRAIN.GRASS_02;
          });
          if (touchesGrass) {
            refined[y][x] = TERRAIN.TRANS_GRASS_FOREST_01;
          }
        }
      }
    }

    return refined;
  }

  /**
   * Pré-carrega todas as texturas HD a partir de CONFIG.TILE_BASE_PATH
   */
  loadAssets() {
    const entries = Object.entries(TILE_FILES);

    const promises = entries.map(([key, filename]) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = `${CONFIG.TILE_BASE_PATH}${filename}`;

        img.onload = () => {
          this.tiles[key] = { image: img, loaded: true };
          this.loadedCount++;
          resolve();
        };

        img.onerror = () => {
          console.warn(`[OPERATION ZERO] Falha ao carregar tile: ${img.src} (a usar fallback vetorial)`);
          this.tiles[key] = { image: null, loaded: false };
          this.loadedCount++;
          resolve();
        };
      });
    });

    return Promise.all(promises);
  }

  /**
   * Converte coordenadas da grelha (gx, gy) para coordenadas isométricas no mundo
   */
  gridToIso(gx, gy) {
    const isoX = (gx - gy) * (CONFIG.TILE_WIDTH / 2);
    const isoY = (gx + gy) * (CONFIG.TILE_HEIGHT / 2);
    return { x: isoX, y: isoY };
  }

  /**
   * Converte coordenadas de ecrã (rato/toque) para coordenadas da grelha (gx, gy)
   */
  screenToGrid(screenX, screenY) {
    const worldX = (screenX - this.canvas.width / 2) / this.camera.zoom + this.camera.x;
    const worldY = (screenY - this.canvas.height / 2) / this.camera.zoom + this.camera.y;

    const halfW = CONFIG.TILE_WIDTH / 2;
    const halfH = CONFIG.TILE_HEIGHT / 2;

    const gx = Math.floor((worldY / halfH + worldX / halfW) / 2);
    const gy = Math.floor((worldY / halfH - worldX / halfW) / 2);

    if (gx >= 0 && gx < CONFIG.MAP_WIDTH && gy >= 0 && gy < CONFIG.MAP_HEIGHT) {
      return { gx, gy };
    }
    return null;
  }

  centerCameraOnMap() {
    // Centra inicialmente na Landing Zone (14, 18)
    const lzPos = this.gridToIso(14, 18);
    this.camera.x = lzPos.x;
    this.camera.y = lzPos.y;
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resizeCanvas());

    // Teclado (WASD / Setas)
    window.addEventListener('keydown', (e) => {
      this.keys[e.key.toLowerCase()] = true;
    });
    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });

    // Rato e Toque (Android / Desktop)
    this.canvas.addEventListener('pointerdown', (e) => {
      this.pointer.isDragging = true;
      this.pointer.lastX = e.clientX;
      this.pointer.lastY = e.clientY;
      this.pointer.downX = e.clientX;
      this.pointer.downY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      this.pointer.hoveredTile = this.screenToGrid(e.clientX, e.clientY);

      if (!this.pointer.isDragging) return;
      const dx = e.clientX - this.pointer.lastX;
      const dy = e.clientY - this.pointer.lastY;

      this.camera.x -= dx / this.camera.zoom;
      this.camera.y -= dy / this.camera.zoom;

      this.pointer.lastX = e.clientX;
      this.pointer.lastY = e.clientY;
    });

    window.addEventListener('pointerup', (e) => {
      if (this.pointer.isDragging) {
        const moveDist = Math.hypot(e.clientX - this.pointer.downX, e.clientY - this.pointer.downY);
        // Se foi toque/clique curto sem arrastar, seleciona o tile
        if (moveDist < 8) {
          this.pointer.selectedTile = this.screenToGrid(e.clientX, e.clientY);
        }
      }
      this.pointer.isDragging = false;
    });

    // Zoom com roda do rato
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
      this.camera.zoom = Math.min(
        CONFIG.ZOOM_MAX,
        Math.max(CONFIG.ZOOM_MIN, this.camera.zoom * zoomFactor)
      );
    }, { passive: false });
  }

  update() {
    const speed = CONFIG.CAMERA_SPEED / this.camera.zoom;
    if (this.keys['w'] || this.keys['arrowup']) this.camera.y -= speed;
    if (this.keys['s'] || this.keys['arrowdown']) this.camera.y += speed;
    if (this.keys['a'] || this.keys['arrowleft']) this.camera.x -= speed;
    if (this.keys['d'] || this.keys['arrowright']) this.camera.x += speed;
  }

  /**
   * Desenha um losango isométrico de fallback caso alguma imagem não carregue
   */
  drawFallbackTile(isoX, isoY, terrainType) {
    const colors = {
      [TERRAIN.GRASS_01]: '#4d6b3c',
      [TERRAIN.GRASS_02]: '#456135',
      [TERRAIN.TRANS_GRASS_FOREST_01]: '#39522c',
      [TERRAIN.FOREST_01]: '#273b1e',
      [TERRAIN.FOREST_02]: '#1f3018'
    };

    const halfW = CONFIG.TILE_WIDTH / 2;
    const halfH = CONFIG.TILE_HEIGHT / 2;

    this.ctx.beginPath();
    this.ctx.moveTo(isoX, isoY);
    this.ctx.lineTo(isoX + halfW, isoY + halfH);
    this.ctx.lineTo(isoX, isoY + CONFIG.TILE_HEIGHT);
    this.ctx.lineTo(isoX - halfW, isoY + halfH);
    this.ctx.closePath();

    this.ctx.fillStyle = colors[terrainType] || '#3d5a2e';
    this.ctx.fill();
    this.ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    this.ctx.lineWidth = 1;
    this.ctx.stroke();
  }

  /**
   * Desenha contorno tático (estilo XCOM) no tile sob cursor ou selecionado
   */
  drawTileHighlight(gx, gy, strokeColor, fillColor) {
    const { x, y } = this.gridToIso(gx, gy);
    const halfW = CONFIG.TILE_WIDTH / 2;
    const halfH = CONFIG.TILE_HEIGHT / 2;

    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
    this.ctx.lineTo(x + halfW, y + halfH);
    this.ctx.lineTo(x, y + CONFIG.TILE_HEIGHT);
    this.ctx.lineTo(x - halfW, y + halfH);
    this.ctx.closePath();

    if (fillColor) {
      this.ctx.fillStyle = fillColor;
      this.ctx.fill();
    }
    this.ctx.strokeStyle = strokeColor;
    this.ctx.lineWidth = 2;
    this.ctx.stroke();
  }

  render() {
    const { ctx, canvas } = this;

    // Fundo tático escuro
    ctx.fillStyle = '#0d1117';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(this.camera.zoom, this.camera.zoom);
    ctx.translate(-this.camera.x, -this.camera.y);

    // Ordem Painter's Algorithm (de trás para a frente) para oclusão correta de árvores
    for (let gy = 0; gy < CONFIG.MAP_HEIGHT; gy++) {
      for (let gx = 0; gx < CONFIG.MAP_WIDTH; gx++) {
        const terrainType = this.map[gy][gx];
        const key = TERRAIN_KEY_MAP[terrainType];
        const asset = this.tiles[key];
        const { x, y } = this.gridToIso(gx, gy);

        if (asset && asset.loaded && asset.image) {
          const img = asset.image;
          // Alinha a base do sprite (importante quando tiles de floresta têm altura > 64px por causa das copas)
          const drawX = x - img.width / 2;
          const drawY = y + CONFIG.TILE_HEIGHT - img.height;
          ctx.drawImage(img, drawX, drawY);
        } else {
          this.drawFallbackTile(x, y, terrainType);
        }
      }
    }

    // Destaques táticos de seleção e cursor
    if (this.pointer.hoveredTile) {
      this.drawTileHighlight(
        this.pointer.hoveredTile.gx,
        this.pointer.hoveredTile.gy,
        'rgba(120, 220, 255, 0.85)',
        'rgba(120, 220, 255, 0.15)'
      );
    }

    if (this.pointer.selectedTile) {
      this.drawTileHighlight(
        this.pointer.selectedTile.gx,
        this.pointer.selectedTile.gy,
        'rgba(255, 200, 60, 0.95)',
        'rgba(255, 200, 60, 0.22)'
      );
    }

    ctx.restore();
    this.renderHUD();
  }

  renderHUD() {
    const { ctx } = this;
    ctx.fillStyle = 'rgba(10, 14, 20, 0.78)';
    ctx.fillRect(14, 14, 310, 74);
    ctx.strokeStyle = 'rgba(110, 160, 190, 0.35)';
    ctx.strokeRect(14, 14, 310, 74);

    ctx.fillStyle = '#e6edf3';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('OPERATION ZERO // LEVEL 01: LZ', 26, 36);

    ctx.fillStyle = '#8b949e';
    ctx.font = '12px monospace';
    const sel = this.pointer.selectedTile
      ? `TILE [${this.pointer.selectedTile.gx}, ${this.pointer.selectedTile.gy}]`
      : 'TOQUE NUM TILE PARA SELECIONAR';
    ctx.fillText(`TILES HD: ${this.loadedCount}/${this.totalAssets} | ${sel}`, 26, 58);
    ctx.fillText(`ZOOM: ${Math.round(this.camera.zoom * 100)}%`, 26, 76);
  }

  start() {
    const loop = () => {
      this.update();
      this.render();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

window.addEventListener('DOMContentLoaded', async () => {
  // Procura por canvas com id "gameCanvas" ou o primeiro <canvas> da página
  const targetCanvas = document.getElementById('gameCanvas') || document.querySelector('canvas');
  if (!targetCanvas) {
    console.error('[OPERATION ZERO] Nenhum elemento <canvas> encontrado no HTML.');
    return;
  }
  if (!targetCanvas.id) {
    targetCanvas.id = 'gameCanvas';
  }

  const game = new OperationZeroGame(targetCanvas.id);
  await game.loadAssets();
  game.start();
});
