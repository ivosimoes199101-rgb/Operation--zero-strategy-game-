// ============================================================================
// OPERATION ZERO — TACTICAL COMMAND SYSTEM (game1_2-v2.js)
// Compatível com index.html, 12 Operacionais, Base ZERO, Combate 40x30 (janela 14x12),
// Campanha de 12 Missões (4 Capítulos), Inimigos Xeno, Granadas e 4 Finais.
// ============================================================================

const STORAGE_KEY = "operation_zero_save_v1";

// ---------------------------------------------------------------------------
// 1. DADOS BASE: OPERACIONAIS, INSTALAÇÕES, ARQUÉTIPOS XENO E CAMPANHA
// ---------------------------------------------------------------------------

const INITIAL_ROSTER = [
  { id: "op-01", name: "ALEX MORGAN", codename: "VANGUARD-01", role: "Fuzileiro", level: 2, xp: 40, hp: 100, maxHp: 100, ap: 2, maxAp: 2, ammo: 12, maxAmmo: 12, aim: 78, dodge: 12, status: "PRONTO", medkits: 1, frags: 1, smokes: 1, overwatch: false, hunker: false, x: 1, y: 1 },
  { id: "op-02", name: "ELENA ROSTOVA", codename: "DEADEYE-02", role: "Atirador de Elite", level: 2, xp: 45, hp: 85, maxHp: 85, ap: 2, maxAp: 2, ammo: 6, maxAmmo: 6, aim: 88, dodge: 15, status: "PRONTO", medkits: 0, frags: 1, smokes: 1, overwatch: false, hunker: false, x: 1, y: 2 },
  { id: "op-03", name: "MARCUS VANCE", codename: "DOC-03", role: "Médico", level: 2, xp: 35, hp: 90, maxHp: 90, ap: 2, maxAp: 2, ammo: 10, maxAmmo: 10, aim: 74, dodge: 14, status: "PRONTO", medkits: 3, frags: 0, smokes: 1, overwatch: false, hunker: false, x: 1, y: 3 },
  { id: "op-04", name: "KAI TAKAHASHI", codename: "BREACH-04", role: "Demolições", level: 1, xp: 20, hp: 95, maxHp: 95, ap: 2, maxAp: 2, ammo: 8, maxAmmo: 8, aim: 72, dodge: 10, status: "PRONTO", medkits: 0, frags: 2, smokes: 1, overwatch: false, hunker: false, x: 1, y: 4 },
  { id: "op-05", name: "TORSTEN LIND", codename: "IRONCLAD-05", role: "Pesado", level: 2, xp: 50, hp: 120, maxHp: 120, ap: 2, maxAp: 2, ammo: 16, maxAmmo: 16, aim: 70, dodge: 6, status: "PRONTO", medkits: 0, frags: 1, smokes: 0, overwatch: false, hunker: false, x: 0, y: 2 },
  { id: "op-06", name: "SORAIA MENDES", codename: "GHOST-06", role: "Comando", level: 1, xp: 25, hp: 90, maxHp: 90, ap: 2, maxAp: 2, ammo: 12, maxAmmo: 12, aim: 80, dodge: 20, status: "PRONTO", medkits: 1, frags: 1, smokes: 1, overwatch: false, hunker: false, x: 0, y: 3 },
  { id: "op-07", name: "DAMIEN CROSS", codename: "VIPER-07", role: "Reconhecimento", level: 1, xp: 15, hp: 85, maxHp: 85, ap: 2, maxAp: 2, ammo: 10, maxAmmo: 10, aim: 82, dodge: 22, status: "PRONTO", medkits: 0, frags: 1, smokes: 1, overwatch: false, hunker: false, x: 2, y: 1 },
  { id: "op-08", name: "CLAIRE BEAUMONT", codename: "AEGIS-08", role: "Médico", level: 1, xp: 30, hp: 90, maxHp: 90, ap: 2, maxAp: 2, ammo: 10, maxAmmo: 10, aim: 75, dodge: 15, status: "PRONTO", medkits: 2, frags: 0, smokes: 1, overwatch: false, hunker: false, x: 2, y: 2 },
  { id: "op-09", name: "RAFAEL COSTA", codename: "SPARK-09", role: "Engenheiro", level: 1, xp: 20, hp: 95, maxHp: 95, ap: 2, maxAp: 2, ammo: 12, maxAmmo: 12, aim: 76, dodge: 12, status: "PRONTO", medkits: 1, frags: 1, smokes: 2, overwatch: false, hunker: false, x: 2, y: 3 },
  { id: "op-10", name: "NINA VOLKOVA", codename: "SPECTRE-10", role: "Atirador de Elite", level: 1, xp: 25, hp: 85, maxHp: 85, ap: 2, maxAp: 2, ammo: 6, maxAmmo: 6, aim: 86, dodge: 16, status: "PRONTO", medkits: 0, frags: 1, smokes: 1, overwatch: false, hunker: false, x: 2, y: 4 },
  { id: "op-11", name: "BRUNO ALMEIDA", codename: "TITAN-11", role: "Pesado", level: 1, xp: 15, hp: 115, maxHp: 115, ap: 2, maxAp: 2, ammo: 14, maxAmmo: 14, aim: 68, dodge: 8, status: "PRONTO", medkits: 0, frags: 1, smokes: 0, overwatch: false, hunker: false, x: 0, y: 1 },
  { id: "op-12", name: "ZOE PARK", codename: "NOVA-12", role: "Comando", level: 1, xp: 20, hp: 90, maxHp: 90, ap: 2, maxAp: 2, ammo: 12, maxAmmo: 12, aim: 79, dodge: 18, status: "PRONTO", medkits: 1, frags: 1, smokes: 1, overwatch: false, hunker: false, x: 0, y: 4 }
];

const INITIAL_BUILDINGS = [
  {
    id: "b-command",
    name: "CENTRO DE COMANDO",
    level: 1,
    maxLevel: 3,
    costCredits: 500,
    costMaterials: 20,
    energyDelta: -5,
    desc: "Coordena operações ZERO e melhora a precisão base da equipa (+4% pontaria por nível)."
  },
  {
    id: "b-barracks",
    name: "QUARTEL & ACADEMIA",
    level: 1,
    maxLevel: 3,
    costCredits: 450,
    costMaterials: 15,
    energyDelta: -5,
    desc: "Acelera o treino e fornece +10 HP máximo por nível aos operacionais."
  },
  {
    id: "b-medbay",
    name: "ENFERMARIA AVANÇADA",
    level: 1,
    maxLevel: 3,
    costCredits: 400,
    costMaterials: 15,
    energyDelta: -5,
    desc: "Recupera feridos entre missões e fornece +1 kit médico extra por nível em operação."
  },
  {
    id: "b-armory",
    name: "ARSENAL & OFICINA",
    level: 1,
    maxLevel: 3,
    costCredits: 600,
    costMaterials: 25,
    energyDelta: -10,
    desc: "Fabrica granadas de fragmentação e fumo e melhora o dano de combate (+4 dano por nível)."
  },
  {
    id: "b-lab",
    name: "LABORATÓRIO XENO",
    level: 0,
    maxLevel: 3,
    costCredits: 750,
    costMaterials: 30,
    energyDelta: -10,
    desc: "Analisa tecnologia alienígena, aumenta Investigação e gera núcleos xeno nas missões."
  }
];

const CAMPAIGN_METRICS = {
  trust: 50,      // Confiança (0-100)
  resources: 50,  // Recursos (0-100)
  research: 20,   // Investigação (0-100)
  threat: 20      // Ameaça (0-100)
};

const ENEMY_ARCHETYPES = {
  scout: {
    id: "scout",
    name: "Scout",
    role: "Batedor rápido",
    maxHp: 50,
    damage: 16,
    moveRange: 4,
    armor: 0,
    aim: 62,
    trait: "Alta mobilidade; avança rápido e pressiona a linha de frente."
  },
  stalker: {
    id: "stalker",
    name: "Stalker",
    role: "Flanqueador / emboscada",
    maxHp: 65,
    damage: 24,
    moveRange: 3,
    armor: 5,
    aim: 68,
    trait: "Causa dano extra contra alvos sem cobertura."
  },
  swarm: {
    id: "swarm",
    name: "Swarm",
    role: "Pressão em grupo",
    maxHp: 40,
    damage: 14,
    moveRange: 3,
    armor: 0,
    aim: 60,
    trait: "Ataca em enxame; ganha bónus de precisão quando há aliados perto."
  },
  psycher: {
    id: "psycher",
    name: "Psycher",
    role: "Perturbação mental",
    maxHp: 70,
    damage: 18,
    moveRange: 2,
    armor: 5,
    aim: 66,
    trait: "Perturba o alvo ao acertar (-1 PA no turno seguinte)."
  },
  brute: {
    id: "brute",
    name: "Brute",
    role: "Tanque pesado",
    maxHp: 140,
    damage: 34,
    moveRange: 2,
    armor: 20,
    aim: 65,
    trait: "Alta vida e blindagem; vulnerável a explosivos e flanqueio."
  },
  overlord: {
    id: "overlord",
    name: "Overlord Omega",
    role: "Boss Final",
    maxHp: 240,
    damage: 36,
    moveRange: 2,
    armor: 25,
    aim: 74,
    trait: "Comandante supremo da invasão com ataque potente e armadura pesada."
  }
};

const CAMPAIGN_MISSIONS = [
  {
    id: "m01_first_contact",
    chapter: "I — Primeiro Contacto",
    number: 1,
    title: "Primeiro Contacto",
    type: "Resgate / Contenção",
    objective: "Estabilizar os 2 colegas reféns na floresta e eliminar a patrulha alienígena.",
    secondaryObjective: "Resgatar ambos os colegas sem baixas no esquadrão.",
    enemies: ["scout", "swarm", "scout", "stalker", "swarm", "scout"],
    rewards: { credits: 420, materials: 25, alien: 1, research: 12, xp: 45 },
    choice: {
      prompt: "Encontraste sobreviventes e registos militares sob fogo cruzado.",
      optionA: {
        label: "Priorizar resgate total de sobreviventes (+Confiança)",
        effects: { trust: 12, resources: 5, threat: 3, credits: 50 }
      },
      optionB: {
        label: "Extrair rápido com os registos essenciais (+Investigação)",
        effects: { trust: -4, resources: 12, research: 10, threat: 2, materials: 10 }
      }
    }
  },
  {
    id: "m02_dead_signal",
    chapter: "I — Primeiro Contacto",
    number: 2,
    title: "Sinal Morto",
    type: "Recuperação",
    objective: "Reativar o relé de comunicações e recolher dados encriptados.",
    secondaryObjective: "Eliminar batedores antes de o alarme disparar.",
    enemies: ["scout", "stalker", "scout"],
    rewards: { credits: 400, materials: 25, alien: 1, research: 15, xp: 40 },
    choice: {
      prompt: "Os dados estão prontos para transmissão imediata ou envio encriptado.",
      optionA: {
        label: "Transmitir dados de imediato para a base (+15 Investigação, +10 Ameaça)",
        effects: { research: 15, threat: 10 }
      },
      optionB: {
        label: "Encriptar localmente e extrair em silêncio (+8 Confiança)",
        effects: { trust: 8, research: 8, threat: 3 }
      }
    }
  },
  {
    id: "m03_quarantine_zone",
    chapter: "II — Zona de Quarentena",
    number: 3,
    title: "Zona de Quarentena",
    type: "Defesa",
    objective: "Defender o perímetro urbano e neutralizar as forças invasoras.",
    secondaryObjective: "Manter civis e barricadas intactos.",
    enemies: ["scout", "stalker", "swarm", "swarm"],
    rewards: { credits: 450, materials: 30, alien: 2, research: 10, xp: 45 },
    choice: {
      prompt: "A pressão alienígena intensifica-se em dois pontos do setor urbano.",
      optionA: {
        label: "Defender ambos os setores até ao fim (+15 Confiança)",
        effects: { trust: 15, resources: -10, threat: 5 }
      },
      optionB: {
        label: "Recuar de um setor para preservar tropas (+10 Recursos)",
        effects: { trust: -8, resources: 10, threat: 10 }
      }
    }
  },
  {
    id: "m04_black_lab",
    chapter: "II — Zona de Quarentena",
    number: 4,
    title: "Laboratório Negro",
    type: "Sabotagem / Recuperação",
    objective: "Extrair amostras xeno e neutralizar os alvos na instalação.",
    secondaryObjective: "Evitar a rutura total das câmaras biológicas.",
    enemies: ["stalker", "swarm", "psycher", "scout"],
    rewards: { credits: 500, materials: 30, alien: 2, research: 20, xp: 50 },
    choice: {
      prompt: "No núcleo do laboratório, podes extrair amostras ou sabotar os reatores.",
      optionA: {
        label: "Extrair amostras para estudo avançado (+20 Investigação, +14 Ameaça)",
        effects: { research: 20, threat: 14, alien: 1 }
      },
      optionB: {
        label: "Sabotar os reatores e conter a ameaça (-8 Ameaça)",
        effects: { research: 5, threat: -8, resources: 8 }
      }
    }
  },
  {
    id: "m05_orbital_echo",
    chapter: "II — Zona de Quarentena",
    number: 5,
    title: "Eco Orbital",
    type: "Interceção / Recuperação",
    objective: "Intercetar o sinal da baliza caída e neutralizar a patrulha de contenção.",
    secondaryObjective: "Impedir a transmissão completa das coordenadas.",
    enemies: ["scout", "stalker", "psycher", "scout"],
    rewards: { credits: 520, materials: 32, alien: 2, research: 18, xp: 52 },
    choice: {
      prompt: "A baliza contém telemetria orbital valiosa mas ativa um farol de alerta.",
      optionA: {
        label: "Descarregar telemetria completa (+18 Investigação, +10 Ameaça)",
        effects: { research: 18, threat: 10, alien: 1 }
      },
      optionB: {
        label: "Cortar o sinal e recolher apenas o núcleo (+8 Confiança, -5 Ameaça)",
        effects: { trust: 8, threat: -5, resources: 8 }
      }
    }
  },
  {
    id: "m06_the_hive",
    chapter: "III — A Verdade",
    number: 6,
    title: "A Colmeia",
    type: "Sabotagem / Eliminação",
    objective: "Destruir o núcleo biológico e eliminar a guarda da colmeia.",
    secondaryObjective: "Evitar flanqueamentos e recolher amostra pura.",
    enemies: ["swarm", "psycher", "brute", "stalker"],
    rewards: { credits: 600, materials: 40, alien: 3, research: 15, xp: 55 },
    choice: {
      prompt: "Tens cargas explosivas pesadas junto ao núcleo biológico.",
      optionA: {
        label: "Detonar cargas pesadas para destruir rápido (+12 Ameaça)",
        effects: { resources: -8, threat: 12, research: 8 }
      },
      optionB: {
        label: "Avançar com precisão tática e contenção (+10 Confiança)",
        effects: { trust: 10, threat: 4, research: 12 }
      }
    }
  },
  {
    id: "m07_ghost_protocol",
    chapter: "III — A Verdade",
    number: 7,
    title: "Protocolo Fantasma",
    type: "Infiltração / Resgate",
    objective: "Resgatar o especialista ligado ao Projeto ZERO e neutralizar o setor.",
    secondaryObjective: "Aceder ao arquivo confidencial sem baixas.",
    enemies: ["stalker", "psycher", "brute", "psycher"],
    rewards: { credits: 650, materials: 40, alien: 3, research: 20, xp: 60 },
    choice: {
      prompt: "O especialista pede acesso livre aos ficheiros e proteção da unidade.",
      optionA: {
        label: "Partilhar os ficheiros e apoiar a aliança (+15 Confiança, +15 Investigação)",
        effects: { trust: 15, research: 15, threat: -4 }
      },
      optionB: {
        label: "Reter os ficheiros sob controlo estrito da ZERO (+15 Recursos)",
        effects: { resources: 15, trust: -10, research: 10 }
      }
    }
  },
  {
    id: "m08_sunken_citadel",
    chapter: "III — A Verdade",
    number: 8,
    title: "Cidadela Submersa",
    type: "Infiltração / Recuperação",
    objective: "Infiltrar a instalação subterrânea e extrair os registos do Projeto ZERO.",
    secondaryObjective: "Neutralizar as forças pesadas sem perder a rota de extração.",
    enemies: ["stalker", "psycher", "brute", "brute"],
    rewards: { credits: 700, materials: 45, alien: 3, research: 22, xp: 65 },
    choice: {
      prompt: "Nos arquivos submersos, encontras o registo original da chegada em 2089.",
      optionA: {
        label: "Tornar a verdade pública à coligação (+14 Confiança, +12 Investigação)",
        effects: { trust: 14, research: 12, threat: 4 }
      },
      optionB: {
        label: "Selar o arquivo e reforçar a defesa militar (+14 Recursos, -6 Ameaça)",
        effects: { resources: 14, threat: -6, trust: -5 }
      }
    }
  },
  {
    id: "m09_last_stand",
    chapter: "IV — Operation Zero",
    number: 9,
    title: "Última Defesa",
    type: "Defesa Crítica",
    objective: "Resistir ao assalto coordenado e eliminar os comandantes de campo.",
    secondaryObjective: "Manter os sistemas estratégicos operacionais.",
    enemies: ["brute", "psycher", "stalker", "brute"],
    rewards: { credits: 750, materials: 50, alien: 4, research: 15, xp: 70 },
    choice: {
      prompt: "As forças principais convergem para a última linha antes do assalto final.",
      optionA: {
        label: "Empenhar reservas totais para segurar a linha (+10 Confiança, -5 Ameaça)",
        effects: { trust: 10, resources: -15, threat: -5 }
      },
      optionB: {
        label: "Manter reserva estratégica para o golpe decisivo (+10 Recursos)",
        effects: { resources: 10, threat: 8 }
      }
    }
  },
  {
    id: "m10_eclipse_operation",
    chapter: "IV — Operation Zero",
    number: 10,
    title: "Operação Eclipse",
    type: "Sabotagem / Ataque",
    objective: "Cortar a rede energética das defesas inimigas e abrir passagem ao núcleo.",
    secondaryObjective: "Eliminação cirúrgica das unidades de guarda.",
    enemies: ["psycher", "brute", "stalker", "psycher"],
    rewards: { credits: 820, materials: 55, alien: 4, research: 18, xp: 75 },
    choice: {
      prompt: "Ao desligar a rede principal, podes redirecionar energia para a equipa ou desativar sensores.",
      optionA: {
        label: "Desativar sensores de alerta (-10 Ameaça, +10 Investigação)",
        effects: { threat: -10, research: 10 }
      },
      optionB: {
        label: "Sobrecarregar linhas para enfraquecer a guarda (+10 Confiança, +10 Recursos)",
        effects: { trust: 10, resources: 10, threat: 4 }
      }
    }
  },
  {
    id: "m11_vanguard_breach",
    chapter: "IV — Operation Zero",
    number: 11,
    title: "Rompimento da Vanguarda",
    type: "Assalto / Contenção",
    objective: "Romper a linha defensiva avançada antes da câmara do comando supremo.",
    secondaryObjective: "Concluir o assalto sem perder operacionais.",
    enemies: ["brute", "psycher", "stalker", "brute"],
    rewards: { credits: 900, materials: 58, alien: 4, research: 20, xp: 82 },
    choice: {
      prompt: "A vanguarda alienígena tenta recuar para reforçar o núcleo central.",
      optionA: {
        label: "Avançar sem tréguas para cortar a retirada (+12 Confiança, +6 Ameaça)",
        effects: { trust: 12, threat: 6, resources: -8 }
      },
      optionB: {
        label: "Reagrupar e reabastecer antes do assalto final (+15 Recursos, -6 Ameaça)",
        effects: { resources: 15, threat: -6 }
      }
    }
  },
  {
    id: "m12_operation_zero",
    chapter: "IV — Operation Zero",
    number: 12,
    title: "Operation Zero",
    type: "Assalto Final / Boss",
    objective: "Derrotar o Overlord Omega e a guarda de elite para decidir o destino da Terra.",
    secondaryObjective: "Manter todos os operacionais ativos até ao confronto final.",
    enemies: ["brute", "psycher", "overlord"],
    rewards: { credits: 1200, materials: 70, alien: 6, research: 25, xp: 100 },
    choice: {
      prompt: "Núcleo exposto e Overlord neutralizado: qual é a diretiva final da ZERO?",
      optionA: {
        label: "Ativar protocolo de defesa e salvar a Terra",
        finalTag: "earth_saved"
      },
      optionB: {
        label: "Abrir canal de negociação e pacto de coexistência",
        finalTag: "alien_alliance"
      },
      optionC: {
        label: "Sobrecarregar o núcleo num sacrifício total da operação",
        finalTag: "final_sacrifice"
      }
    }
  }
];

function resolveCampaignEnding(metrics, finalChoiceTag) {
  if (metrics.threat >= 85 && metrics.trust < 35) {
    return {
      id: "earth_conquered",
      title: "Terra Conquistada",
      summary: "A pressão da invasão superou as defesas e a humanidade caiu sob domínio alienígena."
    };
  }

  if (finalChoiceTag === "final_sacrifice") {
    return {
      id: "final_sacrifice",
      title: "Sacrifício Final",
      summary: "A operação ZERO pagou o preço máximo para travar a ameaça e proteger o que restava."
    };
  }

  if (finalChoiceTag === "alien_alliance" && metrics.research >= 55 && metrics.threat < 80) {
    return {
      id: "alien_alliance",
      title: "Aliança Extraterrestre",
      summary: "Com base na investigação e numa postura diplomática, abriu-se uma via de coexistência."
    };
  }

  if (finalChoiceTag === "earth_saved" && metrics.threat < 85) {
    return {
      id: "earth_saved",
      title: "Salvação da Terra",
      summary: "A unidade ZERO repeliu a invasão e garantiu a sobrevivência da Terra."
    };
  }

  if (metrics.threat >= 75) {
    return {
      id: "earth_conquered",
      title: "Terra Conquistada",
      summary: "Apesar do esforço final, o nível de ameaça acumulado inviabilizou a vitória limpa."
    };
  }

  return {
    id: "final_sacrifice",
    title: "Sacrifício Final",
    summary: "A vitória só foi possível através de um sacrifício duro e definitivo da linha de frente."
  };
}

// ---------------------------------------------------------------------------
// 2. ESTADO DO JOGO & PERSISTÊNCIA
// ---------------------------------------------------------------------------

function createDefaultState() {
  return {
    credits: 2500,
    energy: 100,
    materials: 80,
    alien: 0,
    roster: INITIAL_ROSTER.map((u) => ({ ...u })),
    selectedSquadIds: ["op-01", "op-02", "op-03", "op-04", "op-05"],
    buildings: INITIAL_BUILDINGS.map((b) => ({ ...b })),
    metrics: { ...CAMPAIGN_METRICS },
    completedMissions: [],
    currentMissionIndex: 0,
    lastEnding: null,
    battle: null
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    const safeIdx = typeof parsed.currentMissionIndex === "number"
      ? Math.max(0, Math.min(CAMPAIGN_MISSIONS.length - 1, parsed.currentMissionIndex))
      : 0;
    return {
      ...def,
      ...parsed,
      roster: Array.isArray(parsed.roster) && parsed.roster.length ? parsed.roster : def.roster,
      selectedSquadIds: Array.isArray(parsed.selectedSquadIds) ? parsed.selectedSquadIds : def.selectedSquadIds,
      buildings: Array.isArray(parsed.buildings) && parsed.buildings.length ? parsed.buildings : def.buildings,
      metrics: { ...def.metrics, ...(parsed.metrics || {}) },
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
      currentMissionIndex: safeIdx
    };
  } catch (_) {
    return createDefaultState();
  }
}

function resetSaveState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (_) {}
  state = createDefaultState();
  syncUnitStatsWithBase();
  saveState();
  renderCommand();
  renderSquad();
  renderBase();
  renderCampaignMissions();
  renderIntelligence();
}

function saveState() {
  try {
    const toSave = { ...state, battle: null };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch (_) {}
}

// ---------------------------------------------------------------------------
// 3. NAVEGAÇÃO ENTRE ECRÃS & MODAL
// ---------------------------------------------------------------------------

function syncTacticalHostParent(active) {
  const tac = document.getElementById("tactical");
  if (!tac) return;
  if (active) {
    if (!tac.__ozOriginalParent && tac.parentElement) {
      tac.__ozOriginalParent = tac.parentElement;
      tac.__ozOriginalNextSibling = tac.nextSibling;
    }
    if (tac.parentElement !== document.body) {
      document.body.appendChild(tac);
    }
  } else if (tac.__ozOriginalParent) {
    try {
      if (tac.__ozOriginalNextSibling && tac.__ozOriginalNextSibling.parentElement === tac.__ozOriginalParent) {
        tac.__ozOriginalParent.insertBefore(tac, tac.__ozOriginalNextSibling);
      } else {
        tac.__ozOriginalParent.appendChild(tac);
      }
    } catch (_) {}
  }
}

function setTacticalViewportLock(active) {
  syncTacticalHostParent(active);
  let styleEl = document.getElementById("tactical-fixed-viewport-style");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "tactical-fixed-viewport-style";
    styleEl.textContent = `
      /* === ADAPTAÇÃO RESPONSIVA 100% ECRÃ (TELEMÓVEIS + DESKTOP) === */
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        width: 100% !important;
        min-height: 100dvh !important;
        overflow-x: hidden !important;
        box-sizing: border-box !important;
        background: #060b11 !important;
        -webkit-text-size-adjust: 100%;
      }
      *, *::before, *::after {
        box-sizing: border-box !important;
      }
      .container, .wrap, .app, .page, main {
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 !important;
        padding-left: max(12px, env(safe-area-inset-left)) !important;
        padding-right: max(12px, env(safe-area-inset-right)) !important;
      }
      .screen.active {
        width: 100% !important;
        min-height: calc(100dvh - 54px) !important;
      }
      #oz-fullscreen-toggle-btn {
        position: fixed;
        bottom: max(12px, env(safe-area-inset-bottom));
        right: max(12px, env(safe-area-inset-right));
        z-index: 9998;
        background: rgba(11, 20, 31, 0.92);
        color: #4ef2a1;
        border: 1px solid rgba(78, 242, 161, 0.55);
        border-radius: 999px;
        padding: 8px 13px;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: clamp(0.72rem, 2.4vw, 0.82rem);
        font-weight: 800;
        letter-spacing: 0.5px;
        cursor: pointer;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.65);
        
      }
      body.tactical-locked #oz-fullscreen-toggle-btn {
        display: none !important;
      }

      /* === FASE 5 — CAMPO DE BATALHA PROTAGONISTA & HUD MILITAR CINEMATOGRÁFICO (XCOM 2) === */
      #tactical.active {
        --hud-bg: rgba(7, 13, 21, 0.78);
        --hud-bg-solid: rgba(6, 11, 18, 0.90);
        --hud-border: rgba(148, 163, 184, 0.24);
        --hud-ally: #4ef2a1;
        --hud-enemy: #f87171;
        --hud-warn: #fbbf24;
        --hud-text: #f1f5f9;
        --hud-muted: #94a3b8;
        font-family: "Rajdhani", "Orbitron", "Segoe UI", system-ui, -apple-system, sans-serif !important;
      }
      #tactical.active button {
        touch-action: manipulation !important;
        -webkit-tap-highlight-color: rgba(78, 242, 161, 0.24) !important;
        transition: transform 110ms ease, background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease, opacity 150ms ease !important;
      }
      #tactical.active button:active:not(:disabled) {
        transform: scale(0.95) !important;
      }

      /* Topo Compacto: Missão/Câmara + Barra Horizontal de Soldados */
      #oz-xcom-top-bar {
        position: absolute !important;
        top: max(6px, env(safe-area-inset-top)) !important;
        left: max(8px, env(safe-area-inset-left)) !important;
        right: max(8px, env(safe-area-inset-right)) !important;
        z-index: 25 !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 5px !important;
        pointer-events: none !important;
      }
      .oz-xcom-mission-pill {
        pointer-events: auto !important;
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 6px !important;
        background: linear-gradient(90deg, rgba(7, 14, 23, 0.86) 0%, rgba(11, 22, 34, 0.76) 100%) !important;
        border: 1px solid rgba(78, 242, 161, 0.28) !important;
        border-left: 3px solid #4ef2a1 !important;
        border-radius: 6px !important;
        padding: 4px 8px !important;
        backdrop-filter: blur(8px) !important;
        -webkit-backdrop-filter: blur(8px) !important;
        max-width: 100% !important;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.42) !important;
      }
      .oz-xcom-mission-meta {
        min-width: 0 !important;
        flex: 1 1 auto !important;
      }
      .oz-xcom-mission-title {
        font-size: clamp(0.66rem, 2vw, 0.78rem) !important;
        font-weight: 800 !important;
        letter-spacing: 0.06em !important;
        color: #4ef2a1 !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }
      .oz-xcom-mission-obj {
        font-size: clamp(0.58rem, 1.75vw, 0.68rem) !important;
        color: #cbd5e1 !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        margin-top: 1px !important;
      }
      .oz-xcom-turn-badge {
        flex-shrink: 0 !important;
        background: rgba(15, 23, 42, 0.88) !important;
        border: 1px solid rgba(148, 163, 184, 0.3) !important;
        border-radius: 4px !important;
        padding: 3px 6px !important;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
        font-size: clamp(0.56rem, 1.7vw, 0.66rem) !important;
        font-weight: 700 !important;
        color: #f8fafc !important;
        text-transform: uppercase !important;
      }
      .oz-xcom-turn-badge.enemy-phase {
        border-color: rgba(248, 113, 113, 0.65) !important;
        color: #fca5a5 !important;
      }
      .oz-xcom-collapse-btn {
        background: rgba(15, 23, 42, 0.86) !important;
        color: #cbd5e1 !important;
        border: 1px solid rgba(148, 163, 184, 0.28) !important;
        border-radius: 4px !important;
        min-width: 28px !important;
        min-height: 28px !important;
        padding: 0 5px !important;
        font-size: 0.72rem !important;
        font-weight: 700 !important;
        cursor: pointer !important;
      }

      /* Barra Horizontal de Soldados com Scroll Horizontal e Sem Corte de Nomes */
      #oz-xcom-squad-bar {
        pointer-events: auto !important;
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        gap: 5px !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        -webkit-overflow-scrolling: touch !important;
        scrollbar-width: none !important;
        max-width: 100% !important;
        padding: 2px 1px !important;
      }
      #oz-xcom-squad-bar::-webkit-scrollbar {
        display: none !important;
      }
      .oz-squad-op-btn {
        flex: 0 0 auto !important;
        display: inline-flex !important;
        align-items: center !important;
        gap: 6px !important;
        min-height: 40px !important;
        padding: 4px 8px !important;
        border-radius: 6px !important;
        background: rgba(8, 15, 24, 0.78) !important;
        backdrop-filter: blur(8px) !important;
        -webkit-backdrop-filter: blur(8px) !important;
        border: 1px solid rgba(148, 163, 184, 0.24) !important;
        color: #cbd5e1 !important;
        cursor: pointer !important;
        opacity: 0.86 !important;
        white-space: nowrap !important;
      }
      .oz-squad-op-btn.has-ap {
        border-color: rgba(78, 242, 161, 0.34) !important;
      }
      .oz-squad-op-btn.selected-op {
        opacity: 1 !important;
        background: linear-gradient(180deg, rgba(16, 48, 37, 0.92) 0%, rgba(8, 21, 17, 0.94) 100%) !important;
        border-color: #4ef2a1 !important;
        box-shadow: 0 0 0 1px rgba(78, 242, 161, 0.45), 0 6px 14px rgba(0, 0, 0, 0.52) !important;
        color: #ecfdf5 !important;
      }
      .oz-squad-op-sel-tag {
        width: 6px !important;
        height: 18px !important;
        border-radius: 3px !important;
        background: rgba(148, 163, 184, 0.18) !important;
        flex-shrink: 0 !important;
      }
      .oz-squad-op-btn.selected-op .oz-squad-op-sel-tag {
        background: #4ef2a1 !important;
        box-shadow: 0 0 6px rgba(78, 242, 161, 0.75) !important;
      }
      .oz-squad-op-meta {
        display: flex !important;
        flex-direction: column !important;
        align-items: flex-start !important;
        line-height: 1.08 !important;
      }
      .oz-squad-op-name {
        font-size: clamp(0.64rem, 1.9vw, 0.74rem) !important;
        font-weight: 800 !important;
        letter-spacing: 0.03em !important;
        white-space: nowrap !important;
        overflow: visible !important;
        text-overflow: unset !important;
      }
      .oz-squad-op-stats {
        display: flex !important;
        align-items: center !important;
        gap: 4px !important;
        margin-top: 2px !important;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
        font-size: 0.58rem !important;
        white-space: nowrap !important;
      }
      .oz-mini-hp-track {
        width: 26px !important;
        height: 4px !important;
        background: rgba(15, 23, 42, 0.92) !important;
        border-radius: 2px !important;
        overflow: hidden !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
      }
      .oz-mini-hp-fill {
        height: 100% !important;
        transition: width 160ms ease !important;
      }
      .oz-ap-pips {
        display: inline-flex !important;
        gap: 2px !important;
      }
      .oz-ap-pip {
        width: 5px !important;
        height: 7px !important;
        border-radius: 1.5px !important;
        background: rgba(148, 163, 184, 0.25) !important;
      }
      .oz-ap-pip.active {
        background: #4ef2a1 !important;
        box-shadow: 0 0 5px rgba(78, 242, 161, 0.65) !important;
      }

      /* Cartão Contextual de Alvo Inimigo (Sem Sobreposição com Barra Superior ou Dock) */
      #oz-xcom-combat-card {
        position: absolute !important;
        top: max(118px, calc(env(safe-area-inset-top) + 112px)) !important;
        right: max(8px, env(safe-area-inset-right)) !important;
        z-index: 23 !important;
        width: min(210px, 52vw) !important;
        background: rgba(18, 9, 12, 0.84) !important;
        border: 1px solid rgba(248, 113, 113, 0.52) !important;
        border-left: 3px solid #f87171 !important;
        border-radius: 7px !important;
        padding: 6px 8px !important;
        backdrop-filter: blur(8px) !important;
        -webkit-backdrop-filter: blur(8px) !important;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55) !important;
        color: #f8fafc !important;
        pointer-events: auto !important;
      }
      .oz-combat-header {
        display: flex !important;
        justify-content: space-between !important;
        align-items: center !important;
        gap: 6px !important;
        border-bottom: 1px solid rgba(248, 113, 113, 0.24) !important;
        padding-bottom: 3px !important;
        margin-bottom: 4px !important;
      }
      .oz-combat-name {
        font-size: 0.72rem !important;
        font-weight: 800 !important;
        color: #fca5a5 !important;
        letter-spacing: 0.04em !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }
      .oz-combat-hp-bar {
        width: 100% !important;
        height: 5px !important;
        background: rgba(15, 23, 42, 0.9) !important;
        border-radius: 2px !important;
        overflow: hidden !important;
        margin: 2px 0 4px 0 !important;
      }
      .oz-combat-hp-fill {
        height: 100% !important;
        background: linear-gradient(90deg, #ef4444, #f87171) !important;
      }
      .oz-combat-metrics {
        display: grid !important;
        grid-template-columns: 1fr 1fr !important;
        gap: 3px 6px !important;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
        font-size: 0.6rem !important;
      }
      .oz-combat-metric-lbl {
        color: #94a3b8 !important;
        font-size: 0.54rem !important;
        display: block !important;
      }
      .oz-combat-metric-val {
        color: #f8fafc !important;
        font-weight: 700 !important;
      }
      .oz-combat-metric-val.hit-high { color: #4ef2a1 !important; }
      .oz-combat-metric-val.hit-mid { color: #fbbf24 !important; }
      .oz-combat-metric-val.hit-low { color: #f87171 !important; }

      /* Dock Inferior Contextual Compacto + 8 Ações em 2 Linhas (4x2) */
      #oz-xcom-selected-dock {
        pointer-events: auto !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 4px !important;
        background: rgba(7, 13, 21, 0.84) !important;
        backdrop-filter: blur(10px) !important;
        -webkit-backdrop-filter: blur(10px) !important;
        border: 1px solid rgba(78, 242, 161, 0.32) !important;
        border-left: 3px solid #4ef2a1 !important;
        border-radius: 8px !important;
        padding: 5px 7px !important;
      }
      .oz-xcom-selected-dock.enemy-context {
        border-color: rgba(248, 113, 113, 0.45) !important;
        border-left-color: #f87171 !important;
      }
      .oz-xcom-selected-dock.general-context {
        border-color: rgba(148, 163, 184, 0.28) !important;
        border-left-color: #38bdf8 !important;
      }
      .oz-sel-top-row {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 6px !important;
        flex-wrap: nowrap !important;
      }
      .oz-sel-identity {
        display: flex !important;
        align-items: center !important;
        gap: 6px !important;
        min-width: 0 !important;
        flex: 1 1 auto !important;
      }
      .oz-sel-name {
        font-size: clamp(0.72rem, 2.2vw, 0.86rem) !important;
        font-weight: 800 !important;
        color: #ecfdf5 !important;
        letter-spacing: 0.03em !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }
      .oz-sel-role {
        font-size: 0.6rem !important;
        color: #94a3b8 !important;
        font-weight: 700 !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }
      .oz-sel-vitals {
        display: flex !important;
        align-items: center !important;
        gap: 7px !important;
        flex-shrink: 0 !important;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
        font-size: clamp(0.62rem, 1.85vw, 0.72rem) !important;
        color: #e2e8f0 !important;
        white-space: nowrap !important;
      }
      .oz-sel-actions-grid {
        display: grid !important;
        grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
        gap: 4px !important;
        width: 100% !important;
      }
      .oz-tactical-act-btn {
        min-height: 42px !important;
        padding: 3px 4px !important;
        border-radius: 6px !important;
        border: 1px solid rgba(148, 163, 184, 0.28) !important;
        background: rgba(14, 24, 36, 0.88) !important;
        color: #f1f5f9 !important;
        font-size: clamp(0.58rem, 1.75vw, 0.68rem) !important;
        font-weight: 800 !important;
        letter-spacing: 0.02em !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 2px !important;
        cursor: pointer !important;
        white-space: nowrap !important;
        position: relative !important;
      }
      .oz-tactical-act-btn .oz-act-ico {
        font-size: 1rem !important;
        line-height: 1 !important;
      }
      .oz-tactical-act-btn .oz-act-qty {
        position: absolute !important;
        top: 2px !important;
        right: 4px !important;
        font-size: 0.54rem !important;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
        color: #4ef2a1 !important;
      }
      .oz-tactical-act-btn.primary-fire {
        background: rgba(220, 38, 38, 0.24) !important;
        border-color: rgba(248, 113, 113, 0.62) !important;
        color: #fecaca !important;
      }
      .oz-tactical-act-btn.primary-move {
        background: rgba(16, 185, 129, 0.22) !important;
        border-color: rgba(78, 242, 161, 0.62) !important;
        color: #d1fae5 !important;
      }
      .oz-tactical-act-btn.is-active {
        border-color: #4ef2a1 !important;
        background: rgba(78, 242, 161, 0.26) !important;
        box-shadow: 0 0 8px rgba(78, 242, 161, 0.35) !important;
      }
      .oz-tactical-act-btn:disabled {
        opacity: 0.36 !important;
        cursor: not-allowed !important;
      }

      /* === MODO TÁTICO FULL-VIEWPORT (SEM ESPAÇOS PRETOS NEM SCROLL) === */
      html.tactical-locked, body.tactical-locked {
        overflow: hidden !important;
        overscroll-behavior: none !important;
        height: 100dvh !important;
        width: 100vw !important;
        margin: 0 !important;
        padding: 0 !important;
        position: relative !important;
        inset: 0 !important;
      }
      body.tactical-locked > header,
      body.tactical-locked .topbar,
      body.tactical-locked .app-header {
        display: none !important;
      }
      html.tactical-locked #tactical,
      html.tactical-locked #tactical.active,
      body.tactical-locked #tactical,
      body.tactical-locked #tactical.active,
      #tactical.active {
        position: fixed !important;
        inset: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        height: 100dvh !important;
        max-width: 100vw !important;
        max-height: 100dvh !important;
        overflow: hidden !important;
        overscroll-behavior: none !important;
        display: block !important;
        padding: 0 !important;
        margin: 0 !important;
        background: #060b11 !important;
        z-index: 9999 !important;
      }
      html.tactical-locked .container,
      html.tactical-locked .wrap,
      html.tactical-locked .app,
      html.tactical-locked .page,
      html.tactical-locked main,
      body.tactical-locked .container,
      body.tactical-locked .wrap,
      body.tactical-locked .app,
      body.tactical-locked .page,
      body.tactical-locked main {
        position: static !important;
        max-width: none !important;
        width: 100% !important;
        height: 100% !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      #tactical.active .battle-top,
      #tactical.active .battle-info,
      #tactical.active .section-head,
      #tactical.active .battle-header,
      #tactical.active .tactical-header {
        display: none !important;
      }
      body.tactical-locked > *:not(#tactical):not(#modal) {
        display: none !important;
      }
      #tactical.active .battle-main {
        position: absolute !important;
        inset: 0 !important;
        width: 100% !important;
        height: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
      }
      #tactical.active #oz-iso-stage {
        position: absolute !important;
        inset: 0 !important;
        width: 100% !important;
        height: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        border: none !important;
        border-radius: 0 !important;
      }
      #tactical.active #iso-battle-canvas {
        position: absolute !important;
        inset: 0 !important;
        width: 100% !important;
        height: 100% !important;
        display: block !important;
      }
      #tactical.active .battle-side {
        position: absolute !important;
        left: max(6px, env(safe-area-inset-left)) !important;
        right: max(6px, env(safe-area-inset-right)) !important;
        bottom: max(6px, env(safe-area-inset-bottom)) !important;
        z-index: 25 !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 4px !important;
        padding: 0 !important;
        margin: 0 !important;
        background: transparent !important;
        border: none !important;
        pointer-events: none !important;
      }
      #tactical.active #battle-log {
        pointer-events: auto !important;
        display: block !important;
        background: rgba(7, 13, 21, 0.80) !important;
        backdrop-filter: blur(8px) !important;
        border: 1px solid rgba(148, 163, 184, 0.2) !important;
        border-left: 3px solid #4ef2a1 !important;
        border-radius: 6px !important;
        padding: 3px 8px !important;
        margin: 0 !important;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
        font-size: clamp(0.64rem, 1.9vw, 0.76rem) !important;
        line-height: 1.2 !important;
        color: #e2e8f0 !important;
        max-height: 2.3em !important;
        overflow-y: auto !important;
        word-break: break-word !important;
      }
      #tactical.active .battle-side .side-panel {
        display: none !important;
      }
      #tactical.active #oz-bottom-actions {
        pointer-events: auto !important;
        display: grid !important;
        grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr) !important;
        gap: 6px !important;
        margin: 0 !important;
        min-width: 0 !important;
      }
      #tactical.active #end-turn {
        background: #a3e635 !important;
        color: #071108 !important;
        border: none !important;
        border-radius: 7px !important;
        min-height: 40px !important;
        padding: 7px 10px !important;
        font-size: clamp(0.74rem, 2.2vw, 0.88rem) !important;
        font-weight: 800 !important;
        letter-spacing: 0.4px !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        cursor: pointer !important;
      }
      #tactical.active #retreat {
        background: rgba(16, 24, 36, 0.88) !important;
        color: #e2e8f0 !important;
        border: 1px solid rgba(148, 163, 184, 0.32) !important;
        border-radius: 7px !important;
        min-height: 40px !important;
        padding: 7px 10px !important;
        font-size: clamp(0.7rem, 2vw, 0.82rem) !important;
        font-weight: 700 !important;
        letter-spacing: 0.3px !important;
        cursor: pointer !important;
      }
      #tactical.active #battle-grid {
        touch-action: none !important;
        user-select: none !important;
        -webkit-user-select: none !important;
      }

      /* === LAYOUT DESKTOP / ECRÃS LARGOS (>= 900px) === */
      @media (min-width: 900px) {
        #tactical.active .battle-side {
          left: 16px !important;
          right: 16px !important;
          bottom: 12px !important;
          max-width: 780px !important;
          margin: 0 auto !important;
        }
        #tactical.active .oz-sel-actions-grid {
          grid-template-columns: repeat(8, minmax(0, 1fr)) !important;
        }
      }
    `;
    document.head.appendChild(styleEl);
  }
  document.documentElement.classList.toggle("tactical-locked", Boolean(active));
  document.body.classList.toggle("tactical-locked", Boolean(active));
  const tac = document.getElementById("tactical");
  if (tac) {
    if (active) {
      tac.style.setProperty("position", "fixed", "important");
      tac.style.setProperty("inset", "0", "important");
      tac.style.setProperty("width", "100vw", "important");
      tac.style.setProperty("height", "100dvh", "important");
      tac.style.setProperty("max-height", "100dvh", "important");
      tac.style.setProperty("margin", "0", "important");
      tac.style.setProperty("padding", "0", "important");
      tac.style.setProperty("z-index", "9999", "important");
    } else {
      tac.style.removeProperty("position");
      tac.style.removeProperty("inset");
      tac.style.removeProperty("width");
      tac.style.removeProperty("height");
      tac.style.removeProperty("max-height");
      tac.style.removeProperty("margin");
      tac.style.removeProperty("padding");
      tac.style.removeProperty("z-index");
    }
  }
}

function goToScreen(screenId) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(screenId) || document.getElementById("home");
  if (target) target.classList.add("active");
  setTacticalViewportLock(screenId === "tactical");

  if (screenId === "command") renderCommand();
  if (screenId === "squad") renderSquad();
  if (screenId === "base") renderBase();
  if (screenId === "missions") renderCampaignMissions();
  if (screenId === "brief") renderIntelligence();
  if (screenId === "tactical") {
    try { window.scrollTo(0, 0); } catch (_) {}
    if (state.battle) renderBattle();
  }
}

function openModal(html) {
  const modal = document.getElementById("modal");
  const content = document.getElementById("modal-content");
  if (!modal || !content) return;
  content.innerHTML = html;
  modal.classList.remove("hidden");
}

function closeModal() {
  const modal = document.getElementById("modal");
  if (modal) modal.classList.add("hidden");
}

// ---------------------------------------------------------------------------
// 4. COMANDO, OPERACIONAIS E INSTALAÇÕES
// ---------------------------------------------------------------------------

function getBuildingLevel(id) {
  const b = state.buildings.find((item) => item.id === id);
  return b ? b.level : 0;
}

function syncUnitStatsWithBase() {
  const barracksBonusHp = getBuildingLevel("b-barracks") * 10;
  const medbayBonusKits = getBuildingLevel("b-medbay");

  state.roster.forEach((u) => {
    const baseUnit = INITIAL_ROSTER.find((r) => r.id === u.id) || u;
    const prevMaxHp = u.maxHp || baseUnit.maxHp;
    u.maxHp = baseUnit.maxHp + (u.level - 1) * 8 + barracksBonusHp;
    if (u.hp > u.maxHp) u.hp = u.maxHp;
    if (u.status === "PRONTO" && u.hp < u.maxHp && u.hp === prevMaxHp) {
      u.hp = u.maxHp;
    }
    u.maxMedkits = baseUnit.medkits + medbayBonusKits;
  });
}

function ensureResetSaveButton() {
  const cmdSection = document.getElementById("command");
  if (!cmdSection) return;
  let btn = document.getElementById("reset-save-btn");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "reset-save-btn";
    btn.type = "button";
    btn.className = "secondary";
    btn.textContent = "REPOR SAVE";
    btn.style.cssText = "margin-top:10px;font-size:0.8em;opacity:0.88;";
    btn.addEventListener("click", () => {
      openModal(`
        <h3>REPOR PROGRESSO GUARDADO</h3>
        <p>Isto vai limpar o save atual no navegador e repor a campanha, base e recursos do início. Queres continuar?</p>
        <div style="display:flex;gap:8px;margin-top:12px;">
          <button type="button" class="primary" id="confirm-reset-save">CONFIRMAR REPOSIÇÃO</button>
          <button type="button" class="secondary" onclick="closeModal()">CANCELAR</button>
        </div>
      `);
      const confirmBtn = document.getElementById("confirm-reset-save");
      if (confirmBtn) {
        confirmBtn.addEventListener("click", () => {
          resetSaveState();
          closeModal();
          openModal(`
            <h3>SAVE REPOSTO</h3>
            <p>O estado inicial da operação foi reposto com sucesso.</p>
            <button type="button" class="primary" onclick="closeModal()">OK</button>
          `);
        });
      }
    });
    cmdSection.appendChild(btn);
  }
}

function renderCommand() {
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText("credits", state.credits);
  setText("energy", state.energy);
  setText("materials", state.materials);
  setText("alien", state.alien);
  ensureResetSaveButton();
}

function renderSquad() {
  syncUnitStatsWithBase();
  const rosterEl = document.getElementById("roster");
  const countEl = document.getElementById("team-count");
  if (countEl) countEl.textContent = `EQUIPA ${state.selectedSquadIds.length}/5`;
  if (!rosterEl) return;

  rosterEl.innerHTML = "";
  state.roster.forEach((u) => {
    const selected = state.selectedSquadIds.includes(u.id);
    const card = document.createElement("div");
    card.className = `unit-card ${selected ? "selected" : ""}`;
    card.style.cssText = `border:1px solid ${selected ? "#4ef2a1" : "rgba(255,255,255,0.14)"};padding:10px;border-radius:6px;margin-bottom:8px;cursor:pointer;`;
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <div style="display:flex;align-items:center;gap:6px;">
          ${getUnitVisualBadge(u, false)}
          <b>${u.name}</b>
        </div>
        <small>${selected ? "NA EQUIPA" : "RESERVA"} · NV.${u.level}</small>
      </div>
      <div style="font-size:0.85em;opacity:0.85;margin-top:4px;">
        ${u.role} (${u.codename}) · ${u.hp}/${u.maxHp} HP · PONTARIA ${u.aim + getBuildingLevel("b-command") * 4}% · ${u.status}
      </div>
    `;

    card.addEventListener("click", () => {
      if (u.status === "FERIDO" && !selected) {
        openModal(`<h3>OPERACIONAL FERIDO</h3><p>${u.name} está em recuperação e não pode entrar na equipa ativa agora.</p><button class="primary" onclick="closeModal()">OK</button>`);
        return;
      }
      if (selected) {
        if (state.selectedSquadIds.length <= 1) return;
        state.selectedSquadIds = state.selectedSquadIds.filter((id) => id !== u.id);
      } else {
        if (state.selectedSquadIds.length >= 5) {
          openModal(`<h3>LIMITE DE EQUIPA</h3><p>Podes selecionar no máximo 5 operacionais para a missão.</p><button class="primary" onclick="closeModal()">OK</button>`);
          return;
        }
        state.selectedSquadIds.push(u.id);
      }
      saveState();
      renderSquad();
    });

    card.addEventListener("dblclick", () => {
      openModal(`
        <h3>${u.name} // ${u.codename}</h3>
        <p><b>Função:</b> ${u.role} · <b>Nível:</b> ${u.level} (${u.xp} XP)</p>
        <p><b>Vida:</b> ${u.hp}/${u.maxHp} HP · <b>Pontaria:</b> ${u.aim + getBuildingLevel("b-command") * 4}% · <b>Esquiva:</b> ${u.dodge}%</p>
        <p><b>Carga tática:</b> ${u.frags} Frag · ${u.smokes} Fumo · ${u.medkits + getBuildingLevel("b-medbay")} Kit Médico</p>
        <button class="primary" onclick="closeModal()">FECHAR</button>
      `);
    });

    rosterEl.appendChild(card);
  });
}

function renderBase() {
  const el = document.getElementById("buildings");
  if (!el) return;
  el.innerHTML = "";

  state.buildings.forEach((b) => {
    const isMax = b.level >= b.maxLevel;
    const costC = Math.round(b.costCredits * (1 + b.level * 0.5));
    const costM = Math.round(b.costMaterials * (1 + b.level * 0.5));
    const canAfford = !isMax && state.credits >= costC && state.materials >= costM && (state.energy + b.energyDelta >= 0 || b.energyDelta >= 0);

    const card = document.createElement("div");
    card.className = "building-card";
    card.style.cssText = "border:1px solid rgba(255,255,255,0.14);padding:12px;border-radius:6px;margin-bottom:10px;";
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <b>${b.name}</b>
        <small>NÍVEL ${b.level}/${b.maxLevel}</small>
      </div>
      <p style="margin:6px 0;font-size:0.88em;opacity:0.9;">${b.desc}</p>
      <div style="font-size:0.82em;opacity:0.8;margin-bottom:8px;">
        ${isMax ? "NÍVEL MÁXIMO ATINGIDO" : `Custo: ${costC} CRÉDITOS · ${costM} MATERIAIS · ENERGIA ${b.energyDelta}`}
      </div>
    `;

    const btn = document.createElement("button");
    btn.className = canAfford ? "primary" : "secondary";
    btn.disabled = !canAfford;
    btn.textContent = isMax ? "CONCLUÍDO" : b.level === 0 ? "CONSTRUIR" : "MELHORAR";
    btn.addEventListener("click", () => {
      if (!canAfford) return;
      state.credits -= costC;
      state.materials -= costM;
      state.energy += b.energyDelta;
      b.level += 1;
      if (b.id === "b-lab") state.metrics.research = Math.min(100, state.metrics.research + 8);
      if (b.id === "b-medbay") {
        state.roster.forEach((u) => {
          if (u.status === "FERIDO") {
            u.status = "PRONTO";
            u.hp = Math.max(u.hp, Math.round(u.maxHp * 0.75));
          }
        });
      }
      syncUnitStatsWithBase();
      saveState();
      renderCommand();
      renderBase();
    });

    card.appendChild(btn);
    el.appendChild(card);
  });
}

function renderIntelligence() {
  const briefSection = document.getElementById("brief");
  if (!briefSection) return;
  let metricsBox = document.getElementById("campaign-metrics-panel");
  if (!metricsBox) {
    metricsBox = document.createElement("div");
    metricsBox.id = "campaign-metrics-panel";
    metricsBox.style.cssText = "border:1px solid rgba(255,255,255,0.16);padding:12px;border-radius:6px;margin:12px 0;";
    const report = briefSection.querySelector(".report");
    if (report) report.insertAdjacentElement("afterend", metricsBox);
    else briefSection.appendChild(metricsBox);
  }

  const endingHtml = state.lastEnding
    ? `<p style="margin-top:8px;"><b>ÚLTIMO FINAL REGISTADO:</b> ${state.lastEnding.title} — ${state.lastEnding.summary}</p>`
    : "";

  metricsBox.innerHTML = `
    <div style="font-size:0.8em;letter-spacing:1px;opacity:0.75;margin-bottom:6px;">INDICADORES ESTRATÉGICOS DA CAMPANHA</div>
    <div><b>Confiança:</b> ${state.metrics.trust}/100 · <b>Recursos:</b> ${state.metrics.resources}/100 · <b>Investigação:</b> ${state.metrics.research}/100 · <b>Ameaça:</b> ${state.metrics.threat}/100</div>
    <div style="margin-top:6px;font-size:0.88em;opacity:0.9;">Missões concluídas: ${state.completedMissions.length}/${CAMPAIGN_MISSIONS.length}</div>
    ${endingHtml}
  `;
}

// ---------------------------------------------------------------------------
// 5. RENDERIZAÇÃO DAS 12 MISSÕES DA CAMPANHA
// ---------------------------------------------------------------------------

function formatMissionNumber(num) {
  return num < 10 ? `0${num}` : `${num}`;
}

function renderCampaignMissions() {
  const listEl = document.getElementById("mission-list");
  if (!listEl) return;

  const currentMission = CAMPAIGN_MISSIONS[state.currentMissionIndex] || CAMPAIGN_MISSIONS[0];
  const sectionTag = document.querySelector("#missions .section-head .tag");
  if (sectionTag && currentMission) {
    sectionTag.textContent = `CAPÍTULO ${currentMission.chapter}`;
  }

  listEl.innerHTML = "";

  CAMPAIGN_MISSIONS.forEach((m, idx) => {
    const isCompleted = state.completedMissions.includes(m.id);
    const isUnlocked = idx <= state.currentMissionIndex || isCompleted;

    const card = document.createElement("div");
    card.className = "mission-card";
    card.style.cssText = `border:1px solid ${isUnlocked ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.06)"};padding:12px;margin-bottom:10px;border-radius:6px;opacity:${isUnlocked ? "1" : "0.55"};`;

    const enemyNames = m.enemies
      .map((eid) => (ENEMY_ARCHETYPES[eid] ? ENEMY_ARCHETYPES[eid].name : eid))
      .join(", ");

    const statusBadge = isCompleted ? "CONCLUÍDA" : isUnlocked ? "DISPONÍVEL" : "BLOQUEADA";
    const numLabel = formatMissionNumber(m.number);

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
        <b>${numLabel}. ${m.title.toUpperCase()}</b>
        <small>${m.chapter} · ${statusBadge}</small>
      </div>
      <div style="margin:6px 0;font-size:0.9em;">${m.objective}</div>
      <div style="font-size:0.82em;opacity:0.85;">
        Tipo: ${m.type} · Ameaças: ${enemyNames} · Recompensa: +${m.rewards.credits} CR / +${m.rewards.materials} MAT
      </div>
    `;

    const btn = document.createElement("button");
    btn.className = isUnlocked ? "primary" : "secondary";
    btn.disabled = !isUnlocked;
    btn.textContent = isUnlocked ? (isCompleted ? "REJOGAR MISSÃO" : "INICIAR MISSÃO") : "BLOQUEADA";
    btn.style.marginTop = "8px";

    btn.addEventListener("click", () => {
      if (!isUnlocked) return;
      startMission(m, idx);
    });

    card.appendChild(btn);
    listEl.appendChild(card);
  });
}

// ---------------------------------------------------------------------------
// 6. COMBATE TÁTICO ISOMÉTRICO XCOM (NAVEGAÇÃO TÁTIL + BARRA FLUTUANTE)
// ---------------------------------------------------------------------------

const GRID_W = 40;
const GRID_H = 30;
// O mapa inteiro é a unidade de enquadramento; o zoom define apenas o detalhe visível.

// ===========================================================================
// ARQUITETURA TÁTICA V2 — MAPA 40x30 COM SETORES A-F, COTAS (z), RAMPAS E ESCARPAS
// ===========================================================================

const ISO_CALIB_STORAGE_KEY = "opzero_iso_config_v2";

const DEFAULT_ISO_CONFIG = {
  originX: 0,      // Deslocamento adicional calibrável (px) sobre baseOriginX
  originY: 0,      // Deslocamento adicional calibrável (px) sobre baseOriginY
  tileScaleX: 1.0, // Fator de escala horizontal do losango (calibrável)
  tileScaleY: 1.0, // Fator de escala vertical do losango (calibrável)
  zStepScale: 1.0, // Fator de escala da altura Z em píxeis (calibrável)
  bgScale: 1.0,    // Escala da imagem completa da Folha 1
  bgOffsetX: 0,    // Ajuste fino X da imagem da Folha 1
  bgOffsetY: 0,    // Ajuste fino Y da imagem da Folha 1
  bgMode: "auto"   // "auto" | "image" | "procedural"
};

function loadIsoConfig() {
  try {
    const raw = localStorage.getItem(ISO_CALIB_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_ISO_CONFIG };
    return { ...DEFAULT_ISO_CONFIG, ...JSON.parse(raw) };
  } catch (_) {
    return { ...DEFAULT_ISO_CONFIG };
  }
}

let ISO_CONFIG = loadIsoConfig();

function saveIsoConfig() {
  try {
    localStorage.setItem(ISO_CALIB_STORAGE_KEY, JSON.stringify(ISO_CONFIG));
  } catch (_) {}
}

const SHEET1_FULLMAP_CANDIDATES = [
  "assets/maps/level01/folha1_terreno_v2.png",
  "assets/maps/level01/folha1_terreno_v2.jpg",
  "assets/maps/level01/sheet1-terrain-full.png",
  "assets/maps/level01/sheet1-terrain-full.jpg",
  "folha1_terreno_v2.png",
  "folha1_terreno_v2.jpg"
];

const ozSheet1FullMap = {
  image: null,
  loaded: false,
  src: "",
  initialized: false
};

function initSheet1FullMapAsset() {
  if (ozSheet1FullMap.initialized) return;
  ozSheet1FullMap.initialized = true;
  let attempt = 0;
  const img = new Image();
  ozSheet1FullMap.image = img;

  const tryNext = () => {
    if (attempt >= SHEET1_FULLMAP_CANDIDATES.length) {
      ozSheet1FullMap.loaded = false;
      return;
    }
    const url = SHEET1_FULLMAP_CANDIDATES[attempt++];
    ozSheet1FullMap.src = url;
    img.src = url;
  };

  img.onload = () => {
    ozSheet1FullMap.loaded = true;
    if (typeof scheduleGroundTileRedraw === "function") scheduleGroundTileRedraw();
  };
  img.onerror = tryNext;
  tryNext();
}

const SECTOR_LABELS_V2 = {
  INSERT: "INSERÇÃO MILITAR",
  A: "SETOR A · FLORESTA NORTE",
  B: "SETOR B · ACAMPAMENTO",
  C: "SETOR C · RAVINA",
  D: "SETOR D · CLAREIRA CENTRAL",
  E: "SETOR E · FLORESTA SUL",
  F: "SETOR F · IMPACTO ALIENÍGENA"
};

function createMissionTerrainMeta(missionIndex, grid, elevation) {
  const meta = Array.from({ length: GRID_H }, (_, y) =>
    Array.from({ length: GRID_W }, (_, x) => ({
      sector: "D",
      sectorName: SECTOR_LABELS_V2.D,
      z: elevation && elevation[y] ? (elevation[y][x] || 0) : 0,
      terrain: "grass",
      ramp: false,
      cliff: false,
      blocksLOS: Boolean(grid && grid[y] && grid[y][x] === 3)
    }))
  );

  if (missionIndex !== 0) {
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const z = elevation[y][x] || 0;
        const t = grid[y][x];
        meta[y][x] = {
          sector: x < 13 ? "A" : x < 27 ? "D" : "F",
          sectorName: x < 13 ? "FLANCO OESTE" : x < 27 ? "SETOR CENTRAL" : "OBJETIVO LESTE",
          z,
          terrain: (y === 5 || y === 6) ? "road" : "dirt",
          ramp: z === 1,
          cliff: false,
          blocksLOS: t === 3
        };
      }
    }
    return meta;
  }

  for (let y = 0; y < GRID_H; y++) {
    for (let x = 0; x < GRID_W; x++) {
      const z = elevation[y][x] || 0;
      const t = grid[y][x];
      let sector = "D";
      let terrain = "grass";

      if (x >= 1 && x <= 9 && y >= 22 && y <= 28) {
        sector = "INSERT";
        terrain = (x >= 3 && x <= 7 && y >= 24 && y <= 27) ? "helipad" : "dirt";
      } else if (x <= 10 && y >= 10 && y <= 21) {
        sector = "C";
        terrain = z <= -2 ? "ravine" : "dirt";
      } else if (x <= 23 && y <= 9) {
        sector = "A";
        terrain = "grass";
      } else if (x >= 24 && y <= 10) {
        sector = "B";
        terrain = "dirt";
      } else if (x >= 29 && y >= 15) {
        sector = "F";
        terrain = z <= -2 ? "crater" : z === -1 ? "alien" : "dirt";
      } else if (y >= 20) {
        sector = "E";
        terrain = z < 0 ? "mud" : "grass";
      } else {
        sector = "D";
        terrain = z < 0 ? "crater" : "dirt";
      }

      meta[y][x] = {
        sector,
        sectorName: SECTOR_LABELS_V2[sector] || sector,
        z,
        terrain,
        ramp: false,
        cliff: false,
        blocksLOS: t === 3
      };
    }
  }

  // Ponte da Ravina (Setor C -> Setor D)
  for (let x = 2; x <= 7; x++) {
    meta[16][x].terrain = "bridge";
    meta[16][x].ramp = true;
    meta[16][x].cliff = false;
  }

  // Estrada Central & Trilhos Interligados
  for (let x = 8; x <= 31; x++) {
    if (grid[15][x] === 0) meta[15][x].terrain = "road";
    if (grid[16][x] === 0) meta[16][x].terrain = "road";
  }
  for (let x = 8; x <= 23; x++) {
    if (grid[6][x] === 0) meta[6][x].terrain = "road";
    if (grid[7][x] === 0) meta[7][x].terrain = "road";
  }
  for (let x = 10; x <= 32; x++) {
    if (grid[23][x] === 0) meta[23][x].terrain = "road";
    if (grid[24][x] === 0) meta[24][x].terrain = "road";
  }

  // Rampas de transição de cota (z)
  const rampCoords = [
    // Saída do Heliporto (INSERT z+1 -> z0)
    [6, 22], [6, 21], [7, 21], [7, 20],
    [9, 23], [9, 24], [10, 23], [10, 24],
    // Ravina Norte -> Floresta Norte (z0 -> z+1 -> z+2)
    [6, 10], [6, 9], [6, 8], [7, 8], [8, 7],
    // Floresta Norte -> Clareira Central (z+1 -> z0)
    [15, 8], [15, 9], [15, 10], [15, 11],
    // Floresta Norte -> Acampamento B (z+1 -> z+2)
    [22, 6], [23, 6], [24, 6], [22, 7], [23, 7], [24, 7],
    // Rampa escavada do Acampamento B -> Clareira D (z+2 -> z+1 -> z0)
    [24, 10], [24, 11], [24, 12], [24, 13],
    // Descida Leste do Acampamento B -> Setor F (z+2 -> z+1 -> z0)
    [34, 9], [34, 10], [34, 11], [34, 12],
    // Bordas transitáveis das crateras (D e F)
    [15, 14], [17, 14], [16, 13], [16, 15],
    [21, 13], [23, 13], [22, 12], [22, 14],
    [22, 17], [24, 17], [23, 16], [23, 18],
    [31, 18], [32, 18], [33, 18], [34, 21], [34, 22]
  ];
  rampCoords.forEach(([rx, ry]) => {
    if (ry >= 0 && ry < GRID_H && rx >= 0 && rx < GRID_W) {
      meta[ry][rx].ramp = true;
      meta[ry][rx].cliff = false;
    }
  });

  // Escarpas verticais intransponíveis (cliff)
  // 1. Escarpa sul do Acampamento Militar B sobre a Clareira D
  for (let x = 25; x <= 37; x++) {
    meta[10][x].cliff = true;
    meta[10][x].ramp = false;
  }
  // 2. Paredes laterais profundas da Ravina C (exceto na ponte y=16)
  for (let y = 11; y <= 20; y++) {
    if (y === 16) continue;
    meta[y][3].cliff = true;
    meta[y][6].cliff = true;
  }

  return meta;
}

function getTileMeta(battle, gx, gy) {
  const ix = Math.floor(gx);
  const iy = Math.floor(gy);
  if (!battle || Number.isNaN(ix) || Number.isNaN(iy) || iy < 0 || iy >= GRID_H || ix < 0 || ix >= GRID_W) {
    return { sector: "D", sectorName: SECTOR_LABELS_V2.D, z: 0, terrain: "grass", ramp: false, cliff: false, blocksLOS: false };
  }
  if (battle.terrainMeta && battle.terrainMeta[iy] && battle.terrainMeta[iy][ix]) {
    return battle.terrainMeta[iy][ix];
  }
  const z = getTileElevation(battle, ix, iy);
  const t = battle.grid && battle.grid[iy] ? battle.grid[iy][ix] : 0;
  return {
    sector: "D",
    sectorName: SECTOR_LABELS_V2.D,
    z,
    terrain: "grass",
    ramp: false,
    cliff: false,
    blocksLOS: t === 3
  };
}

function canStepBetweenCells(battle, x1, y1, x2, y2) {
  if (!battle || !battle.grid) return false;
  if (x2 < 0 || x2 >= GRID_W || y2 < 0 || y2 >= GRID_H) return false;
  if (battle.grid[y2][x2] === 3) return false;

  const fromMeta = getTileMeta(battle, x1, y1);
  const toMeta = getTileMeta(battle, x2, y2);

  if (toMeta.cliff && !toMeta.ramp) return false;

  const dz = Math.abs((toMeta.z || 0) - (fromMeta.z || 0));
  if (dz === 0) return true;
  if (dz === 1) {
    return Boolean(
      fromMeta.ramp ||
      toMeta.ramp ||
      fromMeta.terrain === "crater" ||
      toMeta.terrain === "crater" ||
      fromMeta.terrain === "bridge" ||
      toMeta.terrain === "bridge"
    );
  }
  return false;
}

function getReachableTiles(battle, unit) {
  const reachable = new Map();
  if (!battle || !unit) return reachable;
  const maxStep = getUnitMoveRange(unit);
  if (maxStep <= 0) return reachable;

  const occupied = new Set();
  (battle.units || []).forEach((u) => { if (u.hp > 0 && u.id !== unit.id) occupied.add(`${u.x},${u.y}`); });
  (battle.enemies || []).forEach((e) => { if (e.hp > 0) occupied.add(`${e.x},${e.y}`); });
  (battle.hostages || []).forEach((h) => { if (!h.rescued) occupied.add(`${h.x},${h.y}`); });

  const queue = [{ x: unit.x, y: unit.y, dist: 0 }];
  const visited = new Map([[`${unit.x},${unit.y}`, 0]]);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.dist >= maxStep) continue;

    for (const [dx, dy] of dirs) {
      const nx = cur.x + dx;
      const ny = cur.y + dy;
      const key = `${nx},${ny}`;
      if (nx < 0 || nx >= GRID_W || ny < 0 || ny >= GRID_H) continue;
      if (occupied.has(key)) continue;
      if (!canStepBetweenCells(battle, cur.x, cur.y, nx, ny)) continue;

      const nextDist = cur.dist + 1;
      const prevDist = visited.get(key);
      if (prevDist === undefined || nextDist < prevDist) {
        visited.set(key, nextDist);
        reachable.set(key, nextDist);
        queue.push({ x: nx, y: ny, dist: nextDist });
      }
    }
  }
  return reachable;
}

function hasLineOfSight3D(battle, ax, ay, tx, ty) {
  if (!battle) return true;
  if (ax === tx && ay === ty) return true;

  const startMeta = getTileMeta(battle, ax, ay);
  const endMeta = getTileMeta(battle, tx, ty);
  const targetCover = getTileCoverAt(battle, tx, ty);

  const eyeZ = (startMeta.z || 0) + 0.65;
  const targetZ = (endMeta.z || 0) + (targetCover === 2 ? 0.22 : 0.45);

  const steps = Math.max(Math.abs(tx - ax), Math.abs(ty - ay)) * 2;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const cx = Math.round(ax + (tx - ax) * t);
    const cy = Math.round(ay + (ty - ay) * t);
    if ((cx === ax && cy === ay) || (cx === tx && cy === ty)) continue;

    const midMeta = getTileMeta(battle, cx, cy);
    const rayZ = eyeZ + (targetZ - eyeZ) * t;
    const tileType = battle.grid && battle.grid[cy] ? battle.grid[cy][cx] : 0;
    const obstacleHeight = (tileType === 3 || midMeta.blocksLOS) ? 1.4 : (tileType === 2 ? 0.75 : 0);
    const topZ = (midMeta.z || 0) + obstacleHeight;

    if (topZ > rayZ + 0.15) {
      return false;
    }
  }
  return true;
}

function getUnitSightRange(unit, battle) {
  if (!unit) return 8;
  const baseSight = unit.role === "Atirador de Elite" ? 13 : unit.role === "Reconhecimento" ? 11 : 9;
  const z = getTileElevation(battle, unit.x, unit.y);
  const highGroundBonus = z > 0 ? z * 2 : 0;
  return baseSight + highGroundBonus;
}

function createMissionMap(missionIndex) {
  const grid = Array.from({ length: GRID_H }, () => Array(GRID_W).fill(0));

  if (missionIndex === 0) {
    // MISSÃO 01 — Distribuição topológica V2 fiel ao mapa tático de 6 setores (40x30)
    const inBounds = (x, y) => x >= 0 && x < GRID_W && y >= 0 && y < GRID_H;
    const put = (x, y, type) => { if (inBounds(x, y)) grid[y][x] = type; };
    const road = new Set();

    const addPath = (x1, y1, x2, y2, width = 1) => {
      let x = x1, y = y1;
      const dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1);
      while (true) {
        for (let oy = -width; oy <= width; oy++) {
          for (let ox = -width; ox <= width; ox++) {
            if (Math.abs(ox) + Math.abs(oy) <= width + 1) road.add(`${x + ox},${y + oy}`);
          }
        }
        if (x === x2 && y === y2) break;
        if (x !== x2) x += dx;
        if (y !== y2) y += dy;
      }
    };
    const isRoad = (x, y) => road.has(`${x},${y}`);

    const scatterOrganic = (x1, y1, x2, y2, type, densityPct, seed) => {
      for (let y = y1; y <= y2; y++) {
        for (let x = x1; x <= x2; x++) {
          if (isRoad(x, y)) continue;
          const h = ((x * 73 + y * 137 + seed * 31) ^ (x * 19)) % 100;
          if (Math.abs(h) < densityPct) put(x, y, type);
        }
      }
    };

    // 1. ROTAS TÁTICAS V2 (Interligam os 6 setores A-F + Inserção Militar)
    // Saída do Heliporto (INSERT) para Oeste (Ponte da Ravina C) e Sul (Floresta Sul E)
    addPath(6, 25, 6, 20, 1);
    addPath(6, 20, 6, 16, 1);
    // Ponte sobre a Ravina C (y=16, x=2..8) -> Entrada Oeste da Clareira D
    addPath(2, 16, 12, 16, 0);
    // Rota Norte Protegida: Ravina Norte -> Floresta Norte A -> Acampamento B
    addPath(6, 15, 6, 8, 1);
    addPath(6, 8, 13, 6, 1);
    addPath(13, 6, 23, 6, 1);
    addPath(23, 6, 30, 6, 1);
    // Rampa Norte para Clareira D (x=15, y=7..12)
    addPath(15, 7, 15, 12, 0);
    // Rampa Escavada do Acampamento B -> Clareira D (x=24, y=7..14)
    addPath(24, 7, 24, 14, 0);
    // Estrada Central pela Clareira D -> Entrada do Setor F
    addPath(11, 15, 31, 16, 1);
    // Rota Sul de Flanqueamento: Inserção -> Floresta Sul E -> Setor F
    addPath(8, 24, 16, 23, 1);
    addPath(16, 23, 25, 23, 1);
    addPath(25, 23, 33, 23, 1);
    // Ligações Transversais Floresta Sul E <-> Clareira D
    addPath(14, 17, 14, 23, 0);
    addPath(21, 17, 21, 23, 0);
    // Descida Leste: Acampamento B -> Setor F
    addPath(34, 7, 34, 16, 0);

    // 2. SETOR A — Floresta Norte (NW: x 0..22, y 0..9): Densidade alta de pinheiros e rochas
    scatterOrganic(0, 0, 22, 9, 3, 44, 11);
    scatterOrganic(1, 1, 21, 9, 2, 22, 23);

    // 3. SETOR B — Acampamento Militar Abandonado (NE: x 24..39, y 0..10)
    [
      [25, 2, 3], [27, 2, 3], [31, 2, 3], [35, 2, 3], [37, 3, 3],
      [25, 4, 4], [26, 4, 1], [35, 4, 4], [36, 5, 2],
      [26, 8, 1], [27, 8, 1], [31, 8, 1], [32, 8, 4], [36, 8, 2],
      [28, 4, 4], [33, 5, 1], [37, 6, 4]
    ].forEach(([x, y, t]) => { if (!isRoad(x, y)) put(x, y, t); });

    // 4. SETOR C — Ravina Florestal (W: x 0..10, y 10..21): Rochedos e troncos nas margens
    scatterOrganic(0, 10, 2, 21, 2, 42, 37);
    scatterOrganic(7, 10, 10, 21, 2, 34, 41);

    // 5. SETOR D — Clareira Central (Centro: x 11..27, y 11..19)
    [
      [14, 12, 1], [18, 11, 2], [23, 12, 1],
      [15, 18, 1], [21, 18, 2], [25, 17, 1],
      [19, 14, 1]
    ].forEach(([x, y, t]) => { if (!isRoad(x, y)) put(x, y, t); });

    // 6. SETOR E — Floresta Sul (S: x 10..28, y 20..29)
    scatterOrganic(10, 20, 28, 29, 3, 42, 53);
    scatterOrganic(10, 20, 28, 29, 2, 20, 59);

    // 7. SETOR F — Local de Impacto Alienígena (SE: x 29..39, y 17..29)
    [
      [30, 15, 2], [32, 15, 4], [37, 15, 2], [38, 21, 4],
      [30, 22, 1], [31, 25, 4], [37, 22, 2],
      [31, 27, 2], [35, 27, 4], [37, 27, 2], [38, 25, 4]
    ].forEach(([x, y, t]) => { if (!isRoad(x, y)) put(x, y, t); });

    // 8. INSERÇÃO MILITAR / HELIPORTO (SW: x 1..9, y 22..28)
    for (let y = 22; y <= 28; y++) {
      for (let x = 1; x <= 9; x++) put(x, y, 0);
    }
    [
      [1, 22, 4], [2, 22, 4], [3, 22, 4], [8, 22, 4], [9, 22, 4],
      [1, 28, 4], [2, 28, 4], [8, 28, 4], [9, 27, 2]
    ].forEach(([x, y, t]) => put(x, y, t));

    // Garantir que todas as rotas principais e posições críticas estão livres
    road.forEach((key) => {
      const [x, y] = key.split(",").map(Number);
      if (inBounds(x, y)) put(x, y, 0);
    });

    // Spawn da equipa, patrulhas inimigas e reféns [SOS] sempre desimpedidos
    [
      [4, 25], [5, 25], [4, 26], [6, 26], [7, 25],
      [13, 6], [29, 6], [7, 16], [20, 15], [24, 23], [35, 22],
      [17, 14], [27, 23]
    ].forEach(([x, y]) => put(x, y, 0));

    return grid;
  }

  // Restantes missões mantêm o desenho tático-base
  [[8,5,4],[8,6,1],[8,7,2],[8,10,1],[8,13,4],[8,16,1],
   [17,4,2],[17,8,4],[17,12,4],[17,16,2],[5,3,3],[34,25,3]].forEach(([x,y,t]) => { grid[y][x] = t; });
  if (missionIndex >= 2) { grid[12][25] = 3; grid[18][25] = 3; grid[14][18] = 1; }
  if (missionIndex >= 5) { grid[13][28] = 2; grid[14][28] = 2; grid[7][20] = 4; grid[22][20] = 4; }
  if (missionIndex >= 8) { grid[3][30] = 2; grid[25][30] = 2; grid[5][20] = 1; grid[24][20] = 1; }
  return grid;
}

function createMissionElevation(missionIndex, grid) {
  const elev = Array.from({ length: GRID_H }, () => Array(GRID_W).fill(0));
  if (missionIndex === 0) {
    // 1. INSERÇÃO MILITAR / HELIPORTO (SW): plataforma elevada z = +1
    for (let y = 22; y <= 28; y++) {
      for (let x = 1; x <= 9; x++) {
        elev[y][x] = 1;
      }
    }

    // 2. SETOR A — FLORESTA NORTE (NW): encosta elevada z = +1 / cumeada z = +2
    for (let y = 0; y <= 9; y++) {
      for (let x = 0; x <= 23; x++) {
        elev[y][x] = (y <= 4 || x <= 5) ? 2 : 1;
      }
    }
    // Transição suave na saída sul da Floresta Norte
    for (let x = 7; x <= 22; x++) {
      elev[9][x] = 1;
    }

    // 3. SETOR B — ACAMPAMENTO MILITAR (NE): planalto elevado z = +2
    for (let y = 0; y <= 10; y++) {
      for (let x = 24; x <= 39; x++) {
        elev[y][x] = 2;
      }
    }
    // Degrau intermédio z = +1 nas rampas de acesso ao Acampamento B
    elev[11][24] = 1;
    elev[12][24] = 1;
    elev[10][34] = 1;
    elev[11][34] = 1;

    // 4. SETOR C — RAVINA FLORESTAL (W): trincheira profunda z = -2 com ponte em y = 16 (z = 0)
    for (let y = 11; y <= 20; y++) {
      for (let x = 3; x <= 6; x++) {
        elev[y][x] = (y === 16) ? 0 : -2;
      }
    }

    // 5. SETOR D — CLAREIRA CENTRAL: cota 0 com 3 crateras táticas (z = -1)
    [
      [16, 14],
      [22, 13],
      [23, 17]
    ].forEach(([cx, cy]) => {
      if (elev[cy] && typeof elev[cy][cx] === "number") elev[cy][cx] = -1;
    });

    // 6. SETOR E — FLORESTA SUL: depressão lamacenta z = -1 no sul profundo
    for (let y = 26; y <= 28; y++) {
      for (let x = 15; x <= 24; x++) {
        if (grid[y][x] !== 3) elev[y][x] = -1;
      }
    }

    // 7. SETOR F — ZONA DE IMPACTO ALIENÍGENA (SE): cratera principal z = -2 / borda z = -1
    for (let y = 15; y <= 23; y++) {
      for (let x = 31; x <= 38; x++) {
        const d = Math.hypot(x - 34, y - 18);
        if (d <= 2.3) elev[y][x] = -2;
        else if (d <= 4.1 && grid[y][x] !== 3) elev[y][x] = -1;
      }
    }
  } else {
    for (let y = 2; y <= 5; y++) for (let x = 8; x <= 13; x++) if (grid[y][x] !== 3) elev[y][x] = 1;
    for (let y = 20; y <= 25; y++) for (let x = 25; x <= 30; x++) if (grid[y][x] !== 3) elev[y][x] = 1;
    if (missionIndex >= 4) { elev[3][10] = 2; elev[23][28] = 2; }
  }
  return elev;
}

function getTileElevation(battle, gx, gy) {
  if (!battle || !battle.elevation) return 0;
  const ix = Math.floor(gx);
  const iy = Math.floor(gy);
  if (Number.isNaN(ix) || Number.isNaN(iy) || iy < 0 || iy >= GRID_H || ix < 0 || ix >= GRID_W) return 0;
  const row = battle.elevation[iy];
  return row ? (row[ix] || 0) : 0;
}

function getTileCoverAt(battle, x, y) {
  if (!battle || !battle.grid) return 0;
  let best = 0;
  const dirs = [
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ];
  for (const [dx, dy] of dirs) {
    const nx = x + dx;
    const ny = y + dy;
    if (nx >= 0 && nx < GRID_W && ny >= 0 && ny < GRID_H) {
      const t = battle.grid[ny][nx];
      if (t === 2 && best < 2) best = 2;
      else if ((t === 1 || t === 4) && best < 1) best = 1;
    }
  }
  // Crateras no chão oferecem cobertura baixa natural (1)
  const meta = getTileMeta(battle, x, y);
  if (meta && meta.terrain === "crater" && best < 1) {
    best = 1;
  }
  return best;
}

function startMission(mission, missionIndex = 0) {
  syncUnitStatsWithBase();

  let activeSquad = state.roster.filter((u) => state.selectedSquadIds.includes(u.id) && u.status !== "FERIDO");
  if (!activeSquad.length) {
    activeSquad = state.roster.slice(0, 4).map((u) => ({ ...u, status: "PRONTO", hp: u.maxHp }));
    state.selectedSquadIds = activeSquad.map((u) => u.id);
  }

  const medbayBonusKits = getBuildingLevel("b-medbay");
  initSheet1FullMapAsset();
  const startPositions = missionIndex === 0
    ? [
        [4, 25], [5, 25], [4, 26], [6, 26], [7, 25]
      ]
    : [
        [0, 2], [0, 4], [0, 6], [0, 8], [1, 5]
      ];

  const units = activeSquad.map((u, idx) => {
    const pos = startPositions[idx] || [0, idx % GRID_H];
    return {
      ...u,
      side: "player",
      x: pos[0],
      y: pos[1],
      hp: u.hp > 0 ? u.hp : u.maxHp,
      ap: u.maxAp,
      ammo: u.maxAmmo,
      frags: u.frags ?? 1,
      smokes: u.smokes ?? 1,
      medkits: (u.medkits ?? 1) + medbayBonusKits,
      overwatch: false,
      hunker: false,
      crouched: false,
      stunned: false
    };
  });

  const enemyPositions = missionIndex === 0
    ? [
        [13, 6],  // Patrulha na rota norte (Setor A)
        [29, 6],  // Guarda o acampamento abandonado (Setor B)
        [7, 16],  // Cabeceira leste da ponte da ravina (Setor C)
        [20, 15], // Contacto na clareira central (Setor D)
        [24, 23], // Patrulha na rota sul (Setor E)
        [35, 22]  // Defesa junto à cratera de impacto (Setor F)
      ]
    : [
        [10, 2], [11, 4], [10, 6], [12, 8], [11, 10], [12, 5]
      ];

  const enemies = mission.enemies.map((archId, idx) => {
    const arch = ENEMY_ARCHETYPES[archId] || ENEMY_ARCHETYPES.scout;
    const pos = enemyPositions[idx] || [10, idx % GRID_H];
    const scaleFactor = 1 + missionIndex * 0.05;
    const maxHp = Math.round(arch.maxHp * scaleFactor);
    return {
      id: `en-${mission.id}-${idx}`,
      name: `${arch.name.toUpperCase()} ${idx + 1}`,
      archetypeId: arch.id,
      role: arch.role,
      side: "enemy",
      x: pos[0],
      y: pos[1],
      hp: maxHp,
      maxHp,
      damage: Math.round(arch.damage * (1 + missionIndex * 0.035)),
      armor: arch.armor,
      aim: arch.aim,
      moveRange: arch.moveRange,
      ap: 2,
      maxAp: 2,
      overwatch: false,
      hunker: false,
      stunned: false
    };
  });

  const hostages = missionIndex === 0
    ? [
        {
          id: "hostage-01",
          name: "CABO RUI SANTOS",
          role: "Reconhecimento",
          x: 17,
          y: 14,
          hp: 65,
          maxHp: 85,
          aim: 78,
          rescued: false
        },
        {
          id: "hostage-02",
          name: "TEN. SARA LOPES",
          role: "Médico",
          x: 27,
          y: 23,
          hp: 70,
          maxHp: 90,
          aim: 75,
          rescued: false
        }
      ]
    : [];

  state.battle = {
    mission,
    missionIndex,
    turn: 1,
    phase: "player",
    mode: "normal",
    camera: { x: 0, y: 0 },
    zoom: 1.0,
    targetZoom: 1.0,
    panX: 0,
    panY: 0,
    targetPanX: 0,
    targetPanY: 0,
    hoveredEnemyId: null,
    grid: createMissionMap(missionIndex),
    elevation: null,
    vfxQueue: [],
    smokes: [],
    hoverTile: null,
    units,
    enemies,
    hostages,
    selectedUnitId: null,
    selectedTargetId: enemies[0] ? enemies[0].id : null,
    log: missionIndex === 0
      ? `Missão 01: Primeiro Contacto (40x30) — Explora os seis setores, flanqueia as patrulhas e resgata os 2 colegas [SOS]!`
      : `Missão ${formatMissionNumber(mission.number)}: ${mission.title} — Toca num operacional para abrir as ordens flutuantes ou arrasta o plano isométrico.`
  };

  state.battle.elevation = createMissionElevation(missionIndex, state.battle.grid);
  state.battle.terrainMeta = createMissionTerrainMeta(missionIndex, state.battle.grid, state.battle.elevation);
  goToScreen("tactical");
}

function getUnitMoveRange(unit) {
  if (!unit) return 0;
  let range = unit.crouched ? 2 : 4;
  if (unit.stunned) range = Math.max(1, range - 1);
  return range;
}

function toggleCrouchSelectedUnit() {
  const b = state.battle;
  if (!b || b.phase !== "player") return;
  const unit = getSelectedUnit();
  if (!unit || unit.ap < 1) {
    addBattleLog("Sem PA para alterar a postura.");
    return;
  }
  unit.ap -= 1;
  unit.crouched = !unit.crouched;
  if (unit.crouched) {
    unit.hunker = true;
    addBattleLog(`${unit.name} agachou-se (MOV CAUTELOSO: 2 casas, maior proteção).`);
  } else {
    unit.hunker = false;
    addBattleLog(`${unit.name} levantou-se (CORRER: 4 casas de alcance).`);
  }
  renderBattle();
}

function hideFloatingOrdersNow() {
  const pop = document.getElementById("floating-unit-orders");
  if (pop) {
    pop.style.setProperty("display", "none", "important");
  }
}

function toggleMoveModeSelectedUnit() {
  const b = state.battle;
  if (!b || b.phase !== "player") return;
  const unit = getSelectedUnit();
  if (!unit) {
    addBattleLog("Seleciona primeiro um operacional.");
    return;
  }
  if (unit.ap < 1) {
    addBattleLog(`${unit.name} não tem PA para mover.`);
    return;
  }
  if (b.mode === "move") {
    b.mode = "normal";
    b.ordersMinimized = false;
    addBattleLog("Modo de movimento cancelado.");
  } else {
    b.mode = "move";
    b.ordersMinimized = true;
    hideFloatingOrdersNow();
    const range = getUnitMoveRange(unit);
    const stanceTxt = unit.crouched ? "agachado/cauteloso" : "de pé/corrida";
    addBattleLog(
      `Modo MOVER ativo (${stanceTxt}, alcance ${range} casas): toca num losango verde no mapa.`
    );
  }
  renderBattle();
}

function panCamera(dx, dy) {
  const b = state.battle;
  if (!b) return;
  const canvas = document.getElementById("iso-battle-canvas");
  const m = canvas ? getIsoMetrics(canvas, true) : null;
  if (!m) return;
  b.panX = (b.panX || 0) + dx * m.tileW * 0.5;
  b.panY = (b.panY || 0) + dy * m.tileH * 0.5;
  clampBattlePan(b, m);
  renderBattle();
}

function centerCameraOnUnit(unit) {
  const b = state.battle;
  if (!b || !unit) return;
  const canvas = document.getElementById("iso-battle-canvas");
  if (!canvas) return;
  const m = getIsoMetrics(canvas, true);
  // Posição relativa ao centro do ecrã para manter a unidade em destaque na área útil
  const isoX = (unit.x - unit.y) * (m.tileW * 0.5);
  const isoY = (unit.x + unit.y) * (m.tileH * 0.5) - getTileElevation(b, unit.x, unit.y) * getElevationStepPx(m);
  const desiredOriginX = m.w * 0.52 - isoX;
  const desiredOriginY = m.h * 0.44 - isoY;
  b.targetPanX = desiredOriginX - m.baseOriginX;
  b.targetPanY = desiredOriginY - m.baseOriginY;
  clampBattlePan(b, m);
  ensureSmoothCameraLoop();
}

let ozSmoothCamActive = false;
function ensureSmoothCameraLoop() {
  if (ozSmoothCamActive) return;
  ozSmoothCamActive = true;
  const tick = () => {
    const b = state.battle;
    if (!b) {
      ozSmoothCamActive = false;
      return;
    }
    const curZ = getBattleZoom(b);
    const tgtZ = typeof b.targetZoom === "number" ? b.targetZoom : curZ;
    const curPx = typeof b.panX === "number" ? b.panX : 0;
    const curPy = typeof b.panY === "number" ? b.panY : 0;
    const tgtPx = typeof b.targetPanX === "number" ? b.targetPanX : curPx;
    const tgtPy = typeof b.targetPanY === "number" ? b.targetPanY : curPy;

    const dz = tgtZ - curZ;
    const dpx = tgtPx - curPx;
    const dpy = tgtPy - curPy;

    if (Math.abs(dz) < 0.002 && Math.abs(dpx) < 0.5 && Math.abs(dpy) < 0.5) {
      b.zoom = tgtZ;
      b.panX = tgtPx;
      b.panY = tgtPy;
      ozSmoothCamActive = false;
      renderBattle();
      return;
    }

    b.zoom = curZ + dz * 0.22;
    b.panX = curPx + dpx * 0.22;
    b.panY = curPy + dpy * 0.22;
    renderBattle();
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function getSelectedUnit() {
  if (!state.battle) return null;
  return state.battle.units.find((u) => u.id === state.battle.selectedUnitId && u.hp > 0) || null;
}

function getSelectedEnemy() {
  if (!state.battle) return null;
  return state.battle.enemies.find((e) => e.id === state.battle.selectedTargetId && e.hp > 0) || null;
}

function isInSmoke(battle, x, y) {
  return (battle.smokes || []).some((s) => s.x === x && s.y === y && s.turns > 0);
}

function estimateUnitDamage(unit, target) {
  if (!unit) return 0;
  const armoryBonus = getBuildingLevel("b-armory") * 4;
  const baseDmg = unit.role === "Atirador de Elite" ? 42 : unit.role === "Pesado" ? 36 : 28;
  const rawDmg = baseDmg + armoryBonus;
  const armorMitigation = target ? Math.floor((target.armor || 0) * 0.45) : 0;
  return Math.max(8, rawDmg - armorMitigation);
}

function calculateHitChance(unit, target, battle) {
  if (!unit || !target) return 0;
  if (battle && !hasLineOfSight3D(battle, unit.x, unit.y, target.x, target.y)) {
    return 0;
  }
  const dist = Math.abs(unit.x - target.x) + Math.abs(unit.y - target.y);
  const cmdBonus = getBuildingLevel("b-command") * 4;
  const maxSight = getUnitSightRange(unit, battle);
  const effectiveDist = Math.max(0, dist - Math.max(0, maxSight - 9));
  let chance = (unit.aim || 75) + cmdBonus - effectiveDist * 3;

  const cover = getTileCoverAt(battle, target.x, target.y);
  if (!unit.hunker && !unit.crouched) {
    if (cover === 1) chance -= target.hunker ? 40 : 25;
    if (cover === 2) chance -= target.hunker ? 55 : 40;
  }
  if (unit.crouched) {
    chance += 4;
  }

  // Vantagem real de altitude V2 (+15% por nível acima, -10% por nível abaixo)
  const elevDiff = getTileElevation(battle, unit.x, unit.y) - getTileElevation(battle, target.x, target.y);
  if (elevDiff > 0) chance += Math.min(25, elevDiff * 15);
  else if (elevDiff < 0) chance += Math.max(-20, elevDiff * 10);

  if (isInSmoke(battle, target.x, target.y)) chance -= 25;
  if (isInSmoke(battle, unit.x, unit.y)) chance -= 15;
  if (unit.stunned) chance -= 15;

  return Math.max(10, Math.min(98, Math.round(chance)));
}

function addBattleLog(msg) {
  if (!state.battle) return;
  state.battle.log = msg;
  const logEl = document.getElementById("battle-log");
  if (logEl) logEl.textContent = msg;
  const liveLogEl = document.getElementById("iso-live-log");
  if (liveLogEl) liveLogEl.textContent = msg;
}

// --- GEOMETRIA ISOMÉTRICA XCOM (2:1) ---

function getBattleZoom(battle) {
  if (!battle || typeof battle.zoom !== "number" || Number.isNaN(battle.zoom)) return 1.0;
  return Math.max(0.22, Math.min(2.8, battle.zoom));
}

function clampBattlePan(battle, m) {
  if (!battle || !m) return;

  // Extensão projetada da grelha isométrica 40x30.
  const boardW = (GRID_W + GRID_H) * (m.tileW * 0.5);
  const boardH = (GRID_W + GRID_H) * (m.tileH * 0.5);

  // Mesmo na vista geral, permitir deslocação vertical e horizontal limitada.
  // Quando há zoom, os limites acompanham a área real do mapa para permitir
  // explorar os quatro extremos sem perder completamente o tabuleiro.
  const maxPanX = Math.max(m.w * 0.20, (boardW - m.w) * 0.5 + m.tileW);
  const maxPanY = Math.max(m.h * 0.20, (boardH - m.h) * 0.5 + m.tileH);

  if (typeof battle.panX !== "number" || Number.isNaN(battle.panX)) battle.panX = 0;
  if (typeof battle.panY !== "number" || Number.isNaN(battle.panY)) battle.panY = 0;

  const clampX = (v) => Math.max(-maxPanX, Math.min(maxPanX, v));
  const clampY = (v) => Math.max(-maxPanY, Math.min(maxPanY, v));

  battle.panX = clampX(battle.panX);
  battle.panY = clampY(battle.panY);

  if (typeof battle.targetPanX === "number") battle.targetPanX = clampX(battle.targetPanX);
  if (typeof battle.targetPanY === "number") battle.targetPanY = clampY(battle.targetPanY);
}

function setBattleZoom(deltaOrFactor, anchorPx = null, anchorPy = null) {
  const b = state.battle;
  if (!b) return;
  const canvas = document.getElementById("iso-battle-canvas");
  const m = canvas ? getIsoMetrics(canvas, true) : null;
  const oldZoom = getBattleZoom(b);
  let nextZoom = typeof deltaOrFactor === "number" && deltaOrFactor < 0.25 && deltaOrFactor > -0.25
    ? oldZoom + deltaOrFactor
    : deltaOrFactor;
  nextZoom = Math.max(0.22, Math.min(2.8, Number(nextZoom.toFixed(2))));
  if (nextZoom === oldZoom) return;

  b.targetZoom = nextZoom;
  if (m) {
    const ax = typeof anchorPx === "number" ? anchorPx : m.w * 0.5;
    const ay = typeof anchorPy === "number" ? anchorPy : m.h * 0.5;
    const ratio = nextZoom / oldZoom;
    const currentOriginX = m.baseOriginX + (b.panX || 0);
    const currentOriginY = m.baseOriginY + (b.panY || 0);
    const targetOriginX = ax - (ax - currentOriginX) * ratio;
    const targetOriginY = ay - (ay - currentOriginY) * ratio;
    const nextTileW = m.tileW * ratio;
    const nextTileH = m.tileH * ratio;
    const nextBoardH = (GRID_W + GRID_H) * nextTileH * 0.5;
    const nextBaseOriginX = m.w * 0.5 + (GRID_H - GRID_W) * (nextTileW * 0.25);
    const nextBaseOriginY = (m.h - nextBoardH) * 0.5 + nextTileH * 0.5;
    b.targetPanX = targetOriginX - nextBaseOriginX;
    b.targetPanY = targetOriginY - nextBaseOriginY;
    const nextBoardW = (GRID_W + GRID_H) * nextTileW * 0.5;
    const nextMaxPanX = Math.max(m.w * 0.20, (nextBoardW - m.w) * 0.5 + nextTileW);
    const nextMaxPanY = Math.max(m.h * 0.20, (nextBoardH - m.h) * 0.5 + nextTileH);
    b.targetPanX = Math.max(-nextMaxPanX, Math.min(nextMaxPanX, b.targetPanX));
    b.targetPanY = Math.max(-nextMaxPanY, Math.min(nextMaxPanY, b.targetPanY));
  }
  ensureSmoothCameraLoop();
}

function resetBattleView() {
  const b = state.battle;
  if (!b) return;
  // Vista geral: enquadra a grelha completa 40x30, sem selecionar um setor.
  b.camera = { x: 0, y: 0 };
  b.targetZoom = 0.24;
  b.targetPanX = 0;
  b.targetPanY = 0;
  ensureSmoothCameraLoop();
}

function getIsoMetrics(canvas, ignoreBattlePan = false) {
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(280, rect.width || canvas.parentElement?.clientWidth || window.innerWidth || 360);
  const h = Math.max(220, rect.height || canvas.parentElement?.clientHeight || window.innerHeight || 420);
  const b = state.battle;
  const zoom = getBattleZoom(b);

  const tacticalTileW = Math.max(28, Math.min(42, w / 10.5));
  const baseTileW = tacticalTileW;
  const tileW = Math.max(6, baseTileW * zoom * (ISO_CONFIG.tileScaleX || 1.0));
  const tileH = Math.max(3, (baseTileW * 0.5) * zoom * (ISO_CONFIG.tileScaleY || 1.0));
  const wallH = Math.max(3, tileH * 1.05);
  const boardPixelH = (GRID_W + GRID_H) * tileH * 0.5;

  const calibOx = (ISO_CONFIG.originX || 0) * zoom;
  const calibOy = (ISO_CONFIG.originY || 0) * zoom;
  const baseOriginX = w * 0.5 + (GRID_H - GRID_W) * (tileW * 0.25) + calibOx;
  const baseOriginY = (h - boardPixelH) * 0.5 + tileH * 0.5 + calibOy;
  const panX = (!ignoreBattlePan && b && typeof b.panX === "number") ? b.panX : 0;
  const panY = (!ignoreBattlePan && b && typeof b.panY === "number") ? b.panY : 0;

  return {
    w, h, zoom, tileW, tileH, wallH,
    baseOriginX, baseOriginY,
    originX: baseOriginX + panX,
    originY: baseOriginY + panY
  };
}

function getElevationStepPx(m) {
  return Math.max(2, Math.round(m.tileH * 0.44 * (ISO_CONFIG.zStepScale || 1.0)));
}

function worldToIso(gx, gy, battle, m, elevOverride = null) {
  const elev = elevOverride !== null ? elevOverride : getTileElevation(battle, gx, gy);
  const elevOffset = elev * getElevationStepPx(m);
  return {
    sx: m.originX + (gx - gy) * (m.tileW * 0.5),
    sy: m.originY + (gx + gy) * (m.tileH * 0.5) - elevOffset,
    baseSy: m.originY + (gx + gy) * (m.tileH * 0.5),
    elev
  };
}

function isoToWorld(px, py, battle, m) {
  const hw = m.tileW * 0.5;
  const hh = m.tileH * 0.5;
  // Picking 2.5D completo: testa de z = +2 até z = -2 para planaltos, crateras e ravina
  for (let testElev = 2; testElev >= -2; testElev--) {
    const adjustedPy = py + testElev * getElevationStepPx(m);
    const u = (px - m.originX) / hw;
    const v = (adjustedPy - m.originY) / hh;
    const gx = Math.floor((u + v) * 0.5 + 0.5);
    const gy = Math.floor((v - u) * 0.5 + 0.5);
    if (gx >= 0 && gx < GRID_W && gy >= 0 && gy < GRID_H) {
      if (getTileElevation(battle, gx, gy) === testElev) {
        return { x: gx, y: gy };
      }
    }
  }
  const u = (px - m.originX) / hw;
  const v = (py - m.originY) / hh;
  const gx = Math.floor((u + v) * 0.5 + 0.5);
  const gy = Math.floor((v - u) * 0.5 + 0.5);
  if (gx < 0 || gx >= GRID_W || gy < 0 || gy >= GRID_H) return null;
  return { x: gx, y: gy };
}

function spawnBattleVfx(vfx) {
  const b = state.battle;
  if (!b) return;
  if (!Array.isArray(b.vfxQueue)) b.vfxQueue = [];
  b.vfxQueue.push({
    ...vfx,
    createdAt: performance.now(),
    duration: vfx.duration || 520
  });
  ensureVfxAnimationLoop();
}

let ozVfxLoopActive = false;
function ensureVfxAnimationLoop() {
  if (ozVfxLoopActive) return;
  ozVfxLoopActive = true;
  const step = () => {
    const b = state.battle;
    if (!b || !Array.isArray(b.vfxQueue) || b.vfxQueue.length === 0) {
      ozVfxLoopActive = false;
      return;
    }
    const now = performance.now();
    b.vfxQueue = b.vfxQueue.filter((item) => now - item.createdAt < item.duration);
    renderBattle();
    if (b.vfxQueue.length > 0) {
      requestAnimationFrame(step);
    } else {
      ozVfxLoopActive = false;
    }
  };
  requestAnimationFrame(step);
}

function drawIsoDiamond(ctx, sx, sy, w, h, fill, stroke, lw = 1.2) {
  const hw = w * 0.5;
  const hh = h * 0.5;
  ctx.beginPath();
  ctx.moveTo(sx, sy - hh);
  ctx.lineTo(sx + hw, sy);
  ctx.lineTo(sx, sy + hh);
  ctx.lineTo(sx - hw, sy);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

function getCellTerrainSurface(battle, gx, gy) {
  const mIdx = battle ? battle.missionIndex : 0;
  if (mIdx === 0) {
    // Rede de trilhos alinhada com createMissionMap
    const segments = [
      [6, 26, 9, 22], [9, 22, 6, 17], [6, 17, 6, 10], [6, 10, 13, 6],
      [13, 6, 23, 6], [23, 6, 29, 6], [9, 12, 16, 10], [16, 10, 25, 9],
      [25, 9, 30, 8], [9, 22, 16, 24], [16, 24, 24, 24], [24, 24, 31, 24],
      [31, 24, 35, 24], [33, 9, 34, 16], [34, 16, 35, 22]
    ];
    const nearSegment = (x1, y1, x2, y2) => {
      const dx = x2 - x1, dy = y2 - y1;
      const len2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((gx - x1) * dx + (gy - y1) * dy) / len2));
      const px = x1 + t * dx, py = y1 + t * dy;
      return Math.hypot(gx - px, gy - py) <= 1.15;
    };
    if (segments.some(([x1, y1, x2, y2]) => nearSegment(x1, y1, x2, y2))) return "dirt_path";

    // Setor B — Acampamento militar abandonado (NE)
    if (gx >= 24 && gy <= 10) return "industrial_yard";

    // Setor C — Ravina ocidental (W)
    if (gx <= 10 && gy >= 10 && gy <= 21) return "rock_ridge";

    // Setor D — Clareira central (terra exposta e crateras)
    if (gx >= 12 && gx <= 27 && gy >= 11 && gy <= 19) return "tactical_earth";

    // Setor F — Local de impacto alienígena (SE)
    if (gx >= 29 && gy >= 19) return "tactical_earth";

    // Inserção militar / Heliporto (SW)
    if (gx >= 1 && gx <= 9 && gy >= 23 && gy <= 29) return "industrial_yard";

    return "forest_ground";
  }

  if (gy === 5 || gy === 6) return "asphalt_road";
  if (gy === 4 || gy === 7) return "concrete_sidewalk";
  if ((gx === 4 || gx === 8) && gy >= 1 && gy <= 10) return "asphalt_road";
  return mIdx >= 6 ? "industrial_yard" : "tactical_earth";
}

function getCoverSnapOffset(battle, gx, gy, w, h) {
  if (!battle || !battle.grid) return { ox: 0, oy: 0, coverLevel: 0 };
  const dirs = [
    { dx: 1, dy: 0, ox: w * 0.13, oy: h * 0.13 },
    { dx: 0, dy: 1, ox: -w * 0.13, oy: h * 0.13 },
    { dx: -1, dy: 0, ox: -w * 0.13, oy: -h * 0.13 },
    { dx: 0, dy: -1, ox: w * 0.13, oy: -h * 0.13 }
  ];
  let best = { ox: 0, oy: 0, coverLevel: 0 };
  for (const d of dirs) {
    const nx = gx + d.dx;
    const ny = gy + d.dy;
    if (nx >= 0 && nx < GRID_W && ny >= 0 && ny < GRID_H) {
      const t = battle.grid[ny][nx];
      const lvl = (t === 2 || t === 3) ? 2 : (t === 1 || t === 4) ? 1 : 0;
      if (lvl > best.coverLevel) {
        best = { ox: d.ox, oy: d.oy, coverLevel: lvl };
      }
    }
  }
  return best;
}

function drawCoverShieldBadge(ctx, sx, sy, coverLevel, isSelected) {
  if (!coverLevel) return;
  const r = 6.2;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(sx, sy - r);
  ctx.lineTo(sx + r * 0.86, sy - r * 0.45);
  ctx.lineTo(sx + r * 0.72, sy + r * 0.55);
  ctx.lineTo(sx, sy + r);
  ctx.lineTo(sx - r * 0.72, sy + r * 0.55);
  ctx.lineTo(sx - r * 0.86, sy - r * 0.45);
  ctx.closePath();

  ctx.fillStyle = isSelected ? "rgba(15, 23, 42, 0.92)" : "rgba(15, 23, 42, 0.78)";
  ctx.fill();
  ctx.strokeStyle = isSelected ? "#4ef2a1" : "#38bdf8";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  if (coverLevel === 2) {
    // Escudo cheio (cobertura alta)
    ctx.fillStyle = isSelected ? "#4ef2a1" : "#38bdf8";
    ctx.fill();
  } else {
    // Meio-escudo (cobertura baixa)
    ctx.beginPath();
    ctx.moveTo(sx, sy - r + 1.2);
    ctx.lineTo(sx + r * 0.75, sy - r * 0.4);
    ctx.lineTo(sx + r * 0.62, sy + r * 0.45);
    ctx.lineTo(sx, sy + r - 1.2);
    ctx.closePath();
    ctx.fillStyle = isSelected ? "#4ef2a1" : "#38bdf8";
    ctx.fill();
  }
  ctx.restore();
}

function drawTacticalCornerBrackets(ctx, sx, sy, w, h, color, lw = 1.6) {
  const hw = w * 0.46;
  const hh = h * 0.46;
  const seg = 0.24;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = "round";

  // Topo
  ctx.beginPath();
  ctx.moveTo(sx - hw * seg, sy - hh * (1 - seg));
  ctx.lineTo(sx, sy - hh);
  ctx.lineTo(sx + hw * seg, sy - hh * (1 - seg));
  // Direita
  ctx.moveTo(sx + hw * (1 - seg), sy - hh * seg);
  ctx.lineTo(sx + hw, sy);
  ctx.lineTo(sx + hw * (1 - seg), sy + hh * seg);
  // Base
  ctx.moveTo(sx + hw * seg, sy + hh * (1 - seg));
  ctx.lineTo(sx, sy + hh);
  ctx.lineTo(sx - hw * seg, sy + hh * (1 - seg));
  // Esquerda
  ctx.moveTo(sx - hw * (1 - seg), sy + hh * seg);
  ctx.lineTo(sx - hw, sy);
  ctx.lineTo(sx - hw * (1 - seg), sy - hh * seg);
  ctx.stroke();
  ctx.restore();
}

function drawContinuousTerrainBackdrop(ctx, battle, m) {
  const hw = m.tileW * 0.5;
  const hh = m.tileH * 0.5;
  const pad = 7;
  const pN = worldToIso(-pad, -pad, battle, m, 0);
  const pE = worldToIso(GRID_W + pad, -pad, battle, m, 0);
  const pS = worldToIso(GRID_W + pad, GRID_H + pad, battle, m, 0);
  const pW = worldToIso(-pad, GRID_H + pad, battle, m, 0);

  const isForest = battle && battle.missionIndex === 0;
  const grad = ctx.createLinearGradient(pN.sx, pN.sy - 40, pS.sx, pS.sy + 40);
  if (isForest) {
    grad.addColorStop(0, "#16261b");
    grad.addColorStop(0.55, "#1f3223");
    grad.addColorStop(1, "#121d15");
  } else {
    grad.addColorStop(0, "#171f28");
    grad.addColorStop(0.55, "#212b36");
    grad.addColorStop(1, "#11171f");
  }

  ctx.beginPath();
  ctx.moveTo(pN.sx, pN.sy - hh);
  ctx.lineTo(pE.sx + hw, pE.sy);
  ctx.lineTo(pS.sx, pS.sy + hh);
  ctx.lineTo(pW.sx - hw, pW.sy);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
}

// ===========================================================================
// MÓDULO DE ATLAS & TILESET LEVEL 01 (assets/maps/level01/)
// ===========================================================================
// Integra diretamente os ficheiros do repositório:
// - assets/maps/level01/sheet1-terrain.json (+ imagem associada no JSON / sheet1-terrain.png)
// - assets/maps/level01/sheet2-objects.json (+ imagem associada no JSON / sheet2-objects.png)
// Mantém compatibilidade retroativa com assets/tiles/ e assets/props/ caso algum frame não exista.
const LEVEL01_ATLAS_DIR = "assets/maps/level01/";
const TERRAIN_ATLAS_JSON = `${LEVEL01_ATLAS_DIR}sheet1-terrain.json`;
const OBJECTS_ATLAS_JSON = `${LEVEL01_ATLAS_DIR}sheet2-objects.json`;

const TILE_BASE_DIR = "assets/tiles/";
const PROP_BASE_DIR = "assets/props/";

const TILE_ASSETS = {
  grass: [`${TILE_BASE_DIR}tile_grass.png`],
  forestFloor: [`${TILE_BASE_DIR}tile_mud.png`, `${TILE_BASE_DIR}tile_trans_grass_mud_edge.png`],
  mud: [`${TILE_BASE_DIR}tile_mud.png`],
  path: [`${TILE_BASE_DIR}tile_path.png`],
  ravine: [`${TILE_BASE_DIR}tile_ravine.png`],
  transGrassMud: [`${TILE_BASE_DIR}tile_trans_grass_mud_edge.png`],
  transPathBend: [`${TILE_BASE_DIR}tile_trans_grass_path_bend.png`],
  transPathCorner: [`${TILE_BASE_DIR}tile_trans_grass_path_corner.png`],
  transPathCross: [`${TILE_BASE_DIR}tile_trans_grass_path_cross.png`],
  crater: [`${TILE_BASE_DIR}tile_trans_mud_crater.png`],
  transMudRavine: [`${TILE_BASE_DIR}tile_trans_mud_ravine_edge.png`]
};

const ALL_FASE1_TILES = [
  "tile_grass.png",
  "tile_mud.png",
  "tile_path.png",
  "tile_ravine.png",
  "tile_trans_grass_mud_edge.png",
  "tile_trans_grass_path_bend.png",
  "tile_trans_grass_path_corner.png",
  "tile_trans_grass_path_cross.png",
  "tile_trans_mud_crater.png",
  "tile_trans_mud_ravine_edge.png"
];

const PROP_ASSETS = {
  pine:   { src: `${PROP_BASE_DIR}prop_pine.png`,   scaleW: 1.06, anchorY: 0.88, allowMirror: true },
  rock:   { src: `${PROP_BASE_DIR}prop_rock.png`,   scaleW: 1.00, anchorY: 0.72, allowMirror: true },
  log:    { src: `${PROP_BASE_DIR}prop_log.png`,    scaleW: 1.02, anchorY: 0.72, allowMirror: true },
  crates: { src: `${PROP_BASE_DIR}prop_crates.png`, scaleW: 1.00, anchorY: 0.74, allowMirror: false }
};

// Mapeamento semântico de aliases para localizar frames dentro de sheet1-terrain.json e sheet2-objects.json
const TERRAIN_FRAME_ALIASES = {
  "tile_grass.png": ["tile_grass", "grass", "relva", "forest_grass", "ground_grass", "tile_0"],
  "tile_mud.png": ["tile_mud", "mud", "dirt", "earth", "soil", "lama", "terra", "tile_1"],
  "tile_path.png": ["tile_path", "path", "trail", "road", "caminho", "trilho", "tile_2"],
  "tile_ravine.png": ["tile_ravine", "ravine", "rock_floor", "cliff", "stone", "ravina", "rocha", "tile_3"],
  "tile_trans_grass_mud_edge.png": ["tile_trans_grass_mud_edge", "grass_mud_edge", "grass_mud", "trans_grass_mud", "edge_grass_mud"],
  "tile_trans_grass_path_bend.png": ["tile_trans_grass_path_bend", "grass_path_bend", "path_bend", "trans_path_bend", "bend"],
  "tile_trans_grass_path_corner.png": ["tile_trans_grass_path_corner", "grass_path_corner", "path_corner", "trans_path_corner", "corner"],
  "tile_trans_grass_path_cross.png": ["tile_trans_grass_path_cross", "grass_path_cross", "path_cross", "trans_path_cross", "cross"],
  "tile_trans_mud_crater.png": ["tile_trans_mud_crater", "mud_crater", "crater", "impact", "cratera"],
  "tile_trans_mud_ravine_edge.png": ["tile_trans_mud_ravine_edge", "mud_ravine_edge", "mud_ravine", "ravine_edge"]
};

const OBJECT_FRAME_ALIASES = {
  pine: ["prop_pine", "pine", "tree_pine", "pine_tree", "tree", "pinheiro", "arvore", "foliage"],
  rock: ["prop_rock", "rock", "boulder", "stone", "rocha", "pedra"],
  log: ["prop_log", "log", "fallen_log", "trunk", "wood", "tronco"],
  crates: ["prop_crates", "crates", "crate", "box", "supply", "barricade", "sandbag", "sandbags", "caixas", "caixa"],
  structure: ["prop_structure", "bunker", "tent", "building", "wall", "container", "ruin", "structure", "estrutura"],
  alienPod: ["prop_pod", "pod", "ufo", "beacon", "crystal", "alien", "wreck", "nave"]
};

const ozAtlasSystem = {
  terrain: {
    jsonPath: TERRAIN_ATLAS_JSON,
    jsonLoaded: false,
    imageReady: false,
    image: null,
    imageSrc: "",
    frames: {},
    orderedFrames: [],
    error: null
  },
  objects: {
    jsonPath: OBJECTS_ATLAS_JSON,
    jsonLoaded: false,
    imageReady: false,
    image: null,
    imageSrc: "",
    frames: {},
    orderedFrames: [],
    error: null
  },
  initialized: false
};

if (typeof window !== "undefined") {
  window.OZ_ATLAS = ozAtlasSystem;
}

const groundTileAssets = {
  images: {},
  loaded: {},
  failed: [],
  renderScheduled: false
};

function scheduleGroundTileRedraw() {
  if (groundTileAssets.renderScheduled) return;
  groundTileAssets.renderScheduled = true;
  requestAnimationFrame(() => {
    groundTileAssets.renderScheduled = false;
    if (typeof state !== "undefined" && state && state.battle && typeof renderBattle === "function") {
      renderBattle();
    }
  });
}

function normalizeAtlasKey(rawKey) {
  return String(rawKey || "")
    .toLowerCase()
    .replace(/^.*[\\/]/, "")
    .replace(/\.(png|jpg|jpeg|webp)$/i, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function parseAtlasJsonData(jsonData, sheetTarget) {
  if (!jsonData || typeof jsonData !== "object") return;

  const framesMap = {};
  const ordered = [];

  const registerFrame = (rawName, entry) => {
    if (!entry || typeof entry !== "object") return;
    const rect = entry.frame || entry;
    const x = Number(rect.x ?? rect.left ?? 0);
    const y = Number(rect.y ?? rect.top ?? 0);
    const w = Number(rect.w ?? rect.width ?? 0);
    const h = Number(rect.h ?? rect.height ?? 0);
    if (w <= 0 || h <= 0) return;

    const sss = entry.spriteSourceSize || null;
    const ss = entry.sourceSize || null;
    const pivot = entry.pivot || entry.anchor || null;

    const record = {
      name: String(rawName),
      x,
      y,
      w,
      h,
      rotated: Boolean(entry.rotated),
      trimmed: Boolean(entry.trimmed && sss && ss),
      trimX: sss ? Number(sss.x || 0) : 0,
      trimY: sss ? Number(sss.y || 0) : 0,
      sourceW: ss ? Number(ss.w || w) : w,
      sourceH: ss ? Number(ss.h || h) : h,
      pivotX: pivot && typeof pivot.x === "number" ? pivot.x : null,
      pivotY: pivot && typeof pivot.y === "number" ? pivot.y : null
    };

    const norm = normalizeAtlasKey(rawName);
    framesMap[norm] = record;
    ordered.push(record);
  };

  if (Array.isArray(jsonData.frames)) {
    jsonData.frames.forEach((item, idx) => {
      const fname = item.filename || item.name || item.id || `frame_${idx}`;
      registerFrame(fname, item);
    });
  } else if (jsonData.frames && typeof jsonData.frames === "object") {
    Object.entries(jsonData.frames).forEach(([fname, item]) => {
      registerFrame(fname, item);
    });
  } else if (jsonData.sprites && typeof jsonData.sprites === "object") {
    Object.entries(jsonData.sprites).forEach(([fname, item]) => {
      registerFrame(fname, item);
    });
  } else if (jsonData.tiles && typeof jsonData.tiles === "object" && !Array.isArray(jsonData.tiles)) {
    Object.entries(jsonData.tiles).forEach(([fname, item]) => {
      registerFrame(fname, item);
    });
  } else {
    // Suporte para dicionário plano { "nome_frame": { "x": ..., "y": ..., "w": ..., "h": ... } }
    Object.entries(jsonData).forEach(([fname, item]) => {
      if (fname === "meta" || fname === "image" || fname === "texture") return;
      if (item && typeof item === "object" && (typeof item.w === "number" || typeof item.width === "number" || item.frame)) {
        registerFrame(fname, item);
      }
    });
  }

  // Suporte adicional para formato tileset por grelha (tilewidth/tileheight/columns)
  if (ordered.length === 0 && Number(jsonData.tilewidth) > 0 && Number(jsonData.tileheight) > 0) {
    const tw = Number(jsonData.tilewidth);
    const th = Number(jsonData.tileheight);
    const cols = Math.max(1, Number(jsonData.columns || 4));
    const count = Math.max(1, Number(jsonData.tilecount || 16));
    for (let i = 0; i < count; i++) {
      const gx = (i % cols) * tw;
      const gy = Math.floor(i / cols) * th;
      registerFrame(`tile_${i}`, { x: gx, y: gy, w: tw, h: th });
    }
  }

  sheetTarget.frames = framesMap;
  sheetTarget.orderedFrames = ordered;
  sheetTarget.jsonLoaded = true;
}

function loadAtlasSheetImage(jsonData, sheetTarget, defaultPngName) {
  const metaImg =
    (jsonData && jsonData.meta && jsonData.meta.image) ||
    (jsonData && (jsonData.image || jsonData.texture || jsonData.spriteSheet)) ||
    defaultPngName;

  const cleanFileName = String(metaImg).split("/").pop();
  const candidates = Array.from(new Set([
    `${LEVEL01_ATLAS_DIR}${metaImg}`,
    `${LEVEL01_ATLAS_DIR}${cleanFileName}`,
    `${LEVEL01_ATLAS_DIR}${defaultPngName}`,
    `${LEVEL01_ATLAS_DIR}${defaultPngName.replace(/\.png$/i, ".webp")}`,
    cleanFileName,
    defaultPngName
  ]));

  let attempt = 0;
  const img = new Image();
  sheetTarget.image = img;

  const tryNextImg = () => {
    if (attempt >= candidates.length) {
      sheetTarget.imageReady = false;
      sheetTarget.error = `Imagem não encontrada (${defaultPngName})`;
      if (typeof console !== "undefined" && console.warn) {
        console.warn("[OPERATION ZERO] Imagem do atlas não encontrada:", candidates[0]);
      }
      return;
    }
    const url = candidates[attempt++];
    sheetTarget.imageSrc = url;
    img.src = url;
  };

  img.onload = () => {
    sheetTarget.imageReady = true;
    sheetTarget.error = null;
    scheduleGroundTileRedraw();
  };
  img.onerror = tryNextImg;
  tryNextImg();
}

function loadLevel01Atlas(jsonUrl, sheetTarget, defaultPngName) {
  if (typeof fetch !== "function") return;
  const fallbackUrls = Array.from(new Set([
    jsonUrl,
    `./${jsonUrl}`,
    jsonUrl.replace("assets/maps/level01/", "maps/level01/")
  ]));

  const attemptFetch = (idx) => {
    if (idx >= fallbackUrls.length) {
      sheetTarget.jsonLoaded = false;
      sheetTarget.error = `JSON não encontrado (${jsonUrl.split("/").pop()})`;
      return;
    }
    fetch(fallbackUrls[idx], { cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        parseAtlasJsonData(data, sheetTarget);
        loadAtlasSheetImage(data, sheetTarget, defaultPngName);
        scheduleGroundTileRedraw();
      })
      .catch(() => {
        attemptFetch(idx + 1);
      });
  };

  attemptFetch(0);
}

function findFrameInAtlas(sheetTarget, aliases, fallbackIndex = -1) {
  if (!sheetTarget || !sheetTarget.jsonLoaded || !sheetTarget.imageReady || !sheetTarget.image) {
    return null;
  }
  const keys = Object.keys(sheetTarget.frames);
  if (!keys.length) return null;

  for (const alias of aliases) {
    const norm = normalizeAtlasKey(alias);
    if (sheetTarget.frames[norm]) {
      return { image: sheetTarget.image, frame: sheetTarget.frames[norm] };
    }
  }

  for (const alias of aliases) {
    const norm = normalizeAtlasKey(alias);
    if (!norm) continue;
    const partialKey = keys.find((k) => k === norm || k.includes(norm) || norm.includes(k));
    if (partialKey && sheetTarget.frames[partialKey]) {
      return { image: sheetTarget.image, frame: sheetTarget.frames[partialKey] };
    }
  }

  if (fallbackIndex >= 0 && sheetTarget.orderedFrames[fallbackIndex]) {
    return { image: sheetTarget.image, frame: sheetTarget.orderedFrames[fallbackIndex] };
  }

  return null;
}

function resolveTerrainAtlasSprite(tilePath) {
  const fileName = String(tilePath || "").split("/").pop();
  const aliases = TERRAIN_FRAME_ALIASES[fileName] || [normalizeAtlasKey(fileName)];
  const fallbackIdx = ALL_FASE1_TILES.indexOf(fileName);
  return findFrameInAtlas(ozAtlasSystem.terrain, aliases, fallbackIdx);
}

function resolveObjectAtlasSprite(propKey) {
  const aliases = OBJECT_FRAME_ALIASES[propKey] || [propKey];
  const orderKeys = ["pine", "rock", "log", "crates", "structure", "alienPod"];
  const fallbackIdx = orderKeys.indexOf(propKey);
  return findFrameInAtlas(ozAtlasSystem.objects, aliases, fallbackIdx);
}

function tryLoadAssetWithFallbacks(primaryPath) {
  if (groundTileAssets.images[primaryPath]) return;
  const fileName = primaryPath.split("/").pop();
  const rawCandidates = [primaryPath];

  if (primaryPath.startsWith("assets/tiles/")) {
    rawCandidates.push(
      `assets/tiles/${fileName}`,
      `assets/Tiles/${fileName}`,
      `tiles/${fileName}`,
      fileName
    );
  } else if (primaryPath.startsWith("assets/props/")) {
    rawCandidates.push(
      `assets/props/${fileName}`,
      `assets/Props/${fileName}`,
      `props/${fileName}`,
      fileName
    );
  }

  const candidates = [];
  Array.from(new Set(rawCandidates)).forEach((c) => {
    candidates.push(c);
    if (c.endsWith(".png")) candidates.push(c.replace(/\.png$/, ".PNG"));
  });

  let attempt = 0;
  const img = new Image();
  groundTileAssets.loaded[primaryPath] = false;
  groundTileAssets.images[primaryPath] = img;

  const loadNext = () => {
    if (attempt >= candidates.length) {
      groundTileAssets.loaded[primaryPath] = false;
      if (!groundTileAssets.failed.includes(primaryPath)) {
        groundTileAssets.failed.push(primaryPath);
      }
      return;
    }
    const url = candidates[attempt++];
    img.src = url;
  };

  img.onload = () => {
    groundTileAssets.loaded[primaryPath] = true;
    groundTileAssets.failed = groundTileAssets.failed.filter((p) => p !== primaryPath);
    scheduleGroundTileRedraw();
  };
  img.onerror = loadNext;
  loadNext();
}

function initGroundTileAssets() {
  if (!ozAtlasSystem.initialized) {
    ozAtlasSystem.initialized = true;
    loadLevel01Atlas(TERRAIN_ATLAS_JSON, ozAtlasSystem.terrain, "sheet1-terrain.png");
    loadLevel01Atlas(OBJECTS_ATLAS_JSON, ozAtlasSystem.objects, "sheet2-objects.png");
  }

  const allAssetPaths = Array.from(new Set([
    ...Object.values(TILE_ASSETS).flat(),
    ...ALL_FASE1_TILES.map((fn) => `${TILE_BASE_DIR}${fn}`),
    ...Object.values(PROP_ASSETS).map((p) => p.src)
  ]));
  allAssetPaths.forEach((srcPath) => {
    tryLoadAssetWithFallbacks(srcPath);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGroundTileAssets);
} else {
  initGroundTileAssets();
}

function cellHash(gx, gy, seed = 1) {
  let h = (gx * 374761393 + gy * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >> 13)) * 1274126177) | 0;
  return ((h ^ (h >> 16)) >>> 0);
}

function getBaseZoneCategory(battle, gx, gy, surfaceType) {
  if (gx < 0 || gx >= GRID_W || gy < 0 || gy >= GRID_H) return "grass";

  const s = surfaceType || getCellTerrainSurface(battle, gx, gy);
  if (s === "dirt_path" || s === "dirt_road" || s === "asphalt_road") return "path";

  const mIdx = battle ? battle.missionIndex : 0;
  if (mIdx === 0) {
    const coarse = cellHash(Math.floor(gx / 3), Math.floor(gy / 3), 917) % 100;
    const detail = cellHash(gx, gy, 919) % 100;
    const patch = coarse * 0.72 + detail * 0.28;

    // Setor C — Ravina rochosa
    if (s === "rock_ridge") {
      if (patch < 68) return "ravine";
      return patch < 86 ? "mud" : "grass";
    }

    // Setor F — Solo queimado/crateras na zona de queda alienígena (SE)
    if (gx >= 29 && gy >= 19) return patch < 86 ? "mud" : "grass";

    // Setor B e Heliporto SW — Solo compactado militar
    if (s === "industrial_yard") return patch < 78 ? "mud" : "grass";

    // Setor D — Clareira Central: maioritariamente terra batida/lama no núcleo com relva nas bordas
    if (gx >= 12 && gx <= 27 && gy >= 11 && gy <= 19) {
      const distCenter = Math.hypot((gx - 19.5) / 7.5, (gy - 15) / 4.2);
      if (distCenter < 0.78) return patch < 76 ? "mud" : "grass";
      return patch < 42 ? "mud" : "grass";
    }

    // Setores A e E — Floresta Norte e Sul: predominância de vegetação/relva com clareiras de terra
    return patch < 28 ? "mud" : "grass";
  }

  return (gx + gy) % 5 === 0 ? "mud" : "grass";
}

function isPathTileAt(battle, gx, gy) {
  if (gx < 0 || gx >= GRID_W || gy < 0 || gy >= GRID_H) return false;
  return getBaseZoneCategory(battle, gx, gy) === "path";
}

function isRavineTileAt(battle, gx, gy) {
  if (gx < 0 || gx >= GRID_W || gy < 0 || gy >= GRID_H) return false;
  return getBaseZoneCategory(battle, gx, gy) === "ravine";
}

function resolveGroundTilePath(battle, gx, gy, surfaceType) {
  const mIdx = battle ? battle.missionIndex : 0;
  const h = cellHash(gx, gy, 31);
  const zone = getBaseZoneCategory(battle, gx, gy, surfaceType);

  // 1. Trilhos e caminhos com deteção automática de cruzamentos, curvas e cantos
  if (zone === "path") {
    const n = isPathTileAt(battle, gx, gy - 1);
    const s = isPathTileAt(battle, gx, gy + 1);
    const w = isPathTileAt(battle, gx - 1, gy);
    const e = isPathTileAt(battle, gx + 1, gy);
    const count = (n ? 1 : 0) + (s ? 1 : 0) + (w ? 1 : 0) + (e ? 1 : 0);

    if (count >= 3) {
      return `${TILE_BASE_DIR}tile_trans_grass_path_cross.png`;
    }
    if (count === 2 && !((n && s) || (w && e))) {
      return (h & 1) === 0
        ? `${TILE_BASE_DIR}tile_trans_grass_path_bend.png`
        : `${TILE_BASE_DIR}tile_trans_grass_path_corner.png`;
    }
    return `${TILE_BASE_DIR}tile_path.png`;
  }

  // 2. Ravina ocidental (Setor C)
  if (zone === "ravine") {
    return `${TILE_BASE_DIR}tile_ravine.png`;
  }

  // 3. Crateras na zona de impacto alienígena (Setor F) e clareira central
  if (mIdx === 0) {
    const isLandingCrater =
      (gx === 35 && gy === 23) ||
      (gx === 33 && gy === 25) ||
      (gx === 37 && gy === 22) ||
      (gx === 19 && gy === 16);
    if (isLandingCrater) {
      return `${TILE_BASE_DIR}tile_trans_mud_crater.png`;
    }
  }

  // 4. Transições automáticas de borda (lama/ravina e relva/lama)
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  if (zone === "mud") {
    for (const [dx, dy] of dirs) {
      if (isRavineTileAt(battle, gx + dx, gy + dy)) {
        return `${TILE_BASE_DIR}tile_trans_mud_ravine_edge.png`;
      }
    }
    for (const [dx, dy] of dirs) {
      const nx = gx + dx;
      const ny = gy + dy;
      if (nx >= 0 && nx < GRID_W && ny >= 0 && ny < GRID_H) {
        if (getBaseZoneCategory(battle, nx, ny) === "grass") {
          return `${TILE_BASE_DIR}tile_trans_grass_mud_edge.png`;
        }
      }
    }
    return `${TILE_BASE_DIR}tile_mud.png`;
  }

  // Zona de relva (padrão)
  for (const [dx, dy] of dirs) {
    const nx = gx + dx;
    const ny = gy + dy;
    if (nx >= 0 && nx < GRID_W && ny >= 0 && ny < GRID_H) {
      const nz = getBaseZoneCategory(battle, nx, ny);
      if (nz === "mud") {
        return `${TILE_BASE_DIR}tile_trans_grass_mud_edge.png`;
      }
    }
  }

  return `${TILE_BASE_DIR}tile_grass.png`;
}

function drawAtlasSubRect(ctx, atlasImg, frame, dx, dy, dw, dh) {
  if (frame.trimmed && frame.sourceW > 0 && frame.sourceH > 0) {
    const scaleX = dw / frame.sourceW;
    const scaleY = dh / frame.sourceH;
    const subX = dx + frame.trimX * scaleX;
    const subY = dy + frame.trimY * scaleY;
    const subW = frame.w * scaleX;
    const subH = frame.h * scaleY;
    ctx.drawImage(atlasImg, frame.x, frame.y, frame.w, frame.h, subX, subY, subW, subH);
  } else {
    ctx.drawImage(atlasImg, frame.x, frame.y, frame.w, frame.h, dx, dy, dw, dh);
  }
}

function drawClippedGroundTile(ctx, sx, sy, w, h, fallbackColor, tilePath, gx = 0, gy = 0) {
  const atlasHit = resolveTerrainAtlasSprite(tilePath);
  const img = !atlasHit && tilePath ? groundTileAssets.images[tilePath] : null;
  const isIndividualReady = Boolean(!atlasHit && tilePath && groundTileAssets.loaded[tilePath] && img && img.complete && img.naturalWidth > 0);

  if (!atlasHit && !isIndividualReady) {
    drawIsoDiamond(ctx, sx, sy, w + 1.2, h + 0.6, fallbackColor, null, 0);
    return false;
  }

  const drawW = w + 1.2;
  const drawH = h + 0.6;
  const isDirectionalTrans = String(tilePath).includes("_trans_");
  const mirrorX = !isDirectionalTrans && ((cellHash(gx, gy, 79) & 1) === 1);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(sx, sy - drawH * 0.5);
  ctx.lineTo(sx + drawW * 0.5, sy);
  ctx.lineTo(sx, sy + drawH * 0.5);
  ctx.lineTo(sx - drawW * 0.5, sy);
  ctx.closePath();
  ctx.clip();

  if (atlasHit) {
    if (mirrorX) {
      ctx.translate(sx, 0);
      ctx.scale(-1, 1);
      drawAtlasSubRect(ctx, atlasHit.image, atlasHit.frame, -drawW * 0.5, sy - drawH * 0.5, drawW, drawH);
    } else {
      drawAtlasSubRect(ctx, atlasHit.image, atlasHit.frame, sx - drawW * 0.5, sy - drawH * 0.5, drawW, drawH);
    }
  } else if (mirrorX) {
    ctx.translate(sx, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(img, -drawW * 0.5, sy - drawH * 0.5, drawW, drawH);
  } else {
    ctx.drawImage(img, sx - drawW * 0.5, sy - drawH * 0.5, drawW, drawH);
  }
  ctx.restore();
  return true;
}

function isFullMapBackgroundActive() {
  if (!ozSheet1FullMap.loaded || !ozSheet1FullMap.image) return false;
  if (ISO_CONFIG.bgMode === "procedural") return false;
  return true;
}

function drawIsoTerrainColumn(ctx, sx, sy, w, h, elev, surfaceType, gx, gy, canMoveHere, isMoveMode, smokeHere, coverAtMoveTile) {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const stepPx = Math.max(2, Math.round(h * 0.44 * (ISO_CONFIG.zStepScale || 1.0)));
  const hash = ((gx * 73 + gy * 37 + (gx ^ gy) * 13) % 29);
  const battle = state.battle;
  const tileMeta = getTileMeta(battle, gx, gy);
  const useSheet1Img = isFullMapBackgroundActive();

  if (!useSheet1Img) {
    const frontLeftElev = gy + 1 < GRID_H ? getTileElevation(battle, gx, gy + 1) : Math.min(0, elev);
    const frontRightElev = gx + 1 < GRID_W ? getTileElevation(battle, gx + 1, gy) : Math.min(0, elev);
    const backLeftElev = gx > 0 ? getTileElevation(battle, gx - 1, gy) : elev;
    const backRightElev = gy > 0 ? getTileElevation(battle, gx, gy - 1) : elev;

    // Faces frontais expostas (quando o tile atual está acima dos vizinhos frontais)
    if (elev > frontLeftElev) {
      const depthPx = (elev - frontLeftElev) * stepPx;
      ctx.beginPath();
      ctx.moveTo(sx - hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx, sy + hh + depthPx);
      ctx.lineTo(sx - hw, sy + depthPx);
      ctx.closePath();
      ctx.fillStyle = tileMeta.cliff ? "#474038" : surfaceType === "rock_ridge" ? "#3b3833" : "#2d353a";
      ctx.fill();
    }

    if (elev > frontRightElev) {
      const depthPx = (elev - frontRightElev) * stepPx;
      ctx.beginPath();
      ctx.moveTo(sx + hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx, sy + hh + depthPx);
      ctx.lineTo(sx + hw, sy + depthPx);
      ctx.closePath();
      ctx.fillStyle = tileMeta.cliff ? "#2b2621" : surfaceType === "rock_ridge" ? "#24221f" : "#1d2327";
      ctx.fill();
    }

    // Paredes interiores de depressão (crateras e ravina z < 0)
    if (elev < 0 && backLeftElev > elev) {
      const rimPx = (backLeftElev - elev) * stepPx;
      ctx.beginPath();
      ctx.moveTo(sx - hw, sy);
      ctx.lineTo(sx, sy - hh);
      ctx.lineTo(sx, sy - hh - rimPx);
      ctx.lineTo(sx - hw, sy - rimPx);
      ctx.closePath();
      ctx.fillStyle = tileMeta.terrain === "alien" ? "#2a2033" : "#26211c";
      ctx.fill();
    }
    if (elev < 0 && backRightElev > elev) {
      const rimPx = (backRightElev - elev) * stepPx;
      ctx.beginPath();
      ctx.moveTo(sx, sy - hh);
      ctx.lineTo(sx + hw, sy);
      ctx.lineTo(sx + hw, sy - rimPx);
      ctx.lineTo(sx, sy - hh - rimPx);
      ctx.closePath();
      ctx.fillStyle = tileMeta.terrain === "alien" ? "#1e1626" : "#1c1814";
      ctx.fill();
    }

    // Paleta de materiais militares coerentes com variação natural
    const palette = {
      forest_ground: ["#243827", "#29402c", "#213324"],
      dirt_road: ["#4b3c2b", "#534330", "#443627"],
      dirt_path: ["#3d3427", "#443a2c", "#372f23"],
      rock_ridge: ["#3d4248", "#464c52", "#35393e"],
      asphalt_road: ["#22272f", "#272d36", "#1e232a"],
      concrete_sidewalk: ["#4a535e", "#525c68", "#424a54"],
      industrial_yard: ["#2e353e", "#353d47", "#282e36"],
      tactical_earth: ["#2b332c", "#313a32", "#262d27"]
    };
    const pair = palette[surfaceType] || palette.tactical_earth;
    const baseFill = pair[hash % pair.length];

    const tilePath = resolveGroundTilePath(battle, gx, gy, surfaceType);
    const drewSpriteTile = drawClippedGroundTile(ctx, sx, sy, w, h, baseFill, tilePath, gx, gy);

    if (!drewSpriteTile) {
      if (tileMeta.terrain === "bridge") {
        drawIsoDiamond(ctx, sx, sy, w * 0.96, h * 0.96, "#5c4328", "#8c673e", 1.1);
      } else if (tileMeta.terrain === "helipad") {
        drawIsoDiamond(ctx, sx, sy, w * 0.98, h * 0.98, "#333c47", "rgba(250, 204, 21, 0.35)", 0.9);
      } else if (tileMeta.terrain === "alien") {
        drawIsoDiamond(ctx, sx, sy, w * 0.98, h * 0.98, "#291d36", "rgba(192, 132, 252, 0.25)", 0.8);
      } else if (surfaceType === "dirt_road" || surfaceType === "dirt_path") {
        ctx.strokeStyle = "rgba(38, 26, 15, 0.38)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(sx - hw * 0.5, sy - hh * 0.18);
        ctx.lineTo(sx + hw * 0.45, sy + hh * 0.28);
        ctx.stroke();
      }
    }

    // Marcação sutil de rampa transitável
    if (tileMeta.ramp && w >= 16) {
      drawIsoDiamond(ctx, sx, sy, w * 0.72, h * 0.72, "rgba(250, 204, 21, 0.08)", "rgba(250, 204, 21, 0.26)", 0.8);
    }

    // Perspetiva atmosférica e iluminação direcional suave
    const lightAlpha = Math.max(0, 0.03 - (gx + gy) * 0.0012);
    if (lightAlpha > 0) {
      drawIsoDiamond(ctx, sx, sy, w + 1.4, h + 1.0, `rgba(226, 240, 255, ${lightAlpha.toFixed(4)})`, null, 0);
    }
  } else if (battle && battle.calibOpen && w >= 10) {
    // Grelha fina de calibração sobre a imagem da Folha 1
    drawIsoDiamond(ctx, sx, sy, w, h, null, "rgba(78, 242, 161, 0.18)", 0.65);
  }

  // Fumo tático
  if (smokeHere) {
    drawIsoDiamond(ctx, sx, sy, w * 0.96, h * 0.96, "rgba(203, 213, 225, 0.38)", "rgba(241, 245, 249, 0.55)", 1.0);
  }

  // Posições de movimento válido (respeitando cotas, rampas e escarpas)
  if (canMoveHere) {
    const moveFill = isMoveMode ? "rgba(56, 189, 248, 0.26)" : "rgba(78, 242, 161, 0.16)";
    const moveStroke = isMoveMode ? "rgba(125, 211, 252, 0.92)" : "rgba(78, 242, 161, 0.60)";
    drawIsoDiamond(ctx, sx, sy, w * 0.92, h * 0.92, moveFill, null, 0);
    drawTacticalCornerBrackets(ctx, sx, sy, w, h, moveStroke, isMoveMode ? 1.8 : 1.2);

    if (coverAtMoveTile > 0) {
      drawCoverShieldBadge(ctx, sx, sy - 2, coverAtMoveTile, isMoveMode);
    }
  }
}

function drawIsoBoardSkirt(ctx, battle, m) {
  drawContinuousTerrainBackdrop(ctx, battle, m);
}

function drawMilitaryPropSprite(ctx, sx, sy, w, h, propKey, gx = 0, gy = 0) {
  const spec = PROP_ASSETS[propKey] || { scaleW: 1.02, anchorY: 0.78, allowMirror: true };
  const atlasHit = resolveObjectAtlasSprite(propKey);
  const img = !atlasHit && spec.src ? groundTileAssets.images[spec.src] : null;
  const isIndividualReady = Boolean(!atlasHit && spec.src && groundTileAssets.loaded[spec.src] && img && img.complete && img.naturalWidth > 0);
  if (!atlasHit && !isIndividualReady) return false;

  const drawW = w * spec.scaleW;
  const srcW = atlasHit ? (atlasHit.frame.sourceW || atlasHit.frame.w) : img.naturalWidth;
  const srcH = atlasHit ? (atlasHit.frame.sourceH || atlasHit.frame.h) : img.naturalHeight;
  const aspect = srcH / Math.max(1, srcW);
  const drawH = drawW * aspect;
  const anchorY = (atlasHit && typeof atlasHit.frame.pivotY === "number") ? atlasHit.frame.pivotY : spec.anchorY;
  const mirrorX = spec.allowMirror && ((cellHash(gx, gy, 43) & 1) === 1);

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(sx, sy + h * 0.05, drawW * 0.34, h * 0.26, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(4, 8, 6, 0.50)";
  ctx.fill();

  if (atlasHit) {
    if (mirrorX) {
      ctx.translate(sx, 0);
      ctx.scale(-1, 1);
      drawAtlasSubRect(ctx, atlasHit.image, atlasHit.frame, -drawW * 0.5, sy - drawH * anchorY, drawW, drawH);
    } else {
      drawAtlasSubRect(ctx, atlasHit.image, atlasHit.frame, sx - drawW * 0.5, sy - drawH * anchorY, drawW, drawH);
    }
  } else if (mirrorX) {
    ctx.translate(sx, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(img, -drawW * 0.5, sy - drawH * anchorY, drawW, drawH);
  } else {
    ctx.drawImage(img, sx - drawW * 0.5, sy - drawH * anchorY, drawW, drawH);
  }
  ctx.restore();
  return true;
}

function resolveMilitaryPropKey(tileType, isForestMission, gx, gy) {
  const hVal = cellHash(gx, gy, 19);
  const isCampOrUrban = !isForestMission || (gx >= 24 && gy <= 12);

  // Tile 3 -> Pinheiro (prop_pine / sheet2-objects) nas zonas de floresta; estruturas no acampamento
  if (tileType === 3) {
    if (isForestMission && !isCampOrUrban) return "pine";
    if (!isCampOrUrban) return "pine";
    if (ozAtlasSystem.objects.jsonLoaded && ozAtlasSystem.objects.imageReady) {
      return resolveObjectAtlasSprite("structure") ? "structure" : null;
    }
    return null;
  }

  // Tile 2 -> Rocha (prop_rock) ou Tronco caído (prop_log)
  if (tileType === 2) {
    if (gx <= 11 && gy >= 12 && gy <= 21) return "rock";
    if (gx >= 29 && gy >= 19 && resolveObjectAtlasSprite("alienPod")) return "alienPod";
    return (hVal % 2 === 0) ? "rock" : "log";
  }

  // Tile 4 -> Caixas militares (prop_crates)
  if (tileType === 4) {
    return "crates";
  }

  // Tile 1 -> Cobertura baixa: tronco caído na floresta ou caixas militares
  if (tileType === 1) {
    return (isForestMission && hVal % 2 === 0) ? "log" : "crates";
  }

  return null;
}

function drawIsoCoverBlock(ctx, sx, sy, w, h, wallH, tileType, isForestMission = false, gx = 0, gy = 0) {
  const isBuilding = tileType === 3;
  const isContainerOrWall = tileType === 2;
  const isCrate = tileType === 4;
  const propKey = resolveMilitaryPropKey(tileType, isForestMission, gx, gy);
  if (propKey && drawMilitaryPropSprite(ctx, sx, sy, w, h, propKey, gx, gy)) {
    return;
  }
  const hVal = cellHash(gx, gy, 19);
  const variant = hVal % 4;

  const scale = isBuilding ? 1.04 : isContainerOrWall ? 0.92 : isCrate ? 0.78 : 0.86;
  const cw = w * scale;
  const ch = h * scale;
  const chw = cw * 0.5;
  const chh = ch * 0.5;
  const effWallH = isBuilding ? wallH * 1.95 : isContainerOrWall ? wallH * 1.15 : wallH * 0.62;
  const topY = sy - effWallH;

  // Sombra direcional longa + sombra de contacto densa
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(sx + w * 0.28, sy + h * 0.16, cw * 0.78, ch * 0.52, -0.26, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(8, 12, 10, 0.42)";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(sx, sy + h * 0.03, cw * 0.52, ch * 0.36, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(5, 8, 6, 0.64)";
  ctx.fill();
  ctx.restore();

  // Fallback vetorial apenas caso algum sprite não carregue
  if (isBuilding && isForestMission) {
    ctx.save();
    const trunkH = effWallH * 1.45;
    const trunkW = Math.max(3.2, chw * 0.14);
    ctx.fillStyle = "#342214";
    ctx.fillRect(sx - trunkW, sy - trunkH, trunkW * 2, trunkH);
    ctx.fillStyle = "#18301d";
    ctx.beginPath();
    ctx.moveTo(sx, sy - trunkH * 1.15);
    ctx.lineTo(sx + cw * 0.42, sy - trunkH * 0.25);
    ctx.lineTo(sx - cw * 0.42, sy - trunkH * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }

  if (isContainerOrWall && isForestMission) {
    ctx.save();
    ctx.fillStyle = variant % 2 === 0 ? "#4b504c" : "#4a3522";
    ctx.beginPath();
    ctx.ellipse(sx, sy - chh * 0.2, chw * 0.78, chh * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  if (isCrate || tileType === 1) {
    ctx.save();
    const boxLeft = "#49583e";
    const boxRight = "#303b29";
    const boxTop = "#5f7251";
    const boxTrim = "#8ea37e";

    ctx.beginPath();
    ctx.moveTo(sx - chw, topY);
    ctx.lineTo(sx, topY + chh);
    ctx.lineTo(sx, sy + chh);
    ctx.lineTo(sx - chw, sy);
    ctx.closePath();
    ctx.fillStyle = boxLeft;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sx + chw, topY);
    ctx.lineTo(sx, topY + chh);
    ctx.lineTo(sx, sy + chh);
    ctx.lineTo(sx + chw, sy);
    ctx.closePath();
    ctx.fillStyle = boxRight;
    ctx.fill();

    drawIsoDiamond(ctx, sx, topY, cw, ch, boxTop, boxTrim, 1.0);
    ctx.restore();
    return;
  }

  let leftCol = isBuilding ? "#445045" : "#3d4d3a";
  let rightCol = isBuilding ? "#2b332c" : "#253023";
  let topCol = isBuilding ? "#59685a" : "#50644c";
  let borderCol = isBuilding ? "#889989" : "#7d9678";

  ctx.beginPath();
  ctx.moveTo(sx - chw, topY);
  ctx.lineTo(sx, topY + chh);
  ctx.lineTo(sx, sy + chh);
  ctx.lineTo(sx - chw, sy);
  ctx.closePath();
  ctx.fillStyle = leftCol;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(sx + chw, topY);
  ctx.lineTo(sx, topY + chh);
  ctx.lineTo(sx, sy + chh);
  ctx.lineTo(sx + chw, sy);
  ctx.closePath();
  ctx.fillStyle = rightCol;
  ctx.fill();

  drawIsoDiamond(ctx, sx, topY, cw, ch, topCol, borderCol, 1.1);
}

function getSoldierVisualProfile(unit) {
  const profiles = {
    "op-01": {
      uniform: "#2f3d2e",
      vest: "#4b5563",
      armor: "#374151",
      helmet: "#3f4e3c",
      visor: "#38bdf8",
      pack: "#273026",
      accent: "#4ef2a1",
      weaponType: "rifle",
      helmetType: "tactical",
      bulk: 1.02,
      lean: 0.04
    },
    "op-02": {
      uniform: "#273544",
      vest: "#334155",
      armor: "#475569",
      helmet: "#2c3e50",
      visor: "#7dd3fc",
      pack: "#1e293b",
      accent: "#38bdf8",
      weaponType: "sniper",
      helmetType: "recon",
      bulk: 0.96,
      lean: 0.02
    },
    "op-03": {
      uniform: "#273e3c",
      vest: "#e2e8f0",
      armor: "#0f766e",
      helmet: "#f1f5f9",
      visor: "#2dd4bf",
      pack: "#1e3a38",
      accent: "#2dd4bf",
      weaponType: "rifle",
      helmetType: "medic",
      bulk: 1.0,
      lean: 0.03
    },
    "op-04": {
      uniform: "#3b322c",
      vest: "#57534e",
      armor: "#7c2d12",
      helmet: "#44403c",
      visor: "#fb923c",
      pack: "#292524",
      accent: "#fb923c",
      weaponType: "rifle",
      helmetType: "heavy",
      bulk: 1.08,
      lean: 0.06
    },
    "op-05": {
      uniform: "#3a3628",
      vest: "#52525b",
      armor: "#713f12",
      helmet: "#3f3f46",
      visor: "#facc15",
      pack: "#27272a",
      accent: "#facc15",
      weaponType: "heavy",
      helmetType: "heavy",
      bulk: 1.16,
      lean: 0.07
    },
    "op-06": {
      uniform: "#292538",
      vest: "#3b0764",
      armor: "#581c87",
      helmet: "#1e1b2e",
      visor: "#c084fc",
      pack: "#181524",
      accent: "#c084fc",
      weaponType: "pistol",
      helmetType: "recon",
      bulk: 0.95,
      lean: 0.05
    },
    "op-07": {
      uniform: "#2d3b27",
      vest: "#3f6212",
      armor: "#4d7c0f",
      helmet: "#2a3824",
      visor: "#bef264",
      pack: "#1e291b",
      accent: "#a3e635",
      weaponType: "rifle",
      helmetType: "recon",
      bulk: 0.97,
      lean: 0.05
    },
    "op-08": {
      uniform: "#243b3a",
      vest: "#cbd5e1",
      armor: "#115e59",
      helmet: "#e2e8f0",
      visor: "#5eead4",
      pack: "#1a2f2e",
      accent: "#2dd4bf",
      weaponType: "pistol",
      helmetType: "medic",
      bulk: 0.98,
      lean: 0.02
    },
    "op-09": {
      uniform: "#283444",
      vest: "#475569",
      armor: "#1d4ed8",
      helmet: "#334155",
      visor: "#60a5fa",
      pack: "#1e293b",
      accent: "#60a5fa",
      weaponType: "rifle",
      helmetType: "tactical",
      bulk: 1.03,
      lean: 0.04
    },
    "op-10": {
      uniform: "#28323e",
      vest: "#334155",
      armor: "#3b82f6",
      helmet: "#1e293b",
      visor: "#93c5fd",
      pack: "#17202a",
      accent: "#38bdf8",
      weaponType: "sniper",
      helmetType: "recon",
      bulk: 0.95,
      lean: 0.02
    },
    "op-11": {
      uniform: "#383529",
      vest: "#4b5563",
      armor: "#854d0e",
      helmet: "#374151",
      visor: "#fde047",
      pack: "#26251d",
      accent: "#facc15",
      weaponType: "heavy",
      helmetType: "heavy",
      bulk: 1.14,
      lean: 0.06
    },
    "op-12": {
      uniform: "#2d263d",
      vest: "#4c1d95",
      armor: "#6d28d9",
      helmet: "#231d33",
      visor: "#d8b4fe",
      pack: "#191526",
      accent: "#c084fc",
      weaponType: "rifle",
      helmetType: "recon",
      bulk: 0.96,
      lean: 0.04
    }
  };

  if (unit && profiles[unit.id]) return profiles[unit.id];

  const roleDefaults = {
    "Atirador de Elite": { weaponType: "sniper", helmetType: "recon", uniform: "#273544", vest: "#334155", armor: "#475569", helmet: "#2c3e50", visor: "#7dd3fc", pack: "#1e293b", accent: "#38bdf8", bulk: 0.96, lean: 0.02 },
    "Pesado": { weaponType: "heavy", helmetType: "heavy", uniform: "#3a3628", vest: "#52525b", armor: "#713f12", helmet: "#3f3f46", visor: "#facc15", pack: "#27272a", accent: "#facc15", bulk: 1.15, lean: 0.06 },
    "Médico": { weaponType: "pistol", helmetType: "medic", uniform: "#273e3c", vest: "#e2e8f0", armor: "#0f766e", helmet: "#f1f5f9", visor: "#2dd4bf", pack: "#1e3a38", accent: "#2dd4bf", bulk: 0.99, lean: 0.03 },
    "Demolições": { weaponType: "rifle", helmetType: "heavy", uniform: "#3b322c", vest: "#57534e", armor: "#7c2d12", helmet: "#44403c", visor: "#fb923c", pack: "#292524", accent: "#fb923c", bulk: 1.07, lean: 0.05 },
    "Comando": { weaponType: "pistol", helmetType: "recon", uniform: "#292538", vest: "#3b0764", armor: "#581c87", helmet: "#1e1b2e", visor: "#c084fc", pack: "#181524", accent: "#c084fc", bulk: 0.96, lean: 0.05 }
  };
  return roleDefaults[unit?.role] || {
    weaponType: "rifle",
    helmetType: "tactical",
    uniform: "#2f3d2e",
    vest: "#4b5563",
    armor: "#374151",
    helmet: "#3f4e3c",
    visor: "#38bdf8",
    pack: "#273026",
    accent: "#4ef2a1",
    bulk: 1.0,
    lean: 0.04
  };
}

function drawDetailedWeapon(ctx, sx, shoulderY, dirX, scaleU, weaponType, isAiming, recoil) {
  const kick = recoil * 4.6 * scaleU;
  const baseX = sx + dirX * (2.2 * scaleU) - dirX * kick;
  const baseY = shoulderY + (isAiming ? 2.4 * scaleU : 5.4 * scaleU);
  const angle = isAiming ? -0.14 * dirX : 0.24 * dirX;

  ctx.save();
  ctx.translate(baseX, baseY);
  ctx.rotate(angle);

  if (weaponType === "sniper") {
    const len = 21 * scaleU;
    // Coronha e cano longo de precisão
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 3.2 * scaleU;
    ctx.beginPath();
    ctx.moveTo(-4 * scaleU, 1.5 * scaleU);
    ctx.lineTo(len, -1.2 * scaleU);
    ctx.stroke();

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.6 * scaleU;
    ctx.beginPath();
    ctx.moveTo(-2 * scaleU, 1.0 * scaleU);
    ctx.lineTo(len - 1 * scaleU, -1.1 * scaleU);
    ctx.stroke();

    // Mira telescópica
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 0.9;
    ctx.fillRect(2.5 * scaleU, -4.4 * scaleU, 7.5 * scaleU, 2.4 * scaleU);
    ctx.strokeRect(2.5 * scaleU, -4.4 * scaleU, 7.5 * scaleU, 2.4 * scaleU);
  } else if (weaponType === "heavy") {
    const len = 17.5 * scaleU;
    // Metralhadora pesada / suporte
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.1;
    ctx.fillRect(-2 * scaleU, -2.2 * scaleU, len * 0.78, 5.2 * scaleU);
    ctx.strokeRect(-2 * scaleU, -2.2 * scaleU, len * 0.78, 5.2 * scaleU);

    // Cano duplo/reforçado e tambor/caixa de munições
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2.3 * scaleU;
    ctx.beginPath();
    ctx.moveTo(4 * scaleU, -0.4 * scaleU);
    ctx.lineTo(len, -0.4 * scaleU);
    ctx.stroke();

    ctx.fillStyle = "#334155";
    ctx.fillRect(1.5 * scaleU, 2.8 * scaleU, 4.4 * scaleU, 4.2 * scaleU);
  } else if (weaponType === "pistol") {
    const len = 8.5 * scaleU;
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 3.2 * scaleU;
    ctx.beginPath();
    ctx.moveTo(-1 * scaleU, 0.8 * scaleU);
    ctx.lineTo(len, -0.4 * scaleU);
    ctx.stroke();

    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1.5 * scaleU;
    ctx.beginPath();
    ctx.moveTo(0, 0.5 * scaleU);
    ctx.lineTo(len - 0.5 * scaleU, -0.3 * scaleU);
    ctx.stroke();
  } else {
    // Espingarda de assalto com carregador curvo e mira superior
    const len = 15 * scaleU;
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 3.6 * scaleU;
    ctx.beginPath();
    ctx.moveTo(-2.5 * scaleU, 1.2 * scaleU);
    ctx.lineTo(len, -0.8 * scaleU);
    ctx.stroke();

    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1.7 * scaleU;
    ctx.beginPath();
    ctx.moveTo(-1 * scaleU, 0.8 * scaleU);
    ctx.lineTo(len - 0.8 * scaleU, -0.7 * scaleU);
    ctx.stroke();

    // Carregador
    ctx.fillStyle = "#475569";
    ctx.fillRect(4.2 * scaleU, 1.2 * scaleU, 2.4 * scaleU, 4.2 * scaleU);

    // Mira holográfica
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(3.2 * scaleU, -3.2 * scaleU, 3.2 * scaleU, 1.6 * scaleU);
  }

  ctx.restore();
}

function drawIsoSoldierSprite(ctx, sx, sy, w, h, unit, isSelected, coverLevel = 0, animState = null) {
  const prof = getSoldierVisualProfile(unit);
  const isDown = unit.hp <= 0;
  const dirX = animState?.dirX >= 0 ? 1 : -1;
  const stridePhase = animState?.stridePhase || 0;
  const isMoving = Boolean(animState?.isMoving);
  const isFiring = Boolean(animState?.isFiring);
  const recoil = animState?.recoil || 0;
  const nowSec = performance.now() * 0.001;
  const breath = (!isMoving && !isFiring && !isDown) ? Math.sin(nowSec * 2.5 + (unit.x * 1.7 + unit.y)) * 1.25 : 0;

  // Sombra elíptica projetada no solo + oclusão sob os pés
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(sx + w * 0.22, sy + h * 0.12, w * 0.42 * prof.bulk, h * 0.26, -0.22, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.46)";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(sx, sy + h * 0.015, w * 0.30 * prof.bulk, h * 0.16, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
  ctx.fill();
  ctx.restore();

  if (isSelected && !isDown) {
    drawTacticalCornerBrackets(ctx, sx, sy, w * 1.02, h * 1.02, prof.accent || "#4ef2a1", 2.1);
  }
  if (coverLevel > 0 && !isDown && (isSelected || isMoving || isFiring || unit.crouched || unit.hunker)) {
    drawCoverShieldBadge(ctx, sx + w * 0.32, sy - 8, coverLevel, isSelected);
  }

  const crouchOffset = (unit.crouched || unit.hunker) ? 6.0 : 0;
  const sprintTilt = isMoving ? (unit.crouched ? 0.07 : 0.15) * dirX : prof.lean * dirX;
  const bobOffset = isMoving ? Math.abs(Math.sin(stridePhase)) * (unit.crouched ? 2.1 : 3.9) : 0;
  const scaleU = Math.max(1.12, w / 34) * prof.bulk;
  const bodyH = Math.round(24 * scaleU);
  const headR = Math.max(5.0, 5.4 * scaleU);
  const footY = sy;
  const hipY = footY - bodyH * 0.40 + crouchOffset * 0.55 - bobOffset * 0.35;
  const shoulderY = footY - bodyH * 0.89 + crouchOffset - bobOffset + breath;
  const headY = shoulderY - headR - 1.6;

  if (isDown) {
    ctx.save();
    ctx.translate(sx, sy - 2);
    ctx.rotate(dirX * 1.25);
    ctx.fillStyle = prof.uniform;
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.3;
    ctx.fillRect(-11 * scaleU, -3.2 * scaleU, 22 * scaleU, 6.4 * scaleU);
    ctx.strokeRect(-11 * scaleU, -3.2 * scaleU, 22 * scaleU, 6.4 * scaleU);
    ctx.beginPath();
    ctx.arc(13 * scaleU, 0, headR * 0.92, 0, Math.PI * 2);
    ctx.fillStyle = prof.helmet;
    ctx.fill();
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.translate(sx, hipY);
  ctx.rotate(sprintTilt);
  ctx.translate(-sx, -hipY);

  const swing = isMoving ? Math.sin(stridePhase) * 6.2 * scaleU : 0;

  // 1. Mochila tática volumétrica + antena/cilindro lateral
  const packX = sx - dirX * (7.2 * scaleU);
  const packW = 6.2 * scaleU;
  const packH = bodyH * 0.50;
  ctx.fillStyle = prof.pack;
  ctx.strokeStyle = "#0b1118";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(packX - packW * 0.5, shoulderY + 0.5, packW, packH, 2.2) : ctx.rect(packX - packW * 0.5, shoulderY + 0.5, packW, packH);
  ctx.fill();
  ctx.stroke();

  // Faixa iluminada na mochila
  ctx.fillStyle = prof.accent || "#4ef2a1";
  ctx.fillRect(packX - packW * 0.32, shoulderY + 2.2 * scaleU, packW * 0.64, 1.5 * scaleU);

  // Antena fina de comunicações
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1.2 * scaleU;
  ctx.beginPath();
  ctx.moveTo(packX - dirX * 1.6 * scaleU, shoulderY + 0.5);
  ctx.lineTo(packX - dirX * 2.6 * scaleU, shoulderY - 9.5 * scaleU);
  ctx.stroke();

  // 2. Pernas articuladas 2.5D com coxas, joelheiras e botas de combate
  const leftFootX = sx - 2.8 * scaleU + swing;
  const leftFootY = footY - Math.max(0, Math.cos(stridePhase)) * (isMoving ? 2.6 * scaleU : 0);
  const rightFootX = sx + 3.0 * scaleU - swing;
  const rightFootY = footY - Math.max(0, -Math.cos(stridePhase)) * (isMoving ? 2.6 * scaleU : 0);

  // Contorno escuro das pernas para leitura nítida
  ctx.strokeStyle = "#090d14";
  ctx.lineWidth = 5.2 * scaleU;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(sx - 2.3 * scaleU, hipY);
  ctx.lineTo(leftFootX, leftFootY);
  ctx.moveTo(sx + 2.3 * scaleU, hipY);
  ctx.lineTo(rightFootX, rightFootY);
  ctx.stroke();

  // Preenchimento do fardamento nas pernas
  ctx.strokeStyle = prof.uniform;
  ctx.lineWidth = 3.4 * scaleU;
  ctx.beginPath();
  ctx.moveTo(sx - 2.3 * scaleU, hipY);
  ctx.lineTo(leftFootX, leftFootY);
  ctx.moveTo(sx + 2.3 * scaleU, hipY);
  ctx.lineTo(rightFootX, rightFootY);
  ctx.stroke();

  // Joelheiras blindadas
  ctx.fillStyle = prof.armor;
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 1.0;
  const lkX = (sx - 2.3 * scaleU + leftFootX) * 0.5;
  const lkY = (hipY + leftFootY) * 0.5;
  const rkX = (sx + 2.3 * scaleU + rightFootX) * 0.5;
  const rkY = (hipY + rightFootY) * 0.5;
  ctx.fillRect(lkX - 2.0 * scaleU, lkY - 1.5 * scaleU, 4.0 * scaleU, 3.0 * scaleU);
  ctx.strokeRect(lkX - 2.0 * scaleU, lkY - 1.5 * scaleU, 4.0 * scaleU, 3.0 * scaleU);
  ctx.fillRect(rkX - 2.0 * scaleU, rkY - 1.5 * scaleU, 4.0 * scaleU, 3.0 * scaleU);
  ctx.strokeRect(rkX - 2.0 * scaleU, rkY - 1.5 * scaleU, 4.0 * scaleU, 3.0 * scaleU);

  // Botas articuladas apoiadas no chão
  ctx.fillStyle = "#161d26";
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1.0;
  ctx.fillRect(leftFootX - 2.5 * scaleU, leftFootY - 3.0 * scaleU, 5.2 * scaleU, 3.0 * scaleU);
  ctx.strokeRect(leftFootX - 2.5 * scaleU, leftFootY - 3.0 * scaleU, 5.2 * scaleU, 3.0 * scaleU);
  ctx.fillRect(rightFootX - 2.5 * scaleU, rightFootY - 3.0 * scaleU, 5.2 * scaleU, 3.0 * scaleU);
  ctx.strokeRect(rightFootX - 2.5 * scaleU, rightFootY - 3.0 * scaleU, 5.2 * scaleU, 3.0 * scaleU);

  // 3. Tronco com colete balístico, placas de blindagem, ombreiras e cinto tático
  const rw = 15.2 * scaleU;
  const rh = bodyH * 0.58;
  const rx = sx - rw * 0.5;
  const ry = shoulderY;

  ctx.fillStyle = isSelected ? prof.armor : prof.vest;
  ctx.strokeStyle = isSelected ? (prof.accent || "#4ef2a1") : "#090d14";
  ctx.lineWidth = isSelected ? 1.8 : 1.5;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(rx, ry, rw, rh, 3.2) : ctx.rect(rx, ry, rw, rh);
  ctx.fill();
  ctx.stroke();

  // Placa frontal/lateral de armadura com destaque metálico
  ctx.fillStyle = prof.armor;
  ctx.fillRect(rx + 2.4 * scaleU, ry + 1.6 * scaleU, rw - 4.8 * scaleU, rh * 0.56);
  ctx.strokeStyle = "rgba(226, 232, 240, 0.25)";
  ctx.lineWidth = 0.9;
  ctx.strokeRect(rx + 2.4 * scaleU, ry + 1.6 * scaleU, rw - 4.8 * scaleU, rh * 0.56);

  // Ombreiras táticas esculpidas (2.5D)
  ctx.fillStyle = prof.armor;
  ctx.strokeStyle = isSelected ? (prof.accent || "#cbd5e1") : "#0f172a";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(rx - 2.2 * scaleU, ry - 0.5 * scaleU, 4.2 * scaleU, 5.2 * scaleU, 1.5) : ctx.rect(rx - 2.2 * scaleU, ry - 0.5 * scaleU, 4.2 * scaleU, 5.2 * scaleU);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(rx + rw - 2.0 * scaleU, ry - 0.5 * scaleU, 4.2 * scaleU, 5.2 * scaleU, 1.5) : ctx.rect(rx + rw - 2.0 * scaleU, ry - 0.5 * scaleU, 4.2 * scaleU, 5.2 * scaleU);
  ctx.fill();
  ctx.stroke();

  // Cinto utilitário e carregadores
  ctx.strokeStyle = "#eab308";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(rx + 1.2, ry + rh * 0.80);
  ctx.lineTo(rx + rw - 1.2, ry + rh * 0.80);
  ctx.stroke();

  ctx.fillStyle = "#64748b";
  ctx.fillRect(rx + 1.8 * scaleU, ry + rh * 0.65, 3.0 * scaleU, 3.4 * scaleU);
  ctx.fillRect(rx + rw - 4.8 * scaleU, ry + rh * 0.65, 3.0 * scaleU, 3.4 * scaleU);

  // 4. Cabeça, capacete de combate e viseira brilhante
  ctx.beginPath();
  ctx.arc(sx, headY, headR, 0, Math.PI * 2);
  ctx.fillStyle = isSelected ? (prof.helmet || "#cbd5e1") : prof.helmet;
  ctx.fill();
  ctx.strokeStyle = isSelected ? (prof.accent || "#4ef2a1") : "#090d14";
  ctx.lineWidth = 1.6;
  ctx.stroke();

  if (prof.helmetType === "heavy") {
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(sx, headY, headR + 1.0, Math.PI * 0.12, Math.PI * 0.88);
    ctx.stroke();
  } else if (prof.helmetType === "medic") {
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(sx - 1.8 * scaleU, headY - headR * 0.74, 3.6 * scaleU, 1.5 * scaleU);
  }

  // Viseira tática com brilho ótico
  ctx.fillStyle = prof.visor;
  const visorW = headR * 1.02;
  const visorX = dirX >= 0 ? sx - 0.2 * scaleU : sx - visorW + 0.2 * scaleU;
  ctx.fillRect(visorX, headY - 1.8 * scaleU, visorW, 2.8 * scaleU);
  ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
  ctx.fillRect(visorX + 0.8 * scaleU, headY - 1.5 * scaleU, visorW * 0.45, 1.0 * scaleU);

  // 5. Braços e arma detalhada
  const armSwing = isMoving ? -swing * 0.65 : 0;
  const isAiming = Boolean(isFiring || unit.overwatch);

  ctx.strokeStyle = "#090d14";
  ctx.lineWidth = 4.2 * scaleU;
  ctx.beginPath();
  ctx.moveTo(sx - dirX * 2.5 * scaleU, shoulderY + 3.2 * scaleU);
  ctx.lineTo(sx + dirX * (isAiming ? 6.8 * scaleU : 3.6 * scaleU + armSwing), shoulderY + (isAiming ? 4.2 * scaleU : 8.6 * scaleU));
  ctx.stroke();

  ctx.strokeStyle = prof.uniform;
  ctx.lineWidth = 2.6 * scaleU;
  ctx.beginPath();
  ctx.moveTo(sx - dirX * 2.5 * scaleU, shoulderY + 3.2 * scaleU);
  ctx.lineTo(sx + dirX * (isAiming ? 6.8 * scaleU : 3.6 * scaleU + armSwing), shoulderY + (isAiming ? 4.2 * scaleU : 8.6 * scaleU));
  ctx.stroke();

  drawDetailedWeapon(ctx, sx, shoulderY, dirX, scaleU, prof.weaponType, isAiming, recoil);

  ctx.restore();

  // Indicador compacto apenas quando selecionado ou a disparar (sem poluir o mapa inteiro)
  if ((isSelected || isFiring) && !isDown) {
    const barW = Math.max(30, Math.round(32 * scaleU));
    const barH = 4.5;
    const barX = sx - barW * 0.5;
    const barY = headY - headR - 10;
    const ratio = Math.max(0, Math.min(1, unit.hp / Math.max(1, unit.maxHp)));

    ctx.fillStyle = "rgba(2, 6, 12, 0.90)";
    ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 2);
    ctx.fillStyle = ratio > 0.5 ? "#22c55e" : ratio > 0.25 ? "#eab308" : "#ef4444";
    ctx.fillRect(barX, barY, barW * ratio, barH);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 9px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`${unit.name.split(" ")[0]} ${unit.hp}`, sx, barY - 3);
  }
}

function drawIsoAlienSprite(ctx, sx, sy, w, h, enemy, isTargeted) {
  const nowSec = performance.now() * 0.001;
  const pulse = Math.sin(nowSec * 3.4 + (enemy.x * 1.3 + enemy.y)) * 1.1;

  // Sombra projetada direcional + oclusão de contacto no solo
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(sx + w * 0.16, sy + h * 0.10, w * 0.40, h * 0.26, -0.25, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.52)";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(sx, sy + h * 0.015, w * 0.28, h * 0.15, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
  ctx.fill();
  ctx.restore();

  if (isTargeted) {
    drawIsoDiamond(ctx, sx, sy, w * 0.98, h * 0.98, "rgba(255, 209, 102, 0.25)", "#ffd166", 1.9);
  } else {
    drawIsoDiamond(ctx, sx, sy, w * 0.72, h * 0.72, "rgba(239, 68, 68, 0.14)", "rgba(248, 113, 113, 0.55)", 1.1);
  }

  const isBig = enemy.archetypeId === "brute" || enemy.archetypeId === "overlord";
  const isPsycher = enemy.archetypeId === "psycher";
  const scaleE = Math.max(0.95, w / 40) * (isBig ? 1.28 : 1.04);
  const bodyH = Math.round(19 * scaleE);
  const headR = Math.max(4.4, 5.0 * scaleE);
  const footY = sy;
  const hipY = footY - bodyH * 0.36;
  const shoulderY = footY - bodyH * 0.88 + pulse * 0.5;
  const headY = shoulderY - headR - 1.5;

  // Aura psiónica para Psycher / Overlord
  if (isPsycher || enemy.archetypeId === "overlord") {
    const auraR = (13 + pulse * 1.4) * scaleE;
    const grad = ctx.createRadialGradient(sx, shoulderY, 2, sx, shoulderY, auraR);
    grad.addColorStop(0, "rgba(192, 132, 252, 0.32)");
    grad.addColorStop(1, "rgba(168, 85, 247, 0)");
    ctx.beginPath();
    ctx.arc(sx, shoulderY, auraR, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
  }

  // Pernas alienígenas articuladas com contorno escuro e garras/pés no solo
  ctx.strokeStyle = "#090d14";
  ctx.lineWidth = (isBig ? 4.8 : 3.6) * scaleE;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(sx - 3.6 * scaleE, hipY);
  ctx.lineTo(sx - 5.6 * scaleE, footY);
  ctx.moveTo(sx + 3.6 * scaleE, hipY);
  ctx.lineTo(sx + 5.6 * scaleE, footY);
  ctx.stroke();

  ctx.strokeStyle = isPsycher ? "#c084fc" : "#f87171";
  ctx.lineWidth = (isBig ? 3.2 : 2.3) * scaleE;
  ctx.beginPath();
  ctx.moveTo(sx - 3.6 * scaleE, hipY);
  ctx.lineTo(sx - 5.6 * scaleE, footY);
  ctx.moveTo(sx + 3.6 * scaleE, hipY);
  ctx.lineTo(sx + 5.6 * scaleE, footY);
  ctx.stroke();

  // Carapaça quitinosa 2.5D com espinhos e destaque de volume
  ctx.fillStyle = isBig ? "#7f1d1d" : isPsycher ? "#581c87" : "#991b1b";
  ctx.strokeStyle = isTargeted ? "#fde047" : "#090d14";
  ctx.lineWidth = isTargeted ? 1.7 : 1.5;
  ctx.beginPath();
  ctx.moveTo(sx, shoulderY - 3.2 * scaleE);
  ctx.lineTo(sx + 8.6 * scaleE, hipY - 1.5 * scaleE);
  ctx.lineTo(sx, hipY + 3.5 * scaleE);
  ctx.lineTo(sx - 8.6 * scaleE, hipY - 1.5 * scaleE);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Espinhos dorsais / ombreiras orgânicas
  ctx.fillStyle = isPsycher ? "#a855f7" : "#dc2626";
  ctx.beginPath();
  ctx.moveTo(sx - 6.5 * scaleE, shoulderY + 1.0 * scaleE);
  ctx.lineTo(sx - 10.5 * scaleE, shoulderY - 4.2 * scaleE);
  ctx.lineTo(sx - 3.5 * scaleE, shoulderY - 1.0 * scaleE);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(sx + 6.5 * scaleE, shoulderY + 1.0 * scaleE);
  ctx.lineTo(sx + 10.5 * scaleE, shoulderY - 4.2 * scaleE);
  ctx.lineTo(sx + 3.5 * scaleE, shoulderY - 1.0 * scaleE);
  ctx.closePath();
  ctx.fill();

  // Cabeça alienígena + olhos luminosos
  ctx.beginPath();
  ctx.arc(sx, headY, headR, 0, Math.PI * 2);
  ctx.fillStyle = isBig ? "#450a0a" : isPsycher ? "#3b0764" : "#7f1d1d";
  ctx.fill();
  ctx.strokeStyle = isTargeted ? "#fde047" : "#fca5a5";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  const eyeColor = isPsycher ? "#e879f9" : "#fef08a";
  ctx.fillStyle = eyeColor;
  ctx.beginPath();
  ctx.arc(sx - 2.1 * scaleE, headY - 0.6 * scaleE, 1.5 * scaleE, 0, Math.PI * 2);
  ctx.arc(sx + 2.1 * scaleE, headY - 0.6 * scaleE, 1.5 * scaleE, 0, Math.PI * 2);
  ctx.fill();

  // Barra de HP apenas quando o inimigo está selecionado/visado
  if (isTargeted) {
    const barW = Math.max(30, Math.round(32 * scaleE));
    const barH = 4.5;
    const barX = sx - barW * 0.5;
    const barY = headY - headR - 10;
    const ratio = Math.max(0, Math.min(1, enemy.hp / Math.max(1, enemy.maxHp)));

    ctx.fillStyle = "rgba(2, 6, 12, 0.90)";
    ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 2);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(barX, barY, barW * ratio, barH);

    ctx.fillStyle = "#fde047";
    ctx.font = "bold 9px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`${enemy.archetypeId.slice(0, 5).toUpperCase()} ${enemy.hp}`, sx, barY - 3);
  }
}

function drawBattleVfxLayer(ctx, battle, m) {
  if (!battle || !Array.isArray(battle.vfxQueue) || battle.vfxQueue.length === 0) return;
  const now = performance.now();

  battle.vfxQueue.forEach((vfx) => {
    const elapsed = now - vfx.createdAt;
    const t = Math.max(0, Math.min(1, elapsed / vfx.duration));

    if (vfx.type === "shot") {
      const from = worldToIso(vfx.fromX, vfx.fromY, battle, m);
      const to = worldToIso(vfx.toX, vfx.toY, battle, m);
      const fy = from.sy - 12;
      const ty = to.sy - 10;

      // Flash na boca do cano
      if (t < 0.35) {
        const flashR = (1 - t / 0.35) * 14;
        ctx.save();
        ctx.beginPath();
        ctx.arc(from.sx, fy, flashR, 0, Math.PI * 2);
        ctx.fillStyle = vfx.color || "rgba(250, 204, 21, 0.85)";
        ctx.fill();
        ctx.restore();
      }

      // Projétil / feixe traçante
      const headT = Math.min(1, t * 1.45);
      const tailT = Math.max(0, headT - 0.32);
      const hx = from.sx + (to.sx - from.sx) * headT;
      const hy = fy + (ty - fy) * headT;
      const tx = from.sx + (to.sx - from.sx) * tailT;
      const ty2 = fy + (ty - fy) * tailT;

      ctx.save();
      ctx.strokeStyle = vfx.color || "#38bdf8";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(tx, ty2);
      ctx.lineTo(hx, hy);
      ctx.stroke();
      ctx.restore();

      // Faíscas no impacto
      if (t > 0.55) {
        const impT = (t - 0.55) / 0.45;
        ctx.save();
        ctx.beginPath();
        ctx.arc(to.sx, ty, 4 + impT * 14, 0, Math.PI * 2);
        ctx.strokeStyle = vfx.hit ? `rgba(248, 113, 113, ${1 - impT})` : `rgba(148, 163, 184, ${1 - impT})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }
    } else if (vfx.type === "explosion") {
      const center = worldToIso(vfx.x, vfx.y, battle, m);
      const maxR = m.tileW * 1.25;
      const curR = 8 + t * maxR;
      const alpha = 1 - t;

      ctx.save();
      // Onda de choque isométrica no chão
      drawIsoDiamond(
        ctx,
        center.sx,
        center.sy,
        m.tileW * (1.2 + t * 1.9),
        m.tileH * (1.2 + t * 1.9),
        `rgba(249, 115, 22, ${alpha * 0.28})`,
        `rgba(253, 224, 71, ${alpha * 0.9})`,
        2.2
      );

      // Núcleo incandescente da explosão
      const grad = ctx.createRadialGradient(center.sx, center.sy - 8, 2, center.sx, center.sy - 8, curR);
      grad.addColorStop(0, `rgba(254, 249, 195, ${alpha})`);
      grad.addColorStop(0.45, `rgba(249, 115, 22, ${alpha * 0.85})`);
      grad.addColorStop(1, "rgba(127, 29, 29, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(center.sx, center.sy - 8, curR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (vfx.type === "floater") {
      const pos = worldToIso(vfx.x, vfx.y, battle, m);
      const floatY = pos.sy - 26 - t * 24;
      const alpha = t < 0.7 ? 1 : (1 - t) / 0.3;

      ctx.save();
      ctx.font = "bold 12px monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = `rgba(0, 0, 0, ${alpha * 0.85})`;
      ctx.fillText(vfx.text, pos.sx + 1, floatY + 1);
      ctx.fillStyle = vfx.color || "#facc15";
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillText(vfx.text, pos.sx, floatY);
      ctx.restore();
    }
  });
}

function ensureIsoCanvasStage(gridEl) {
  if (!gridEl || !gridEl.parentElement) return null;
  gridEl.style.display = "none";

  let stage = document.getElementById("oz-iso-stage");
  if (!stage) {
    stage = document.createElement("div");
    stage.id = "oz-iso-stage";
    stage.style.cssText = `
      position:relative;
      width:100%;
      flex:1 1 auto;
      min-height:220px;
      border-radius:10px;
      overflow:hidden;
      transform:translateZ(0);
      -webkit-transform:translateZ(0);
      backface-visibility:hidden;
      border:1px solid rgba(78, 242, 161, 0.34);
      background:radial-gradient(circle at 50% 25%, #16283b 0%, #09111a 75%, #05090f 100%);
      box-shadow:inset 0 0 24px rgba(0, 0, 0, 0.72);
    `;
    gridEl.parentElement.insertBefore(stage, gridEl);

    const canvas = document.createElement("canvas");
    canvas.id = "iso-battle-canvas";
    canvas.style.cssText = "width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer;transform:translateZ(0);-webkit-transform:translateZ(0);backface-visibility:hidden;";
    stage.appendChild(canvas);

    // Navegação tátil estável (sem cintilação): arrasto livre em qualquer zoom, pinça de 2 dedos e toque simples
    const activePointers = new Map();
    let isPanning = false;
    let totalMoved = 0;
    let startClientX = 0;
    let startClientY = 0;
    let lastClientX = 0;
    let lastClientY = 0;
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    let pinchAnchorX = 0;
    let pinchAnchorY = 0;
    let pinchLastMidX = 0;
    let pinchLastMidY = 0;
    let rafId = null;

    function scheduleBattleRender() {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (state.battle) renderBattle();
      });
    }

    function getPinchInfo() {
      const pts = Array.from(activePointers.values());
      if (pts.length < 2) return null;
      const [p1, p2] = pts;
      const rect = canvas.getBoundingClientRect();
      return {
        dist: Math.max(1, Math.hypot(p2.clientX - p1.clientX, p2.clientY - p1.clientY)),
        midX: ((p1.clientX + p2.clientX) * 0.5) - rect.left,
        midY: ((p1.clientY + p2.clientY) * 0.5) - rect.top
      };
    }

    let dragArmed = false;

    canvas.addEventListener("pointerdown", (ev) => {
      if (!state.battle) return;
      try { canvas.setPointerCapture(ev.pointerId); } catch (_) {}
      activePointers.set(ev.pointerId, { clientX: ev.clientX, clientY: ev.clientY });

      if (activePointers.size >= 2) {
        const pInfo = getPinchInfo();
        if (pInfo) {
          pinchStartDist = pInfo.dist;
          pinchStartZoom = getBattleZoom(state.battle);
          pinchAnchorX = pInfo.midX;
          pinchAnchorY = pInfo.midY;
          pinchLastMidX = pInfo.midX;
          pinchLastMidY = pInfo.midY;
          isPanning = false;
          dragArmed = false;
          totalMoved = 999;
        }
        return;
      }

      isPanning = true;
      dragArmed = false;
      totalMoved = 0;
      startClientX = ev.clientX;
      startClientY = ev.clientY;
      lastClientX = ev.clientX;
      lastClientY = ev.clientY;
    });

    canvas.addEventListener("pointermove", (ev) => {
      if (!state.battle) return;
      if (activePointers.has(ev.pointerId)) {
        activePointers.set(ev.pointerId, { clientX: ev.clientX, clientY: ev.clientY });
      }

      if (activePointers.size >= 2) {
        const pInfo = getPinchInfo();
        if (pInfo && pinchStartDist > 4) {
          const factor = pInfo.dist / pinchStartDist;
          const targetZoom = Math.max(0.22, Math.min(2.8, Number((pinchStartZoom * factor).toFixed(2))));
          const panDeltaX = pInfo.midX - pinchLastMidX;
          const panDeltaY = pInfo.midY - pinchLastMidY;
          pinchLastMidX = pInfo.midX;
          pinchLastMidY = pInfo.midY;
          state.battle.targetPanX = (state.battle.targetPanX ?? state.battle.panX ?? 0) + panDeltaX;
          state.battle.targetPanY = (state.battle.targetPanY ?? state.battle.panY ?? 0) + panDeltaY;
          state.battle.panX = state.battle.targetPanX;
          state.battle.panY = state.battle.targetPanY;
          state.battle.zoom = targetZoom;
          state.battle.targetZoom = targetZoom;
          const m = getIsoMetrics(canvas, true);
          clampBattlePan(state.battle, m);
          scheduleBattleRender();
        }
        return;
      }

      if (isPanning) {
        totalMoved = Math.hypot(ev.clientX - startClientX, ev.clientY - startClientY);
        // Só começa a arrastar câmara após um movimento intencional (> 14px) para não estragar toques em telemóvel
        if (totalMoved > 14) {
          if (!dragArmed) {
            dragArmed = true;
            lastClientX = ev.clientX;
            lastClientY = ev.clientY;
            return;
          }
          const dx = ev.clientX - lastClientX;
          const dy = ev.clientY - lastClientY;
          lastClientX = ev.clientX;
          lastClientY = ev.clientY;
          const m = getIsoMetrics(canvas, true);
          state.battle.targetPanX = (state.battle.targetPanX ?? state.battle.panX ?? 0) + dx;
          state.battle.targetPanY = (state.battle.targetPanY ?? state.battle.panY ?? 0) + dy;
          state.battle.panX = state.battle.targetPanX;
          state.battle.panY = state.battle.targetPanY;
          clampBattlePan(state.battle, m);
          scheduleBattleRender();
          return;
        }
      }

      if (state.battle.mode === "frag" || state.battle.mode === "smoke") {
        const rect = canvas.getBoundingClientRect();
        const px = ev.clientX - rect.left;
        const py = ev.clientY - rect.top;
        const mBase = getIsoMetrics(canvas);
        const shake = getCameraShakeOffset(state.battle);
        const m = { ...mBase, originX: mBase.originX + shake.dx, originY: mBase.originY + shake.dy };
        const hit = isoToWorld(px, py, state.battle, m);
        const prev = state.battle.hoverTile;
        const same = (!prev && !hit) || (prev && hit && prev.x === hit.x && prev.y === hit.y);
        if (!same) {
          state.battle.hoverTile = hit;
          scheduleBattleRender();
        }
      } else if (state.battle.hoverTile) {
        state.battle.hoverTile = null;
        scheduleBattleRender();
      }
    });

    const finishPointer = (ev) => {
      const wasPinching = activePointers.size >= 2;
      activePointers.delete(ev.pointerId);
      if (activePointers.size < 2) {
        pinchStartDist = 0;
      }
      if (!isPanning && !wasPinching) return;
      isPanning = false;

      if (!wasPinching && activePointers.size === 0 && totalMoved <= 14 && state.battle) {
        const rect = canvas.getBoundingClientRect();
        const px = ev.clientX - rect.left;
        const py = ev.clientY - rect.top;
        const mBase = getIsoMetrics(canvas);
        const shake = getCameraShakeOffset(state.battle);
        const m = { ...mBase, originX: mBase.originX + shake.dx, originY: mBase.originY + shake.dy };
        const hit = isoToWorld(px, py, state.battle, m);
        if (hit) handleCellClick(hit.x, hit.y);
      }
    };

    canvas.addEventListener("pointerup", finishPointer);
    canvas.addEventListener("pointercancel", finishPointer);
    canvas.addEventListener("pointerleave", (ev) => {
      if (activePointers.has(ev.pointerId)) {
        finishPointer(ev);
      }
    });

    canvas.addEventListener("wheel", (ev) => {
      if (!state.battle) return;
      ev.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const px = ev.clientX - rect.left;
      const py = ev.clientY - rect.top;
      const step = ev.deltaY < 0 ? 0.16 : -0.16;
      setBattleZoom(step, px, py);
    }, { passive: false });
  }

  return document.getElementById("iso-battle-canvas");
}

function ensureTacticalExtras() {
  const tactical = document.getElementById("tactical");
  if (!tactical) return;

  const logEl = document.getElementById("battle-log");
  const sideEl = document.querySelector("#tactical .battle-side");
  if (logEl && sideEl && logEl.parentElement !== sideEl) {
    sideEl.insertBefore(logEl, sideEl.firstChild);
  }

  const oldExtraBar = document.getElementById("tactical-grenade-bar");
  if (oldExtraBar && oldExtraBar.parentElement) {
    oldExtraBar.parentElement.removeChild(oldExtraBar);
  }
}

function renderFloatingUnitOrders() {
  const pop = document.getElementById("floating-unit-orders");
  if (pop) {
    pop.style.setProperty("display", "none", "important");
  }
}

function ensureEndTurnVisible(battle) {
  const endTurnBtn = document.getElementById("end-turn");
  const retreatBtn = document.getElementById("retreat");
  const battleSide = document.querySelector("#tactical .battle-side");
  if (!endTurnBtn || !battleSide) return;

  let actionRow = document.getElementById("oz-bottom-actions");
  if (!actionRow) {
    actionRow = document.createElement("div");
    actionRow.id = "oz-bottom-actions";
    battleSide.appendChild(actionRow);
  }

  if (endTurnBtn.parentElement !== actionRow) {
    actionRow.appendChild(endTurnBtn);
  }
  if (retreatBtn && retreatBtn.parentElement !== actionRow) {
    actionRow.appendChild(retreatBtn);
  }

  const isPlayerTurn = Boolean(battle && battle.phase === "player");
  endTurnBtn.style.display = "";
  endTurnBtn.disabled = !isPlayerTurn;
  endTurnBtn.textContent = isPlayerTurn ? "TERMINAR TURNO" : "TURNO INIMIGO...";
  if (retreatBtn && !retreatBtn.textContent.trim()) {
    retreatBtn.textContent = "ABORTAR OPERAÇÃO";
  }
}

function getUnitVisualBadge(entity, isEnemy) {
  if (isEnemy) {
    const archColors = {
      scout: "#ff7b54",
      stalker: "#e056fd",
      swarm: "#ff9f1c",
      psycher: "#9b5de5",
      brute: "#ff4757",
      overlord: "#ff2e63"
    };
    const col = archColors[entity.archetypeId] || "#ff5252";
    const glyph =
      entity.archetypeId === "brute" || entity.archetypeId === "overlord" ? "M12 3 L20 7 L18 16 L12 21 L6 16 L4 7 Z" :
      entity.archetypeId === "stalker" ? "M12 3 L21 12 L12 21 L3 12 Z" :
      entity.archetypeId === "psycher" ? "M12 4 A8 8 0 1 0 12 20 A8 8 0 1 0 12 4 M12 8 A4 4 0 1 1 12 16" :
      "M12 4 L20 19 L12 15 L4 19 Z";
    return `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="flex-shrink:0;filter:drop-shadow(0 0 3px ${col});"><path d="${glyph}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="12" r="2" fill="${col}"/></svg>`;
  }

  const roleColors = {
    "Fuzileiro": "#4ef2a1",
    "Atirador de Elite": "#38bdf8",
    "Médico": "#2dd4bf",
    "Demolições": "#fb923c",
    "Pesado": "#facc15",
    "Comando": "#c084fc",
    "Reconhecimento": "#a3e635",
    "Engenheiro": "#60a5fa"
  };
  const col = roleColors[entity.role] || "#4ef2a1";
  const statusTag = entity.crouched ? "AGA" : entity.overwatch ? "VIG" : entity.hunker ? "HNK" : entity.stunned ? "ATD" : "";

  return `
    <span style="display:inline-flex;align-items:center;gap:3px;line-height:1;">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="flex-shrink:0;">
        <circle cx="12" cy="7.5" r="3.5" fill="${col}"/>
        <path d="M5.5 20 C5.5 15.8 8.4 13.5 12 13.5 C15.6 13.5 18.5 15.8 18.5 20" fill="none" stroke="${col}" stroke-width="2.3" stroke-linecap="round"/>
      </svg>
      ${statusTag ? `<span style="font-size:0.72em;padding:0 2px;border-radius:3px;background:rgba(0,0,0,0.45);color:${col};border:1px solid ${col};">${statusTag}</span>` : ""}
    </span>
  `;
}

let __ozRenderQueued = false;
let __ozInsideInnerRender = false;
function renderBattle() {
  const b = state.battle;
  if (!b) return;
  if (__ozInsideInnerRender) {
    _renderBattleInner(b);
    return;
  }
  if (__ozRenderQueued) return;
  __ozRenderQueued = true;
  requestAnimationFrame(() => {
    __ozRenderQueued = false;
    const cur = state.battle;
    if (!cur) return;
    __ozInsideInnerRender = true;
    try {
      _renderBattleInner(cur);
    } catch (err) {
      addBattleLog("Aviso de renderização tática: " + (err && err.message ? err.message : "erro"));
    } finally {
      __ozInsideInnerRender = false;
    }
  });
}

function _renderBattleInner(b) {
  ensureTacticalExtras();

  const titleEl = document.getElementById("battle-title");
  if (titleEl) titleEl.textContent = `${formatMissionNumber(b.mission.number)}. ${b.mission.title.toUpperCase()}`;

  const infoSpan = document.querySelector("#tactical .battle-info span:first-child");
  if (infoSpan) infoSpan.textContent = `OBJETIVO: ${b.mission.objective.toUpperCase()}`;

  const turnLabel = document.getElementById("turn-label");
  if (turnLabel) turnLabel.textContent = `TURNO ${b.turn} · ${b.phase === "player" ? "UNIDADE ZERO" : "ALIENÍGENAS"}`;

  if (!b.camera) b.camera = { x: 0, y: 0 };
  b.camera.x = 0;
  b.camera.y = 0;

  const camCoords = document.getElementById("camera-coords");
  if (camCoords) camCoords.textContent = `MAPA COMPLETO · ${GRID_W}x${GRID_H}`;

  const gridEl = document.getElementById("battle-grid");
  const canvas = ensureIsoCanvasStage(gridEl);

  if (canvas && canvas.parentElement) {
    const stageParent = canvas.parentElement;

    let topHud = document.getElementById("oz-xcom-top-bar");
    if (!topHud) {
      topHud = document.createElement("div");
      topHud.id = "oz-xcom-top-bar";
      stageParent.appendChild(topHud);
    }

    const selUForHud = getSelectedUnit();
    const selEForHud = getSelectedEnemy();
    const curZoomPct = Math.round(getBattleZoom(b) * 100);
    const isCollapsed = Boolean(b.topHudCollapsed);
    const opStatus = b.phase === "player" ? `T${b.turn} · ALIADO` : `T${b.turn} · XENO`;

    if (!document.getElementById("oz-xcom-mission-box")) {
      topHud.innerHTML = `
        <div id="oz-xcom-mission-box" class="oz-xcom-mission-pill">
          <div class="oz-xcom-mission-meta">
            <div id="iso-hud-title" class="oz-xcom-mission-title"></div>
            <div id="iso-hud-sub" class="oz-xcom-mission-obj"></div>
            <div id="oz-xcom-cam-controls" style="display:flex;align-items:center;gap:3px;margin-top:4px;flex-wrap:wrap;">
              <button type="button" id="iso-zoom-out" style="background:rgba(15,23,42,0.92);color:#e2e8f0;border:1px solid rgba(148,163,184,0.36);border-radius:4px;padding:2px 6px;font-size:0.64rem;font-weight:700;cursor:pointer;">−</button>
              <button type="button" id="iso-zoom-reset" title="Mostrar mapa completo 40x30" style="background:rgba(15,23,42,0.92);color:#4ef2a1;border:1px solid rgba(78,242,161,0.38);border-radius:4px;padding:2px 5px;font-size:0.6rem;font-weight:700;cursor:pointer;">MAPA</button>
              <button type="button" id="iso-zoom-in" style="background:rgba(15,23,42,0.92);color:#e2e8f0;border:1px solid rgba(148,163,184,0.36);border-radius:4px;padding:2px 6px;font-size:0.64rem;font-weight:700;cursor:pointer;">+</button>
              <button type="button" id="iso-pan-left" style="background:rgba(15,23,42,0.92);color:#cbd5e1;border:1px solid rgba(148,163,184,0.28);border-radius:4px;padding:2px 5px;font-size:0.6rem;cursor:pointer;">◀</button>
              <button type="button" id="iso-pan-up" style="background:rgba(15,23,42,0.92);color:#cbd5e1;border:1px solid rgba(148,163,184,0.28);border-radius:4px;padding:2px 5px;font-size:0.6rem;cursor:pointer;">▲</button>
              <button type="button" id="iso-pan-down" style="background:rgba(15,23,42,0.92);color:#cbd5e1;border:1px solid rgba(148,163,184,0.28);border-radius:4px;padding:2px 5px;font-size:0.6rem;cursor:pointer;">▼</button>
              <button type="button" id="iso-pan-right" style="background:rgba(15,23,42,0.92);color:#cbd5e1;border:1px solid rgba(148,163,184,0.28);border-radius:4px;padding:2px 5px;font-size:0.6rem;cursor:pointer;">▶</button>
              <button type="button" id="iso-fullscreen-btn" title="Alternar Ecrã Inteiro" style="background:rgba(15,23,42,0.92);color:#4ef2a1;border:1px solid rgba(78,242,161,0.42);border-radius:4px;padding:2px 6px;font-size:0.62rem;font-weight:700;cursor:pointer;">⛶</button>
              <button type="button" id="iso-calib-toggle-btn" title="Calibrador Isométrico Tátil" style="background:rgba(15,23,42,0.92);color:#38bdf8;border:1px solid rgba(56,189,248,0.45);border-radius:4px;padding:2px 6px;font-size:0.6rem;font-weight:700;cursor:pointer;">🎯 CAL</button>
            </div>
          </div>
          <span id="oz-xcom-turn-pill" class="oz-xcom-turn-badge"></span>
          <button type="button" id="oz-top-collapse-btn" class="oz-xcom-collapse-btn" title="Recolher / Expandir">▾</button>
        </div>
        <div id="oz-xcom-squad-bar"></div>
      `;

      const zoomOutBtn = topHud.querySelector("#iso-zoom-out");
      const zoomInBtn = topHud.querySelector("#iso-zoom-in");
      const zoomResetBtn = topHud.querySelector("#iso-zoom-reset");
      const panLeftBtn = topHud.querySelector("#iso-pan-left");
      const panRightBtn = topHud.querySelector("#iso-pan-right");
      const panUpBtn = topHud.querySelector("#iso-pan-up");
      const panDownBtn = topHud.querySelector("#iso-pan-down");
      const collapseBtn = topHud.querySelector("#oz-top-collapse-btn");

      if (zoomOutBtn) zoomOutBtn.addEventListener("click", (ev) => { ev.stopPropagation(); setBattleZoom(-0.22); });
      if (zoomInBtn) zoomInBtn.addEventListener("click", (ev) => { ev.stopPropagation(); setBattleZoom(0.22); });
      if (zoomResetBtn) zoomResetBtn.addEventListener("click", (ev) => { ev.stopPropagation(); resetBattleView(); });

      const nudgePan = (dx, dy) => {
        const m = canvas ? getIsoMetrics(canvas, true) : null;
        b.panX = (b.panX || 0) + dx;
        b.panY = (b.panY || 0) + dy;
        if (m) clampBattlePan(b, m);
        renderBattle();
      };
      if (panLeftBtn) panLeftBtn.addEventListener("click", (ev) => { ev.stopPropagation(); nudgePan(48, 0); });
      if (panRightBtn) panRightBtn.addEventListener("click", (ev) => { ev.stopPropagation(); nudgePan(-48, 0); });
      if (panUpBtn) panUpBtn.addEventListener("click", (ev) => { ev.stopPropagation(); nudgePan(0, 40); });
      if (panDownBtn) panDownBtn.addEventListener("click", (ev) => { ev.stopPropagation(); nudgePan(0, -40); });
      const fsIsoBtn = topHud.querySelector("#iso-fullscreen-btn");
      if (fsIsoBtn) fsIsoBtn.addEventListener("click", (ev) => { ev.stopPropagation(); toggleGameFullscreen(); });
      const calibBtn = topHud.querySelector("#iso-calib-toggle-btn");
      if (calibBtn) {
        calibBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          b.calibOpen = !b.calibOpen;
          renderBattle();
        });
      }
      if (collapseBtn) {
        collapseBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          b.topHudCollapsed = !b.topHudCollapsed;
          renderBattle();
        });
      }
    }

    const hudTitleEl = document.getElementById("iso-hud-title");
    const hudSubEl = document.getElementById("iso-hud-sub");
    const hudZoomEl = document.getElementById("iso-zoom-reset");
    const turnPillEl = document.getElementById("oz-xcom-turn-pill");
    const camControlsEl = document.getElementById("oz-xcom-cam-controls");
    const collapseBtnEl = document.getElementById("oz-top-collapse-btn");

    const tReady = ozAtlasSystem.terrain.jsonLoaded && ozAtlasSystem.terrain.imageReady;
    const oReady = ozAtlasSystem.objects.jsonLoaded && ozAtlasSystem.objects.imageReady;
    const tCount = ozAtlasSystem.terrain.orderedFrames.length;
    const oCount = ozAtlasSystem.objects.orderedFrames.length;
    const loadedHdAssets = Object.values(groundTileAssets.loaded).filter(Boolean).length;
    let hdStatusTag = "";
    if (tReady || oReady) {
      hdStatusTag = ` · ATLAS L01 [T:${tReady ? tCount + "f" : "OFF"} · O:${oReady ? oCount + "f" : "OFF"}]`;
    } else if (ozAtlasSystem.terrain.jsonLoaded || ozAtlasSystem.objects.jsonLoaded) {
      const missingImg = !ozAtlasSystem.terrain.imageReady ? "sheet1-terrain.png" : "sheet2-objects.png";
      hdStatusTag = ` · ATLAS JSON OK (falta ${missingImg})`;
    } else if (loadedHdAssets > 0) {
      hdStatusTag = ` · TILES HD (${loadedHdAssets})`;
    }
    if (hudTitleEl) hudTitleEl.textContent = `${formatMissionNumber(b.mission.number)}. ${b.mission.title.toUpperCase()}`;
    if (hudSubEl) hudSubEl.textContent = (isCollapsed ? `OBJ: ${b.mission.objective}` : `OBJETIVO: ${b.mission.objective}`) + hdStatusTag;
    if (hudZoomEl) hudZoomEl.textContent = "MAPA";
    if (turnPillEl) {
      turnPillEl.textContent = opStatus;
      turnPillEl.classList.toggle("enemy-phase", b.phase !== "player");
    }
    if (camControlsEl) {
      camControlsEl.style.display = isCollapsed ? "none" : "flex";
    }
    if (collapseBtnEl) {
      collapseBtnEl.textContent = isCollapsed ? "▸" : "▾";
    }

    // Sanitizar seleções mortas ou inválidas antes de renderizar
    if (b.selectedUnitId && !b.units.some((u) => u.id === b.selectedUnitId && u.hp > 0)) {
      b.selectedUnitId = null;
    }
    if (b.selectedTargetId && !b.enemies.some((e) => e.id === b.selectedTargetId && e.hp > 0)) {
      b.selectedTargetId = null;
    }

    const squadBar = document.getElementById("oz-xcom-squad-bar");
    if (squadBar) {
      const aliveUnits = b.units.filter((u) => u.hp > 0);
      const squadSig = aliveUnits
        .map((u) => `${u.id}:${u.hp}:${u.maxHp}:${u.ap}:${u.maxAp}:${u.ammo}:${b.selectedUnitId === u.id ? 1 : 0}`)
        .join("|") + `|${b.phase}`;
      if (squadBar.dataset.ozSig !== squadSig) {
        squadBar.dataset.ozSig = squadSig;
        squadBar.innerHTML = "";
        aliveUnits.forEach((u) => {
          const isAct = b.selectedUnitId === u.id;
          const hpPct = Math.max(0, Math.min(100, Math.round((u.hp / Math.max(1, u.maxHp)) * 100)));
          const hpCol = hpPct > 50 ? "#4ef2a1" : hpPct > 25 ? "#fbbf24" : "#f87171";
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = `oz-squad-op-btn ${isAct ? "selected-op" : ""} ${u.ap > 0 ? "has-ap" : ""}`;
          let pipsHtml = "";
          for (let p = 0; p < (u.maxAp || 2); p++) {
            pipsHtml += `<span class="oz-ap-pip ${p < u.ap ? "active" : ""}"></span>`;
          }
          chip.innerHTML = `
            <span class="oz-squad-op-sel-tag" aria-hidden="true"></span>
            ${getUnitVisualBadge(u, false)}
            <span class="oz-squad-op-meta">
              <span class="oz-squad-op-name">${u.name}</span>
              <span class="oz-squad-op-stats">
                <span class="oz-mini-hp-track"><span class="oz-mini-hp-fill" style="width:${hpPct}%;background:${hpCol};"></span></span>
                <span>HP ${u.hp}/${u.maxHp}</span>
                <span>PA ${u.ap}/${u.maxAp}</span>
                <span class="oz-ap-pips">${pipsHtml}</span>
              </span>
            </span>
          `;
          chip.addEventListener("click", (ev) => {
            ev.stopPropagation();
            if (b.phase !== "player") return;
            b.selectedUnitId = isAct ? null : u.id;
            b.mode = "normal";
            b.ordersMinimized = false;
            if (!isAct) centerCameraOnUnit(u);
            addBattleLog(isAct ? `Ordens de ${u.name} recolhidas.` : `Operacional selecionado: ${u.name} (${u.hp}/${u.maxHp} HP · ${u.ap}/${u.maxAp} PA).`);
            renderBattle();
          });
          squadBar.appendChild(chip);
        });
      }
    }

    // Cartão de Alvo Inimigo: apenas quando existe alvo vivo selecionado
    let combatCard = document.getElementById("oz-xcom-combat-card");
    if (!combatCard) {
      combatCard = document.createElement("div");
      combatCard.id = "oz-xcom-combat-card";
      stageParent.appendChild(combatCard);
    }
    const activeTargetEnemy = getSelectedEnemy();
    const activeShooterUnit = getSelectedUnit();
    if (activeTargetEnemy) {
      combatCard.style.display = "block";
      const eHpPct = Math.max(0, Math.min(100, Math.round((activeTargetEnemy.hp / Math.max(1, activeTargetEnemy.maxHp)) * 100)));
      const cov = getTileCoverAt(b, activeTargetEnemy.x, activeTargetEnemy.y);
      const covLabel = cov === 2 ? "ALTA" : cov === 1 ? "BAIXA" : "EXPOSTO";
      const hasLos = activeShooterUnit ? hasLineOfSight3D(b, activeShooterUnit.x, activeShooterUnit.y, activeTargetEnemy.x, activeTargetEnemy.y) : true;
      const canFireNow = Boolean(activeShooterUnit && activeShooterUnit.hp > 0 && activeShooterUnit.ap >= 1 && activeShooterUnit.ammo > 0 && hasLos);
      const chance = canFireNow ? calculateHitChance(activeShooterUnit, activeTargetEnemy, b) : null;
      const estDmg = canFireNow ? estimateUnitDamage(activeShooterUnit, activeTargetEnemy) : null;
      const hitClass = !hasLos ? "hit-low" : chance === null ? "" : chance >= 70 ? "hit-high" : chance >= 45 ? "hit-mid" : "hit-low";
      const targetZ = getTileElevation(b, activeTargetEnemy.x, activeTargetEnemy.y);
      const shooterZ = activeShooterUnit ? getTileElevation(b, activeShooterUnit.x, activeShooterUnit.y) : 0;
      const dz = shooterZ - targetZ;
      const altBadge = !activeShooterUnit ? `Z:${targetZ >= 0 ? "+" + targetZ : targetZ}` : dz > 0 ? `+${dz} ALT (+${Math.min(25, dz * 15)}%)` : dz < 0 ? `${dz} ALT (${Math.max(-20, dz * 10)}%)` : `COTA ${targetZ >= 0 ? "+" + targetZ : targetZ}`;

      combatCard.innerHTML = `
        <div class="oz-combat-header">
          <span class="oz-combat-name">${activeTargetEnemy.name}</span>
          <span style="font-size:0.54rem;color:#fca5a5;font-family:monospace;">${activeTargetEnemy.archetypeId.toUpperCase()}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:0.6rem;font-family:monospace;">
          <span>HP</span>
          <span>${activeTargetEnemy.hp}/${activeTargetEnemy.maxHp}</span>
        </div>
        <div class="oz-combat-hp-bar"><div class="oz-combat-hp-fill" style="width:${eHpPct}%;"></div></div>
        <div class="oz-combat-metrics">
          <div>
            <span class="oz-combat-metric-lbl">PRECISÃO</span>
            <span class="oz-combat-metric-val ${hitClass}">${!hasLos ? "BLOQ." : chance !== null ? `${chance}%` : "--%"}</span>
          </div>
          <div>
            <span class="oz-combat-metric-lbl">DANO EST.</span>
            <span class="oz-combat-metric-val">${estDmg !== null ? `~${estDmg}` : "--"}</span>
          </div>
          <div>
            <span class="oz-combat-metric-lbl">COBERTURA</span>
            <span class="oz-combat-metric-val">${covLabel}</span>
          </div>
          <div>
            <span class="oz-combat-metric-lbl">RELEVO / LOS</span>
            <span class="oz-combat-metric-val ${!hasLos ? "hit-low" : ""}">${!hasLos ? "SEM LOS" : altBadge}</span>
          </div>
        </div>
      `;
    } else {
      combatCard.style.display = "none";
    }

    const existingBottomHud = document.getElementById("iso-bottom-hud");
    if (existingBottomHud && existingBottomHud.parentElement) {
      existingBottomHud.parentElement.removeChild(existingBottomHud);
    }
  }
  const selUnit = getSelectedUnit();
  const selEnemy = getSelectedEnemy();

  renderFloatingUnitOrders();

  if (canvas && canvas.parentElement) {
    let modePill = document.getElementById("iso-mode-pill");
    if (!modePill) {
      modePill = document.createElement("div");
      modePill.id = "iso-mode-pill";
      modePill.style.cssText = `
        position:absolute;
        bottom:8px;
        left:50%;
        transform:translateX(-50%);
        z-index:22;
        display:none;
        align-items:center;
        gap:8px;
        padding:5px 10px;
        border-radius:999px;
        background:rgba(9,17,26,0.94);
        border:1px solid #4ef2a1;
        color:#ecfdf5;
        font-size:0.72em;
        box-shadow:0 6px 18px rgba(0,0,0,0.55);
        white-space:nowrap;
      `;
      canvas.parentElement.appendChild(modePill);
    }

    const activeTargetModes = ["move", "fire", "frag", "smoke"];
    if (b.phase === "player" && selUnit && (activeTargetModes.includes(b.mode) || b.ordersMinimized)) {
      modePill.style.display = "inline-flex";
      if (b.mode === "move") {
        modePill.innerHTML = `
          <span>MOVER <b>${selUnit.name.split(" ")[0]}</b> (alc. ${getUnitMoveRange(selUnit)}) · toca num losango</span>
          <button type="button" id="cancel-mode-pill-btn" style="background:#1e293b;color:#f8fafc;border:1px solid rgba(255,255,255,0.25);border-radius:999px;padding:2px 8px;font-size:0.9em;cursor:pointer;">CANCELAR</button>
        `;
      } else if (b.mode === "fire") {
        const tgt = getSelectedEnemy();
        if (tgt) {
          const chance = calculateHitChance(selUnit, tgt, b);
          const dmg = estimateUnitDamage(selUnit, tgt);
          modePill.innerHTML = `
            <span>ALVO: <b>${tgt.name}</b> (${chance}% · ~${dmg}D)</span>
            <button type="button" id="confirm-fire-pill-btn" style="background:#16a34a;color:#fff;border:1px solid #4ef2a1;border-radius:999px;padding:2px 9px;font-size:0.9em;font-weight:bold;cursor:pointer;">DISPARAR</button>
            <button type="button" id="cancel-mode-pill-btn" style="background:#1e293b;color:#f8fafc;border:1px solid rgba(255,255,255,0.25);border-radius:999px;padding:2px 7px;font-size:0.9em;cursor:pointer;">✕</button>
          `;
        } else {
          modePill.innerHTML = `
            <span>MIRA <b>${selUnit.name.split(" ")[0]}</b> · toca num inimigo no campo</span>
            <button type="button" id="cancel-mode-pill-btn" style="background:#1e293b;color:#f8fafc;border:1px solid rgba(255,255,255,0.25);border-radius:999px;padding:2px 8px;font-size:0.9em;cursor:pointer;">CANCELAR</button>
          `;
        }
      } else if (b.mode === "frag") {
        modePill.innerHTML = `
          <span>FRAG <b>${selUnit.name.split(" ")[0]}</b> · toca no alvo no campo</span>
          <button type="button" id="cancel-mode-pill-btn" style="background:#1e293b;color:#f8fafc;border:1px solid rgba(255,255,255,0.25);border-radius:999px;padding:2px 8px;font-size:0.9em;cursor:pointer;">CANCELAR</button>
        `;
      } else if (b.mode === "smoke") {
        modePill.innerHTML = `
          <span>FUMO <b>${selUnit.name.split(" ")[0]}</b> · toca onde lançar</span>
          <button type="button" id="cancel-mode-pill-btn" style="background:#1e293b;color:#f8fafc;border:1px solid rgba(255,255,255,0.25);border-radius:999px;padding:2px 8px;font-size:0.9em;cursor:pointer;">CANCELAR</button>
        `;
      } else {
        modePill.innerHTML = `
          <span>ORDENS OCULTAS · campo livre</span>
          <button type="button" id="restore-orders-pill-btn" style="background:rgba(78,242,161,0.22);color:#4ef2a1;border:1px solid #4ef2a1;border-radius:999px;padding:2px 8px;font-size:0.9em;cursor:pointer;">MOSTRAR</button>
        `;
      }

      const firePillBtn = modePill.querySelector("#confirm-fire-pill-btn");
      if (firePillBtn) {
        firePillBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          b.mode = "normal";
          b.ordersMinimized = false;
          fireAtTarget();
        });
      }

      const cBtn = modePill.querySelector("#cancel-mode-pill-btn");
      if (cBtn) {
        cBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          b.mode = "normal";
          b.hoverTile = null;
          b.ordersMinimized = false;
          renderBattle();
        });
      }

      const rBtn = modePill.querySelector("#restore-orders-pill-btn");
      if (rBtn) {
        rBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          b.ordersMinimized = false;
          renderBattle();
        });
      }
    } else {
      modePill.style.display = "none";
    }
  }

  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };

  ensureEndTurnVisible(b);

  const unitHpEl = document.getElementById("unit-hp");
  const unitApEl = document.getElementById("unit-ap");
  const unitAmmoEl = document.getElementById("unit-ammo");
  const hitChanceEl = document.getElementById("hit-chance");

  const battleSideEl = document.querySelector("#tactical .battle-side");
  let selDock = document.getElementById("oz-xcom-selected-dock");
  if (battleSideEl && !selDock) {
    selDock = document.createElement("div");
    selDock.id = "oz-xcom-selected-dock";
    const actionRowEl = document.getElementById("oz-bottom-actions");
    if (actionRowEl) battleSideEl.insertBefore(selDock, actionRowEl);
    else battleSideEl.appendChild(selDock);
  }

  if (selUnit) {
    const maxMove = getUnitMoveRange(selUnit);
    const postureName = selUnit.crouched ? "AGACHADO" : "DE PÉ";
    const fragsQty = selUnit.frags ?? 0;
    const smokesQty = selUnit.smokes ?? 0;
    const medkitsQty = selUnit.medkits ?? 0;
    setText("selected-unit", `${selUnit.name} · ${selUnit.role}`);
    if (unitHpEl && unitApEl && unitAmmoEl) {
      unitHpEl.textContent = `${selUnit.hp}/${selUnit.maxHp} HP`;
      unitApEl.textContent = `${selUnit.ap}/${selUnit.maxAp} PA`;
      unitAmmoEl.textContent = `${selUnit.ammo}/${selUnit.maxAmmo} MUN`;
    }

    if (selDock) {
      selDock.style.display = "flex";
      selDock.className = "unit-context";
      const canAct = b.phase === "player" && selUnit.ap >= 1;
      const canFire = canAct && selUnit.ammo > 0 && Boolean(selEnemy);
      const canReload = canAct && selUnit.ammo < selUnit.maxAmmo;
      const canOverwatch = canAct && selUnit.ammo > 0;
      const canFrag = canAct && fragsQty > 0;
      const canSmoke = canAct && smokesQty > 0;
      const canMedkit = canAct && medkitsQty > 0 && selUnit.hp < selUnit.maxHp;

      selDock.innerHTML = `
        <div class="oz-sel-top-row">
          <div class="oz-sel-identity">
            ${getUnitVisualBadge(selUnit, false)}
            <div style="min-width:0;">
              <div class="oz-sel-name">${selUnit.name}</div>
              <div class="oz-sel-role">${selUnit.role.toUpperCase()} · ${postureName} · ALC ${maxMove} · ${getTileMeta(b, selUnit.x, selUnit.y).sectorName} (Z${getTileElevation(b, selUnit.x, selUnit.y) >= 0 ? "+" + getTileElevation(b, selUnit.x, selUnit.y) : getTileElevation(b, selUnit.x, selUnit.y)})</div>
            </div>
          </div>
          <div class="oz-sel-vitals">
            <span>HP <b>${selUnit.hp}</b>/${selUnit.maxHp}</span>
            <span>PA <b>${selUnit.ap}</b>/${selUnit.maxAp}</span>
            <span>MUN <b>${selUnit.ammo}</b>/${selUnit.maxAmmo}</span>
          </div>
        </div>
        <div class="oz-sel-actions-grid">
          <button type="button" id="oz-dock-move" class="oz-tactical-act-btn primary-move ${b.mode === "move" ? "is-active" : ""}" ${!canAct ? "disabled" : ""}>
            <span class="oz-act-ico">➤</span>
            <span>MOVER</span>
          </button>
          <button type="button" id="oz-dock-fire" class="oz-tactical-act-btn primary-fire ${b.mode === "fire" ? "is-active" : ""}" ${!canFire ? "disabled" : ""}>
            <span class="oz-act-ico">⌖</span>
            <span>DISPARAR</span>
          </button>
          <button type="button" id="oz-dock-reload" class="oz-tactical-act-btn" ${!canReload ? "disabled" : ""}>
            <span class="oz-act-ico">↻</span>
            <span>RECARREGAR</span>
            <span class="oz-act-qty">${selUnit.ammo}/${selUnit.maxAmmo}</span>
          </button>
          <button type="button" id="oz-dock-cover" class="oz-tactical-act-btn ${selUnit.crouched ? "is-active" : ""}" ${!canAct ? "disabled" : ""}>
            <span class="oz-act-ico">🛡</span>
            <span>COBERTURA</span>
          </button>
          <button type="button" id="oz-dock-overwatch" class="oz-tactical-act-btn ${selUnit.overwatch ? "is-active" : ""}" ${!canOverwatch ? "disabled" : ""}>
            <span class="oz-act-ico">👁</span>
            <span>VIGILÂNCIA</span>
          </button>
          <button type="button" id="oz-dock-frag" class="oz-tactical-act-btn ${b.mode === "frag" ? "is-active" : ""}" ${!canFrag ? "disabled" : ""}>
            <span class="oz-act-ico">💣</span>
            <span>GRANADA</span>
            <span class="oz-act-qty">×${fragsQty}</span>
          </button>
          <button type="button" id="oz-dock-smoke" class="oz-tactical-act-btn ${b.mode === "smoke" ? "is-active" : ""}" ${!canSmoke ? "disabled" : ""}>
            <span class="oz-act-ico">☁</span>
            <span>FUMO</span>
            <span class="oz-act-qty">×${smokesQty}</span>
          </button>
          <button type="button" id="oz-dock-medkit" class="oz-tactical-act-btn" ${!canMedkit ? "disabled" : ""}>
            <span class="oz-act-ico">✚</span>
            <span>KIT MÉDICO</span>
            <span class="oz-act-qty">×${medkitsQty}</span>
          </button>
        </div>
      `;

      const bindDock = (id, fn) => {
        const el = selDock.querySelector(`#${id}`);
        if (el) el.addEventListener("click", (ev) => { ev.stopPropagation(); fn(); });
      };
      bindDock("oz-dock-move", () => { hideFloatingOrdersNow(); toggleMoveModeSelectedUnit(); });
      bindDock("oz-dock-fire", () => {
        if (!selEnemy) {
          addBattleLog("Seleciona um inimigo no campo para apontar e disparar.");
          return;
        }
        fireAtTarget();
      });
      bindDock("oz-dock-reload", () => reloadSelectedUnit());
      bindDock("oz-dock-cover", () => toggleCrouchSelectedUnit());
      bindDock("oz-dock-overwatch", () => overwatchSelectedUnit());
      bindDock("oz-dock-frag", () => {
        b.mode = "frag";
        b.ordersMinimized = true;
        hideFloatingOrdersNow();
        addBattleLog("Modo GRANADA FRAG: toca na área do campo onde queres lançar.");
        renderBattle();
      });
      bindDock("oz-dock-smoke", () => {
        b.mode = "smoke";
        b.ordersMinimized = true;
        hideFloatingOrdersNow();
        addBattleLog("Modo GRANADA FUMO: toca na área do campo onde queres lançar.");
        renderBattle();
      });
      bindDock("oz-dock-medkit", () => useMedkitSelectedUnit());
    }
  } else if (selEnemy) {
    const cover = getTileCoverAt(b, selEnemy.x, selEnemy.y);
    const coverText = cover === 2 ? "COB. PESADA" : cover === 1 ? "MEIA COB." : "SEM COB.";
    setText("selected-unit", "ALVO HOSTIL");
    if (selDock) {
      selDock.style.display = "flex";
      selDock.className = "enemy-context";
      selDock.innerHTML = `
        <div class="oz-sel-top-row">
          <div class="oz-sel-identity">
            ${getUnitVisualBadge(selEnemy, true)}
            <div style="min-width:0;">
              <div class="oz-sel-name" style="color:#fca5a5;">${selEnemy.name}</div>
              <div class="oz-sel-role">${selEnemy.archetypeId.toUpperCase()} · ${coverText}</div>
            </div>
          </div>
          <div class="oz-sel-vitals">
            <span>HP <b>${selEnemy.hp}</b>/${selEnemy.maxHp}</span>
          </div>
        </div>
      `;
    }
  } else {
    const aliveAllies = b.units.filter((u) => u.hp > 0).length;
    const aliveEnemies = b.enemies.filter((e) => e.hp > 0).length;
    setText("selected-unit", "COMANDO TÁTICO");
    if (selDock) {
      selDock.style.display = "flex";
      selDock.className = "general-context";
      selDock.innerHTML = `
        <div class="oz-sel-top-row">
          <div class="oz-sel-identity">
            <div style="min-width:0;">
              <div class="oz-sel-name" style="color:#7dd3fc;">TURNO ${b.turn} · ${b.phase === "player" ? "FASE DA UNIDADE ZERO" : "FASE HOSTIL"}</div>
              <div class="oz-sel-role">${b.mission.objective}</div>
            </div>
          </div>
          <div class="oz-sel-vitals">
            <span>ALIADOS <b>${aliveAllies}</b></span>
            <span>HOSTIS <b>${aliveEnemies}</b></span>
          </div>
        </div>
      `;
    }
  }

  if (selUnit && selEnemy) {
    const chance = calculateHitChance(selUnit, selEnemy, b);
    const cover = getTileCoverAt(b, selEnemy.x, selEnemy.y);
    const coverText = cover === 2 ? "COB. PESADA" : cover === 1 ? "MEIA COB." : "SEM COB.";
    const estDmg = estimateUnitDamage(selUnit, selEnemy);
    setText("target-info", `${selEnemy.name} (${selEnemy.hp}/${selEnemy.maxHp} HP · ${coverText})`);
    if (hitChanceEl) hitChanceEl.textContent = `PRECISÃO: ${chance}% · DANO EST.: ~${estDmg}`;
  } else if (selEnemy) {
    const cover = getTileCoverAt(b, selEnemy.x, selEnemy.y);
    const coverText = cover === 2 ? "COB. PESADA" : cover === 1 ? "MEIA COB." : "SEM COB.";
    setText("target-info", `${selEnemy.name} (${selEnemy.hp}/${selEnemy.maxHp} HP · ${coverText})`);
    if (hitChanceEl) hitChanceEl.textContent = "PRECISÃO: --% · DANO EST.: --";
  } else {
    setText("target-info", "SEM ALVO SELECIONADO");
    if (hitChanceEl) hitChanceEl.textContent = "PRECISÃO: --% · DANO EST.: --";
  }

  const logEl = document.getElementById("battle-log");
  if (logEl) logEl.textContent = b.log;
}

function handleCellClick(x, y) {
  const b = state.battle;
  if (!b || b.phase !== "player") return;

  const selUnit = getSelectedUnit();
  const enemyHere = b.enemies.find((e) => e.x === x && e.y === y && e.hp > 0);
  const unitHere = b.units.find((u) => u.x === x && u.y === y && u.hp > 0);

  if (b.mode === "frag" && selUnit) {
    throwFragGrenade(selUnit, x, y);
    return;
  }

  if (b.mode === "smoke" && selUnit) {
    throwSmokeGrenade(selUnit, x, y);
    return;
  }

  if (enemyHere) {
    b.selectedTargetId = enemyHere.id;
    if (b.mode === "fire" && selUnit) {
      const chance = calculateHitChance(selUnit, enemyHere, b);
      const dmg = estimateUnitDamage(selUnit, enemyHere);
      addBattleLog(`Mira trancada em ${enemyHere.name} (${chance}% acerto · ~${dmg} dano) — confirma DISPARAR.`);
    } else {
      addBattleLog(`Alvo selecionado: ${enemyHere.name} (${enemyHere.archetypeId.toUpperCase()}).`);
    }
    renderBattle();
    return;
  }

  if (unitHere) {
    if (b.selectedUnitId === unitHere.id) {
      b.selectedUnitId = null;
      b.mode = "normal";
      addBattleLog(`Ordens de ${unitHere.name} recolhidas.`);
    } else {
      b.selectedUnitId = unitHere.id;
      b.mode = "normal";
      b.ordersMinimized = false;
      b.orderTab = "mov";
      unitHere.overwatch = false;
      centerCameraOnUnit(unitHere);
      addBattleLog(`Operacional selecionado: ${unitHere.name} (${unitHere.crouched ? "Agachado/Cauteloso: 2" : "Em pé/Correr: 4"}).`);
    }
    renderBattle();
    return;
  }

  const hostageAtClick = (b.hostages || []).find((h) => !h.rescued && h.x === x && h.y === y);
  if (hostageAtClick) {
    addBattleLog(`${hostageAtClick.name} [SOS] aguarda resgate — aproxima um operacional a 1 casa.`);
    return;
  }

  if (selUnit && selUnit.ap >= 1 && b.grid[y][x] !== 3) {
    const reachableMap = getReachableTiles(b, selUnit);
    const targetKey = `${x},${y}`;
    if (reachableMap.has(targetKey)) {
      const prevX = selUnit.x;
      const prevY = selUnit.y;
      const moveType = selUnit.crouched ? "avançou cautelosamente" : "correu";
      selUnit.facingX = (x - prevX) >= 0 ? 1 : -1;
      selUnit.x = x;
      selUnit.y = y;
      spawnBattleVfx({
        type: "move_anim",
        unitId: selUnit.id,
        fromX: prevX,
        fromY: prevY,
        duration: selUnit.crouched ? 460 : 340
      });
      centerCameraOnUnit(selUnit);
      selUnit.ap -= 1;
      selUnit.hunker = false;
      selUnit.stunned = false;
      if (b.mode === "move") { b.mode = "normal"; b.ordersMinimized = false; }

      let rescuedMsg = "";
      if (b.hostages && b.hostages.length) {
        b.hostages.forEach((h) => {
          if (!h.rescued && Math.abs(selUnit.x - h.x) + Math.abs(selUnit.y - h.y) <= 1) {
            h.rescued = true;
            b.units.push({
              id: h.id,
              name: h.name,
              codename: "RESGATE",
              role: h.role,
              side: "player",
              x: h.x,
              y: h.y,
              hp: h.hp,
              maxHp: h.maxHp,
              ap: 2,
              maxAp: 2,
              ammo: 10,
              maxAmmo: 10,
              aim: h.aim,
              dodge: 14,
              medkits: h.role === "Médico" ? 2 : 0,
              frags: 1,
              smokes: 1,
              overwatch: false,
              hunker: false,
              crouched: false,
              stunned: false
            });
            rescuedMsg = ` | RESGATE: ${h.name} estabilizado e ativo na equipa!`;
          }
        });
      }

      addBattleLog(`${selUnit.name} ${moveType} para (${x + 1},${y + 1}).${rescuedMsg}`);
      renderBattle();
      checkBattleOutcome();
    }
  }
}

function throwFragGrenade(unit, tx, ty) {
  const b = state.battle;
  if (!b || !unit || unit.ap < 1 || unit.frags <= 0) return;

  unit.ap -= 1;
  unit.frags -= 1;
  b.mode = "normal";
  b.hoverTile = null;
  b.ordersMinimized = false;

  const radius = 1;
  const baseDamage = 32 + getBuildingLevel("b-armory") * 4;
  let hits = 0;

  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      const cx = tx + dx;
      const cy = ty + dy;
      if (cx < 0 || cx >= GRID_W || cy < 0 || cy >= GRID_H) continue;

      if (b.grid[cy][cx] === 1 || b.grid[cy][cx] === 4) {
        b.grid[cy][cx] = 0;
      }

      const en = b.enemies.find((e) => e.x === cx && e.y === cy && e.hp > 0);
      if (en) {
        const dmg = Math.max(10, baseDamage - Math.floor((en.armor || 0) * 0.35));
        en.hp = Math.max(0, en.hp - dmg);
        hits++;
      }

      const ally = b.units.find((u) => u.x === cx && u.y === cy && u.hp > 0 && u.id !== unit.id);
      if (ally) {
        const allyDmg = Math.max(4, Math.floor(baseDamage * 0.4));
        ally.hp = Math.max(0, ally.hp - allyDmg);
      }
    }
  }

  spawnBattleVfx({ type: "explosion", x: tx, y: ty, duration: 640 });
  spawnBattleVfx({ type: "floater", x: tx, y: ty, text: hits > 0 ? `BOOM! (${hits})` : "EXPLOSÃO", color: "#fb923c", duration: 760 });
  addBattleLog(`${unit.name} lançou granada de fragmentação em (${tx + 1},${ty + 1}) — ${hits} inimigo(s) atingido(s).`);
  renderBattle();
  checkBattleOutcome();
}

function throwSmokeGrenade(unit, tx, ty) {
  const b = state.battle;
  if (!b || !unit || unit.ap < 1 || unit.smokes <= 0) return;

  unit.ap -= 1;
  unit.smokes -= 1;
  b.mode = "normal";
  b.hoverTile = null;
  b.ordersMinimized = false;

  b.smokes.push({ x: tx, y: ty, turns: 2 });
  if (tx + 1 < GRID_W) b.smokes.push({ x: tx + 1, y: ty, turns: 2 });
  if (tx - 1 >= 0) b.smokes.push({ x: tx - 1, y: ty, turns: 2 });

  spawnBattleVfx({ type: "floater", x: tx, y: ty, text: "FUMO TÁTICO", color: "#e2e8f0", duration: 760 });
  addBattleLog(`${unit.name} lançou cortina de fumo em (${tx + 1},${ty + 1}).`);
  renderBattle();
}

function fireAtTarget() {
  const b = state.battle;
  if (!b || b.phase !== "player") return;
  const unit = getSelectedUnit();
  const target = getSelectedEnemy();
  if (!unit || !target) {
    addBattleLog("Seleciona um operacional e um alvo inimigo.");
    return;
  }
  if (unit.ap < 1) {
    addBattleLog(`${unit.name} não tem Pontos de Ação suficientes.`);
    return;
  }
  if (unit.ammo <= 0) {
    addBattleLog(`${unit.name} está sem munições! Usa RECARREGAR.`);
    return;
  }
  if (!hasLineOfSight3D(b, unit.x, unit.y, target.x, target.y)) {
    addBattleLog(`Linha de visão bloqueada pelo relevo/escarpa entre ${unit.name} e ${target.name}!`);
    return;
  }

  unit.ap -= 1;
  unit.ammo -= 1;
  unit.hunker = false;

  const chance = calculateHitChance(unit, target, b);
  const roll = Math.random() * 100;

  if (roll <= chance) {
    const armoryBonus = getBuildingLevel("b-armory") * 4;
    const baseDmg = unit.role === "Atirador de Elite" ? 42 : unit.role === "Pesado" ? 36 : 28;
    const rawDmg = baseDmg + armoryBonus;
    const armorMitigation = Math.floor((target.armor || 0) * 0.45);
    const finalDmg = Math.max(8, rawDmg - armorMitigation);
    target.hp = Math.max(0, target.hp - finalDmg);
    unit.facingX = (target.x - unit.x) >= 0 ? 1 : -1;
    spawnBattleVfx({ type: "shot", shooterId: unit.id, fromX: unit.x, fromY: unit.y, toX: target.x, toY: target.y, color: "#38bdf8", hit: true, duration: 420 });
    spawnBattleVfx({ type: "floater", x: target.x, y: target.y, text: `-${finalDmg} HP`, color: "#4ef2a1", duration: 750 });
    addBattleLog(`${unit.name} acertou em ${target.name} (${chance}%) — ${finalDmg} de dano!`);
  } else {
    spawnBattleVfx({ type: "shot", fromX: unit.x, fromY: unit.y, toX: target.x, toY: target.y, color: "#94a3b8", hit: false, duration: 380 });
    spawnBattleVfx({ type: "floater", x: target.x, y: target.y, text: "FALHOU", color: "#cbd5e1", duration: 680 });
    addBattleLog(`${unit.name} falhou o disparo contra ${target.name} (${chance}%).`);
  }

  if (target.hp <= 0) {
    const nextEnemy = b.enemies.find((e) => e.hp > 0);
    b.selectedTargetId = nextEnemy ? nextEnemy.id : null;
  }

  renderBattle();
  checkBattleOutcome();
}

function reloadSelectedUnit() {
  const b = state.battle;
  if (!b || b.phase !== "player") return;
  const unit = getSelectedUnit();
  if (!unit || unit.ap < 1) {
    addBattleLog("Sem PA para recarregar.");
    return;
  }
  unit.ap -= 1;
  unit.ammo = unit.maxAmmo;
  spawnBattleVfx({ type: "floater", x: unit.x, y: unit.y, text: "RECARREGADO", color: "#38bdf8", duration: 680 });
  addBattleLog(`${unit.name} recarregou a arma (${unit.ammo}/${unit.maxAmmo}).`);
  renderBattle();
}

function overwatchSelectedUnit() {
  const b = state.battle;
  if (!b || b.phase !== "player") return;
  const unit = getSelectedUnit();
  if (!unit || unit.ap < 1) {
    addBattleLog("Sem PA para entrar em vigilância.");
    return;
  }
  unit.ap -= 1;
  unit.overwatch = true;
  spawnBattleVfx({ type: "floater", x: unit.x, y: unit.y, text: "VIGILÂNCIA", color: "#facc15", duration: 720 });
  addBattleLog(`${unit.name} entrou em VIGILÂNCIA.`);
  renderBattle();
}

function hunkerSelectedUnit() {
  const b = state.battle;
  if (!b || b.phase !== "player") return;
  const unit = getSelectedUnit();
  if (!unit || unit.ap < 1) {
    addBattleLog("Sem PA para HUNKER DOWN.");
    return;
  }
  unit.ap -= 1;
  unit.hunker = true;
  spawnBattleVfx({ type: "floater", x: unit.x, y: unit.y, text: "COBERTURA +", color: "#38bdf8", duration: 720 });
  addBattleLog(`${unit.name} assumiu posição defensiva (HUNKER DOWN).`);
  renderBattle();
}

function useMedkitSelectedUnit() {
  const b = state.battle;
  if (!b || b.phase !== "player") return;
  const unit = getSelectedUnit();
  if (!unit || unit.ap < 1) {
    addBattleLog("Sem PA para usar Kit Médico.");
    return;
  }
  if (unit.medkits <= 0) {
    addBattleLog(`${unit.name} não tem Kits Médicos.`);
    return;
  }
  if (unit.hp >= unit.maxHp) {
    addBattleLog(`${unit.name} já está com a vida máxima.`);
    return;
  }

  unit.ap -= 1;
  unit.medkits -= 1;
  const heal = unit.role === "Médico" ? 45 : 30;
  unit.hp = Math.min(unit.maxHp, unit.hp + heal);
  spawnBattleVfx({ type: "floater", x: unit.x, y: unit.y, text: `+${heal} HP`, color: "#4ef2a1", duration: 760 });
  addBattleLog(`${unit.name} recuperou ${heal} HP com Kit Médico (${unit.hp}/${unit.maxHp}).`);
  renderBattle();
}

function endPlayerTurn() {
  const b = state.battle;
  if (!b || b.phase !== "player") return;
  if (checkBattleOutcome()) return;

  b.phase = "enemy";
  b.mode = "normal";
  renderBattle();

  const aliveEnemies = b.enemies.filter((e) => e.hp > 0);
  aliveEnemies.forEach((en) => {
    const aliveUnits = b.units.filter((u) => u.hp > 0);
    if (!aliveUnits.length) return;

    aliveUnits.sort((a, c) => (Math.abs(a.x - en.x) + Math.abs(a.y - en.y)) - (Math.abs(c.x - en.x) + Math.abs(c.y - en.y)));
    const target = aliveUnits[0];
    const dist = Math.abs(en.x - target.x) + Math.abs(en.y - target.y);

    if (dist > 2) {
      const steps = Math.min(en.moveRange || 2, dist - 2);
      for (let s = 0; s < steps; s++) {
        const candidates = [
          [en.x + Math.sign(target.x - en.x), en.y],
          [en.x, en.y + Math.sign(target.y - en.y)],
          [en.x, en.y - 1],
          [en.x, en.y + 1],
          [en.x - 1, en.y]
        ];
        let moved = false;
        for (const [nx, ny] of candidates) {
          if (nx === en.x && ny === en.y) continue;
          if (nx < 0 || nx >= GRID_W || ny < 0 || ny >= GRID_H) continue;
          if (!canStepBetweenCells(b, en.x, en.y, nx, ny)) continue;
          if (b.units.some((u) => u.x === nx && u.y === ny && u.hp > 0)) continue;
          if (b.enemies.some((other) => other.id !== en.id && other.x === nx && other.y === ny && other.hp > 0)) continue;
          if ((b.hostages || []).some((h) => !h.rescued && h.x === nx && h.y === ny)) continue;
          en.x = nx;
          en.y = ny;
          moved = true;
          break;
        }
        if (!moved) break;
      }
    }

    const watcher = aliveUnits.find((u) => u.overwatch && u.ammo > 0);
    if (watcher) {
      watcher.overwatch = false;
      watcher.ammo -= 1;
      const owDmg = 20;
      en.hp = Math.max(0, en.hp - owDmg);
      addBattleLog(`${watcher.name} disparou em VIGILÂNCIA contra ${en.name} (-${owDmg} HP)!`);
      if (en.hp <= 0) return;
    }

    if (!hasLineOfSight3D(b, en.x, en.y, target.x, target.y)) return;
    const cover = getTileCoverAt(b, target.x, target.y);
    const eElevDiff = getTileElevation(b, en.x, en.y) - getTileElevation(b, target.x, target.y);
    let eChance = (en.aim || 65) - Math.max(0, Math.abs(en.x - target.x) + Math.abs(en.y - target.y) - 2) * 4;
    if (eElevDiff > 0) eChance += Math.min(20, eElevDiff * 12);
    else if (eElevDiff < 0) eChance += Math.max(-18, eElevDiff * 10);
    if (cover === 1) eChance -= target.hunker ? 40 : 25;
    if (cover === 2) eChance -= target.hunker ? 55 : 40;
    if (isInSmoke(b, target.x, target.y)) eChance -= 25;

    if (Math.random() * 100 <= Math.max(10, Math.min(90, eChance))) {
      let dmg = en.damage;
      if (en.archetypeId === "stalker" && cover === 0) dmg += 6;
      if (target.hunker) dmg = Math.round(dmg * 0.65);
      dmg = Math.max(6, dmg);
      target.hp = Math.max(0, target.hp - dmg);
      if (en.archetypeId === "psycher") target.stunned = true;
      spawnBattleVfx({ type: "shot", fromX: en.x, fromY: en.y, toX: target.x, toY: target.y, color: "#f87171", hit: true, duration: 420 });
      spawnBattleVfx({ type: "floater", x: target.x, y: target.y, text: `-${dmg} HP`, color: "#f87171", duration: 750 });
      addBattleLog(`${en.name} atingiu ${target.name} por ${dmg} HP!`);
    } else {
      spawnBattleVfx({ type: "shot", fromX: en.x, fromY: en.y, toX: target.x, toY: target.y, color: "#fca5a5", hit: false, duration: 380 });
      addBattleLog(`${en.name} disparou contra ${target.name}, mas falhou.`);
    }
  });

  b.smokes = (b.smokes || [])
    .map((s) => ({ ...s, turns: s.turns - 1 }))
    .filter((s) => s.turns > 0);

  if (checkBattleOutcome()) return;

  b.turn += 1;
  b.phase = "player";
  b.units.forEach((u) => {
    if (u.hp > 0) {
      u.ap = u.maxAp;
      u.overwatch = false;
    }
  });

  const firstAlive = b.units.find((u) => u.hp > 0);
  if (firstAlive) b.selectedUnitId = firstAlive.id;

  addBattleLog(`Turno ${b.turn} iniciado — Ordens da Unidade ZERO.`);
  renderBattle();
  checkBattleOutcome();
}

function checkBattleOutcome() {
  const b = state.battle;
  if (!b) return false;

  const anyEnemyAlive = b.enemies.some((e) => e.hp > 0);
  const anyUnitAlive = b.units.some((u) => u.hp > 0);

  if (!anyEnemyAlive) {
    const mission = b.mission;
    const missionIndex = b.missionIndex;
    state.battle = null;

    state.credits += mission.rewards.credits || 0;
    state.materials += mission.rewards.materials || 0;
    state.alien += mission.rewards.alien || 0;
    state.metrics.research = Math.min(100, state.metrics.research + (mission.rewards.research || 0));

    if (!state.completedMissions.includes(mission.id)) {
      state.completedMissions.push(mission.id);
    }
    if (missionIndex + 1 > state.currentMissionIndex && missionIndex + 1 < CAMPAIGN_MISSIONS.length) {
      state.currentMissionIndex = missionIndex + 1;
    }

    b.units.forEach((bu) => {
      const ro = state.roster.find((r) => r.id === bu.id);
      if (ro) {
        ro.hp = bu.hp > 0 ? bu.hp : Math.max(15, Math.round(ro.maxHp * 0.35));
        ro.status = bu.hp > 0 ? "PRONTO" : "FERIDO";
        ro.xp += mission.rewards.xp || 30;
        if (ro.xp >= ro.level * 60) {
          ro.level += 1;
          ro.aim = Math.min(96, ro.aim + 2);
        }
      }
    });

    setTacticalViewportLock(false);
    saveState();
    renderCommand();
    presentMissionChoiceModal(mission, missionIndex);
    return true;
  }

  if (!anyUnitAlive) {
    state.battle = null;
    state.metrics.threat = Math.min(100, state.metrics.threat + 12);
    state.roster.forEach((ro) => {
      if (state.selectedSquadIds.includes(ro.id)) {
        ro.status = "FERIDO";
        ro.hp = Math.max(20, Math.round(ro.maxHp * 0.4));
      }
    });
    setTacticalViewportLock(false);
    saveState();
    renderCommand();
    openModal(`
      <h3>OPERAÇÃO FALHADA</h3>
      <p>A equipa recuou sob fogo pesado. A ameaça alienígena aumentou (+12%) e os operacionais necessitam de recuperação.</p>
      <button class="primary" onclick="closeModal(); goToScreen('command');">REGRESSAR AO COMANDO</button>
    `);
    return true;
  }

  return false;
}

function presentMissionChoiceModal(mission, missionIndex) {
  const ch = mission.choice;
  const numLabel = formatMissionNumber(mission.number);

  if (!ch) {
    openModal(`
      <h3>MISSÃO CONCLUÍDA — ${mission.title.toUpperCase()}</h3>
      <p>Recompensas recebidas: +${mission.rewards.credits} Créditos, +${mission.rewards.materials} Materiais.</p>
      <button class="primary" onclick="closeModal(); goToScreen('missions');">CONTINUAR</button>
    `);
    return;
  }

  const isFinalMission = missionIndex === CAMPAIGN_MISSIONS.length - 1 || Boolean(ch.optionA.finalTag);

  const buildOptBtn = (key, opt) => {
    const encoded = encodeURIComponent(JSON.stringify(opt));
    return `<button class="primary full" style="margin-top:8px;" onclick="applyMissionChoice('${mission.id}', ${isFinalMission}, '${encoded}')">${opt.label}</button>`;
  };

  let optsHtml = buildOptBtn("A", ch.optionA) + buildOptBtn("B", ch.optionB);
  if (ch.optionC) {
    optsHtml += buildOptBtn("C", ch.optionC);
  }

  openModal(`
    <h3>VITÓRIA — ${numLabel}. ${mission.title.toUpperCase()}</h3>
    <p>Recompensas: +${mission.rewards.credits} Créditos · +${mission.rewards.materials} Materiais · +${mission.rewards.alien || 0} Tec. Alienígena</p>
    <hr style="border-color:rgba(255,255,255,0.12);margin:10px 0;">
    <p><b>DECISÃO ESTRATÉGICA:</b> ${ch.prompt}</p>
    ${optsHtml}
  `);
}

function applyMissionChoice(missionId, isFinalMission, encodedOpt) {
  let opt = null;
  try {
    opt = JSON.parse(decodeURIComponent(encodedOpt));
  } catch (_) {}

  if (opt && opt.effects) {
    const e = opt.effects;
    state.metrics.trust = Math.max(0, Math.min(100, state.metrics.trust + (e.trust || 0)));
    state.metrics.resources = Math.max(0, Math.min(100, state.metrics.resources + (e.resources || 0)));
    state.metrics.research = Math.max(0, Math.min(100, state.metrics.research + (e.research || 0)));
    state.metrics.threat = Math.max(0, Math.min(100, state.metrics.threat + (e.threat || 0)));
    if (e.credits) state.credits += e.credits;
    if (e.materials) state.materials += e.materials;
    if (e.alien) state.alien += e.alien;
  }

  if (isFinalMission) {
    const ending = resolveCampaignEnding(state.metrics, opt ? opt.finalTag : null);
    state.lastEnding = ending;
    saveState();
    renderCommand();
    openModal(`
      <h3>FINAL DA CAMPANHA — ${ending.title.toUpperCase()}</h3>
      <p>${ending.summary}</p>
      <p style="font-size:0.85em;opacity:0.85;">
        Indicadores finais — Confiança: ${state.metrics.trust} · Recursos: ${state.metrics.resources} · Investigação: ${state.metrics.research} · Ameaça: ${state.metrics.threat}
      </p>
      <button class="primary full" style="margin-top:10px;" onclick="closeModal(); goToScreen('command');">VOLTAR AO COMANDO</button>
    `);
    return;
  }

  saveState();
  renderCommand();
  renderCampaignMissions();
  closeModal();
  goToScreen("missions");
}

// ---------------------------------------------------------------------------
// 7. INICIALIZAÇÃO DE EVENTOS
// ---------------------------------------------------------------------------


function toggleGameFullscreen() {
  const docEl = document.documentElement;
  const isFs = Boolean(
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.msFullscreenElement
  );
  try {
    if (!isFs) {
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen({ navigationUI: "hide" }).catch(() => {});
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
      } else if (docEl.msRequestFullscreen) {
        docEl.msRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    }
  } catch (_) {}
}

function ensureGlobalResponsiveShell() {
  setTacticalViewportLock(Boolean(state.battle && document.getElementById("tactical")?.classList.contains("active")));
  if (!document.getElementById("oz-fullscreen-toggle-btn") && document.body) {
    const fsBtn = document.createElement("button");
    fsBtn.id = "oz-fullscreen-toggle-btn";
    fsBtn.type = "button";
    fsBtn.textContent = "⛶ ECRÃ INTEIRO";
    fsBtn.addEventListener("click", toggleGameFullscreen);
    document.body.appendChild(fsBtn);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initGroundTileAssets();
  ensureGlobalResponsiveShell();
  let resizeTimer = null;
  const handleViewportChange = () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (state.battle) {
        const canvas = document.getElementById("iso-battle-canvas");
        if (canvas) clampBattlePan(state.battle, getIsoMetrics(canvas, true));
        renderBattle();
      }
    }, 60);
  };
  window.addEventListener("resize", handleViewportChange);
  window.addEventListener("orientationchange", handleViewportChange);
  document.addEventListener("fullscreenchange", handleViewportChange);
  document.addEventListener("webkitfullscreenchange", handleViewportChange);
  syncUnitStatsWithBase();
  renderCommand();
  renderSquad();
  renderBase();
  renderCampaignMissions();
  renderIntelligence();

  document.querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dest = btn.getAttribute("data-go");
      if (dest) goToScreen(dest);
    });
  });

  const closeModalBtn = document.getElementById("close-modal");
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  const modalEl = document.getElementById("modal");
  if (modalEl) {
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) closeModal();
    });
  }

  const fireBtn = document.getElementById("fire-btn");
  if (fireBtn) fireBtn.addEventListener("click", fireAtTarget);

  const reloadBtn = document.getElementById("reload-btn");
  if (reloadBtn) reloadBtn.addEventListener("click", reloadSelectedUnit);

  const overwatchBtn = document.getElementById("overwatch-btn");
  if (overwatchBtn) overwatchBtn.addEventListener("click", overwatchSelectedUnit);

  const hunkerBtn = document.getElementById("hunker-btn");
  if (hunkerBtn) hunkerBtn.addEventListener("click", hunkerSelectedUnit);

  const medkitBtn = document.getElementById("medkit");
  if (medkitBtn) medkitBtn.addEventListener("click", useMedkitSelectedUnit);

  const endTurnBtn = document.getElementById("end-turn");
  if (endTurnBtn) endTurnBtn.addEventListener("click", endPlayerTurn);

  const retreatBtn = document.getElementById("retreat");
  if (retreatBtn) {
    retreatBtn.addEventListener("click", () => {
      if (!state.battle) {
        goToScreen("command");
        return;
      }
      state.battle = null;
      setTacticalViewportLock(false);
      state.metrics.threat = Math.min(100, state.metrics.threat + 6);
      saveState();
      goToScreen("command");
    });
  }
});

// ============================================================================
// FASE 4 — EFEITOS VISUAIS E AMBIENTE CINEMATOGRÁFICO (EXCLUSIVAMENTE VISUAL)
// Qualidade gráfica inspirada em XCOM 2, sem alterar mecânicas ou regras.
// ============================================================================

function getAtmosphereProfile(battle) {
  const mIdx = battle ? (battle.missionIndex || 0) : 0;
  const presets = [
    {
      id: "forest_dusk",
      label: "FLORESTA · CREPÚSCULO",
      ambientTop: "#14261c",
      ambientMid: "#1e3526",
      ambientBot: "#0d1812",
      sunAngle: 0.58,
      sunTint: "rgba(255, 214, 153, 0.14)",
      shadowTint: "rgba(3, 8, 6, 0.48)",
      contactTint: "rgba(0, 0, 0, 0.68)",
      fogAlpha: 0.09,
      rainAlpha: 0,
      dustAlpha: 0.04,
      nightFactor: 0.18,
      smokeTint: [215, 226, 218]
    },
    {
      id: "quarantine_haze",
      label: "QUARENTENA · NEVOEIRO TÁTICO",
      ambientTop: "#17202b",
      ambientMid: "#222e3c",
      ambientBot: "#0d131a",
      sunAngle: 0.45,
      sunTint: "rgba(186, 230, 253, 0.10)",
      shadowTint: "rgba(4, 8, 14, 0.50)",
      contactTint: "rgba(0, 0, 0, 0.70)",
      fogAlpha: 0.16,
      rainAlpha: 0,
      dustAlpha: 0.05,
      nightFactor: 0.24,
      smokeTint: [203, 213, 225]
    },
    {
      id: "urban_rain",
      label: "SETOR URBANO · CHUVA LIGEIRA",
      ambientTop: "#131c26",
      ambientMid: "#1b2734",
      ambientBot: "#090e14",
      sunAngle: 0.65,
      sunTint: "rgba(148, 197, 255, 0.09)",
      shadowTint: "rgba(2, 6, 11, 0.46)",
      contactTint: "rgba(0, 0, 0, 0.72)",
      fogAlpha: 0.11,
      rainAlpha: 0.26,
      dustAlpha: 0.0,
      nightFactor: 0.28,
      smokeTint: [188, 200, 214]
    },
    {
      id: "arid_dust",
      label: "PERÍMETRO SECO · POEIRA",
      ambientTop: "#292118",
      ambientMid: "#382c1f",
      ambientBot: "#15100b",
      sunAngle: 0.52,
      sunTint: "rgba(253, 186, 116, 0.16)",
      shadowTint: "rgba(14, 9, 5, 0.47)",
      contactTint: "rgba(0, 0, 0, 0.66)",
      fogAlpha: 0.08,
      rainAlpha: 0,
      dustAlpha: 0.15,
      nightFactor: 0.12,
      smokeTint: [231, 214, 192]
    },
    {
      id: "night_ops",
      label: "OPERAÇÃO NOTURNA · LUZES ARTIFICIAIS",
      ambientTop: "#09111d",
      ambientMid: "#101c2e",
      ambientBot: "#050911",
      sunAngle: 0.72,
      sunTint: "rgba(96, 165, 250, 0.11)",
      shadowTint: "rgba(1, 3, 8, 0.56)",
      contactTint: "rgba(0, 0, 0, 0.76)",
      fogAlpha: 0.12,
      rainAlpha: 0,
      dustAlpha: 0.03,
      nightFactor: 0.44,
      smokeTint: [165, 180, 204]
    }
  ];
  const base = presets[mIdx % presets.length];
  const customId = battle && battle.atmosOverride;
  if (customId) {
    const found = presets.find((p) => p.id === customId);
    if (found) return found;
  }
  return base;
}

function getQualityTier(battle) {
  if (battle && battle.qualityTier) return battle.qualityTier;
  const isSmallScreen = typeof window !== "undefined" && Math.min(window.innerWidth || 800, window.innerHeight || 600) < 520;
  const dpr = typeof window !== "undefined" ? (window.devicePixelRatio || 1) : 1;
  if (isSmallScreen || dpr <= 1.25) return "mobile";
  return "high";
}

function ensurePhase4SceneState(battle) {
  if (!battle) return null;
  if (!battle.p4) {
    const scatters = [];
    for (let i = 0; i < 42; i++) {
      scatters.push({
        gx: ((i * 3.7) % (GRID_W - 1)) + 0.5,
        gy: ((i * 5.3) % (GRID_H - 1)) + 0.5,
        r: 1.1 + (i % 3) * 0.65,
        phase: i * 0.75,
        kind: i % 4 === 0 ? "flag" : i % 2 === 0 ? "spore" : "debris"
      });
    }
    const lights = [];
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const t = battle.grid && battle.grid[y] ? battle.grid[y][x] : 0;
        if (t === 3 || t === 4) {
          lights.push({
            x,
            y,
            isBeacon: t === 3,
            freq: 1.6 + ((x + y) % 4) * 0.55,
            phase: (x * 1.1 + y * 0.8),
            color: t === 3 ? "rgba(78, 242, 161, 0.24)" : "rgba(251, 191, 36, 0.22)"
          });
        }
      }
    }
    const rainDrops = Array.from({ length: 48 }, (_, idx) => ({
      u: ((idx * 0.19) % 1),
      v: ((idx * 0.37) % 1),
      speed: 0.55 + (idx % 5) * 0.12,
      len: 8 + (idx % 4) * 3
    }));

    battle.p4 = {
      scatters,
      lights,
      rainDrops,
      scars: [],
      particles: [],
      shakeMag: 0,
      shakeUntil: 0,
      lastFrameTime: performance.now(),
      fpsSmooth: 60
    };
  }
  return battle.p4;
}

function registerBattleImpactVisual(battle, gx, gy, kind = "impact", count = 8) {
  const p4 = ensurePhase4SceneState(battle);
  if (!p4) return;
  const tier = getQualityTier(battle);
  const maxParticles = tier === "mobile" ? 42 : 110;
  const actualCount = tier === "mobile" ? Math.max(3, Math.ceil(count * 0.5)) : count;

  if (kind === "explosion" || kind === "hit") {
    p4.scars.push({
      x: gx,
      y: gy,
      kind,
      alpha: kind === "explosion" ? 0.52 : 0.32,
      radius: kind === "explosion" ? 1.15 : 0.45
    });
    if (p4.scars.length > 24) p4.scars.shift();
  }

  if (kind === "explosion") {
    p4.shakeMag = Math.min(9, (p4.shakeMag || 0) + 5.5);
    p4.shakeUntil = performance.now() + 360;
  } else if (kind === "hit") {
    p4.shakeMag = Math.min(4.5, (p4.shakeMag || 0) + 1.8);
    p4.shakeUntil = performance.now() + 140;
  }

  for (let i = 0; i < actualCount; i++) {
    if (p4.particles.length >= maxParticles) p4.particles.shift();
    const ang = (Math.PI * 2 * i) / actualCount + (Math.random() - 0.5) * 0.5;
    const spd = kind === "explosion" ? (26 + Math.random() * 54) : kind === "dust" ? (8 + Math.random() * 18) : (16 + Math.random() * 34);
    const isSmoke = kind === "explosion" && i % 2 === 1;
    p4.particles.push({
      gx,
      gy,
      ox: (Math.random() - 0.5) * 8,
      oy: (Math.random() - 0.5) * 4,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd * 0.65 - (kind === "explosion" ? 24 : 10),
      life: 0,
      maxLife: kind === "explosion" ? (520 + Math.random() * 480) : (280 + Math.random() * 320),
      size: isSmoke ? (5 + Math.random() * 6) : (2 + Math.random() * 2.5),
      isSmoke,
      color: isSmoke
        ? "rgba(148, 163, 184, 0.55)"
        : kind === "explosion"
          ? (i % 3 === 0 ? "#fde047" : "#fb923c")
          : kind === "dust"
            ? "rgba(214, 196, 165, 0.55)"
            : "#facc15"
    });
  }
}

function getCameraShakeOffset(battle) {
  const p4 = battle && battle.p4;
  if (!p4 || !p4.shakeMag || performance.now() > p4.shakeUntil) {
    return { dx: 0, dy: 0 };
  }
  const rem = Math.max(0, (p4.shakeUntil - performance.now()) / 360);
  const mag = p4.shakeMag * rem;
  const t = performance.now() * 0.065;
  return {
    dx: Math.sin(t * 1.7) * mag,
    dy: Math.cos(t * 2.3) * mag * 0.75
  };
}

function drawPhase4AtmosphereBackdrop(ctx, battle, m) {
  const atm = getAtmosphereProfile(battle);
  const p4 = ensurePhase4SceneState(battle);
  const now = performance.now();

  if (p4) {
    const dt = Math.max(1, Math.min(100, now - (p4.lastFrameTime || now)));
    p4.lastFrameTime = now;
    const instFps = 1000 / dt;
    p4.fpsSmooth = p4.fpsSmooth * 0.88 + instFps * 0.12;
    if (p4.fpsSmooth < 26 && battle.qualityTier !== "mobile") {
      battle.qualityTier = "mobile";
    }
  }

  const skyGrad = ctx.createLinearGradient(0, 0, m.w, m.h);
  skyGrad.addColorStop(0, atm.ambientTop);
  skyGrad.addColorStop(0.55, atm.ambientMid);
  skyGrad.addColorStop(1, atm.ambientBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, m.w, m.h);

  // Luz direcional suave vinda do quadrante superior esquerdo
  const dirGrad = ctx.createRadialGradient(
    m.w * 0.18,
    m.h * 0.14,
    12,
    m.w * 0.35,
    m.h * 0.35,
    Math.max(m.w, m.h) * 0.85
  );
  dirGrad.addColorStop(0, atm.sunTint);
  dirGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = dirGrad;
  ctx.fillRect(0, 0, m.w, m.h);

  // Reflexo sutil de iluminação na linha do horizonte do cenário
  const horizonY = m.originY - m.tileH * 0.5;
  const reflGrad = ctx.createLinearGradient(0, horizonY - 24, 0, horizonY + 34);
  reflGrad.addColorStop(0, "rgba(148, 163, 184, 0)");
  reflGrad.addColorStop(0.5, `rgba(226, 232, 240, ${(0.045 * (1 - atm.nightFactor * 0.5)).toFixed(4)})`);
  reflGrad.addColorStop(1, "rgba(148, 163, 184, 0)");
  ctx.fillStyle = reflGrad;
  ctx.fillRect(0, horizonY - 24, m.w, 58);

  return atm;
}

function drawPhase4GroundScarsAndLights(ctx, battle, m) {
  const p4 = ensurePhase4SceneState(battle);
  if (!p4) return;
  const nowSec = performance.now() * 0.001;

  // Marcas de explosão e impactos persistentes no solo
  (p4.scars || []).forEach((sc) => {
    const pos = worldToIso(sc.x, sc.y, battle, m);
    drawIsoDiamond(
      ctx,
      pos.sx,
      pos.sy,
      m.tileW * (0.75 + sc.radius),
      m.tileH * (0.75 + sc.radius),
      `rgba(15, 18, 22, ${sc.alpha})`,
      sc.kind === "explosion" ? `rgba(120, 53, 15, ${(sc.alpha * 0.75).toFixed(2)})` : null,
      1.0
    );
  });

  // Luzes provenientes de edifícios e estruturas militares (com oscilação subtil)
  const tier = getQualityTier(battle);
  const lights = tier === "mobile" ? (p4.lights || []).slice(0, 4) : (p4.lights || []);
  lights.forEach((lt) => {
    const pos = worldToIso(lt.x, lt.y, battle, m);
    const pulse = 0.65 + 0.35 * Math.sin(nowSec * lt.freq + lt.phase);
    const rad = m.tileW * (lt.isBeacon ? 1.15 : 0.72) * (0.92 + 0.08 * pulse);
    const g = ctx.createRadialGradient(pos.sx, pos.sy - 6, 2, pos.sx, pos.sy - 6, rad);
    const colBase = lt.isBeacon
      ? `rgba(78, 242, 161, ${(0.14 * pulse).toFixed(3)})`
      : `rgba(251, 191, 36, ${(0.11 * pulse).toFixed(3)})`;
    g.addColorStop(0, colBase);
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(pos.sx, pos.sy - 6, rad, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawPhase4DynamicAmbientAndParticles(ctx, battle, m) {
  const atm = getAtmosphereProfile(battle);
  const p4 = ensurePhase4SceneState(battle);
  if (!p4) return;
  const now = performance.now();
  const nowSec = now * 0.001;
  const tier = getQualityTier(battle);

  // Fumo contínuo em células com fumo tático ou estruturas danificadas
  (battle.smokes || []).forEach((sm) => {
    const pos = worldToIso(sm.x, sm.y, battle, m);
    const puffs = tier === "mobile" ? 2 : 4;
    for (let i = 0; i < puffs; i++) {
      const driftX = Math.sin(nowSec * 1.4 + i * 1.7 + sm.x) * (m.tileW * 0.22);
      const liftY = -6 - i * 5 - ((nowSec * 8 + i * 7) % 10);
      const r = m.tileW * (0.28 + i * 0.07);
      const [sr, sg, sb] = atm.smokeTint;
      ctx.fillStyle = `rgba(${sr}, ${sg}, ${sb}, ${(0.22 - i * 0.035).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pos.sx + driftX, pos.sy + liftY, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Fumo proveniente de estruturas/veículos em áreas com marcas de explosão
  (p4.scars || []).filter((s) => s.kind === "explosion").slice(-3).forEach((sc) => {
    const pos = worldToIso(sc.x, sc.y, battle, m);
    const wispX = pos.sx + Math.sin(nowSec * 1.9 + sc.x) * 8;
    const wispY = pos.sy - 14 - ((nowSec * 12) % 16);
    ctx.fillStyle = "rgba(30, 41, 59, 0.28)";
    ctx.beginPath();
    ctx.arc(wispX, wispY, m.tileW * 0.22, 0, Math.PI * 2);
    ctx.fill();
  });

  // Vegetação com movimento subtil, bandeiras/elementos militares e partículas no ar
  const scatters = tier === "mobile" ? (p4.scatters || []).slice(0, 18) : (p4.scatters || []);
  scatters.forEach((sc) => {
    const gx = Math.floor(sc.gx);
    const gy = Math.floor(sc.gy);
    if (gx < 0 || gx >= GRID_W || gy < 0 || gy >= GRID_H) return;
    if (battle.grid && battle.grid[gy] && battle.grid[gy][gx] === 3) return;
    const pos = worldToIso(sc.gx, sc.gy, battle, m);
    const sway = Math.sin(nowSec * 2.1 + sc.phase) * 2.2;

    if (sc.kind === "flag" && battle.missionIndex > 0) {
      // Pequeno mastro militar com flâmula em movimento suave
      ctx.strokeStyle = "rgba(203, 213, 225, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pos.sx, pos.sy);
      ctx.lineTo(pos.sx, pos.sy - 13);
      ctx.stroke();

      ctx.fillStyle = "rgba(78, 242, 161, 0.55)";
      ctx.beginPath();
      ctx.moveTo(pos.sx, pos.sy - 13);
      ctx.lineTo(pos.sx + 7 + sway * 0.7, pos.sy - 10.5 + sway * 0.35);
      ctx.lineTo(pos.sx, pos.sy - 8);
      ctx.closePath();
      ctx.fill();
    } else if (sc.kind === "spore") {
      const floatY = pos.sy - 6 - ((nowSec * 7 + sc.phase * 5) % 14);
      ctx.fillStyle = atm.dustAlpha > 0.1
        ? "rgba(253, 186, 116, 0.32)"
        : "rgba(187, 247, 208, 0.26)";
      ctx.beginPath();
      ctx.arc(pos.sx + sway, floatY, sc.r * 0.85, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
      ctx.fillRect(pos.sx - sc.r * 0.5, pos.sy - 1, sc.r * 1.4, sc.r * 0.8);
    }
  });

  // Partículas ativas de combate, detritos, poeira e fumo
  if (Array.isArray(p4.particles) && p4.particles.length > 0) {
    const remaining = [];
    p4.particles.forEach((pt) => {
      pt.life += 16.6;
      if (pt.life >= pt.maxLife) return;
      const t = pt.life / pt.maxLife;
      const basePos = worldToIso(pt.gx, pt.gy, battle, m);
      const px = basePos.sx + pt.ox + pt.vx * t;
      const py = basePos.sy + pt.oy + pt.vy * t + (pt.isSmoke ? -t * 14 : t * t * 18);
      const alpha = Math.max(0, 1 - t);

      ctx.save();
      ctx.globalAlpha = alpha;
      if (pt.isSmoke) {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(px, py, pt.size * (1 + t * 0.85), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = pt.color;
        ctx.fillRect(px - pt.size * 0.5, py - pt.size * 0.5, pt.size, pt.size);
      }
      ctx.restore();
      remaining.push(pt);
    });
    p4.particles = remaining;
  }

  // Condição atmosférica: chuva ligeira (apenas visual)
  if (atm.rainAlpha > 0 && tier !== "mobile") {
    ctx.save();
    ctx.strokeStyle = `rgba(186, 230, 253, ${(atm.rainAlpha * 0.65).toFixed(3)})`;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    p4.rainDrops.forEach((drop) => {
      const rx = ((drop.u * m.w + nowSec * 45) % m.w);
      const ry = ((drop.v * m.h + nowSec * 360 * drop.speed) % m.h);
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - drop.len * 0.35, ry + drop.len);
    });
    ctx.stroke();
    ctx.restore();
  }

  // Nevoeiro atmosférico subtil e contraste de iluminação
  if (atm.fogAlpha > 0) {
    const fogGrad = ctx.createLinearGradient(0, 0, 0, m.h);
    fogGrad.addColorStop(0, `rgba(148, 163, 184, ${(atm.fogAlpha * 0.45).toFixed(3)})`);
    fogGrad.addColorStop(0.55, `rgba(148, 163, 184, ${(atm.fogAlpha * 0.22).toFixed(3)})`);
    fogGrad.addColorStop(1, "rgba(15, 23, 42, 0.14)");
    ctx.fillStyle = fogGrad;
    ctx.fillRect(0, 0, m.w, m.h);
  }

  // Vinheta cinematográfica subtil para profundidade e contraste
  const vig = ctx.createRadialGradient(
    m.w * 0.5,
    m.h * 0.5,
    Math.min(m.w, m.h) * 0.34,
    m.w * 0.5,
    m.h * 0.5,
    Math.max(m.w, m.h) * 0.72
  );
  vig.addColorStop(0, "rgba(0, 0, 0, 0)");
  vig.addColorStop(1, `rgba(2, 6, 12, ${(0.22 + atm.nightFactor * 0.25).toFixed(3)})`);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, m.w, m.h);
}

// Integrar efeitos visuais de Fase 4 nos eventos visuais existentes sem alterar lógica
const __ozOrigSpawnBattleVfx = typeof spawnBattleVfx === "function" ? spawnBattleVfx : null;
if (__ozOrigSpawnBattleVfx) {
  spawnBattleVfx = function (vfx) {
    __ozOrigSpawnBattleVfx(vfx);
    const b = state.battle;
    if (!b || !vfx) return;
    if (vfx.type === "explosion") {
      registerBattleImpactVisual(b, vfx.x, vfx.y, "explosion", 18);
    } else if (vfx.type === "shot") {
      registerBattleImpactVisual(b, vfx.toX, vfx.toY, vfx.hit ? "hit" : "dust", vfx.hit ? 10 : 6);
    } else if (vfx.type === "move_anim") {
      registerBattleImpactVisual(b, vfx.fromX, vfx.fromY, "dust", 5);
    }
  };
}

// Renderização cinematográfica completa do canvas 2.5D com iluminação, sombras, partículas e atmosfera
const __ozOrigRenderBattleInner = typeof _renderBattleInner === "function" ? _renderBattleInner : null;
if (__ozOrigRenderBattleInner) {
  _renderBattleInner = function (b) {
    if (!b) return;
    const canvas = document.getElementById("iso-battle-canvas");
    if (!canvas) {
      __ozOrigRenderBattleInner(b);
      return;
    }
    const m0 = getIsoMetrics(canvas, true);
    clampBattlePan(b, m0);

    // Atualiza DOM/HUD/botões através da função base sem redesenhar o canvas duas vezes
    __ozOrigRenderBattleInner(b);

    const p4 = ensurePhase4SceneState(b);
    const shake = getCameraShakeOffset(b);
    const m = getIsoMetrics(canvas);
    clampBattlePan(b, m);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rw = Math.round(m.w);
    const rh = Math.round(m.h);
    const targetW = Math.round(rw * dpr);
    const targetH = Math.round(rh * dpr);
    if (Math.abs(canvas.width - targetW) > 1 || Math.abs(canvas.height - targetH) > 1) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext("2d");

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rw, rh);
    drawPhase4AtmosphereBackdrop(ctx, b, m);

    const shakenM = {
      ...m,
      originX: m.originX + shake.dx,
      originY: m.originY + shake.dy
    };

    drawIsoBoardSkirt(ctx, b, shakenM);

    // Renderizar a grelha completa 40x30. A câmara e o zoom apenas alteram
    // o enquadramento; nunca cortam setores nem reduzem a área jogável.
    // Desenhar Folha 1 completa de terreno quando disponível e ativa
    if (isFullMapBackgroundActive()) {
      const img = ozSheet1FullMap.image;
      const pTop = worldToIso(0, 0, b, shakenM, 0);
      const pRight = worldToIso(GRID_W - 1, 0, b, shakenM, 0);
      const pBottom = worldToIso(GRID_W - 1, GRID_H - 1, b, shakenM, 0);
      const pLeft = worldToIso(0, GRID_H - 1, b, shakenM, 0);
      const minX = pLeft.sx - shakenM.tileW * 0.5;
      const maxX = pRight.sx + shakenM.tileW * 0.5;
      const minY = pTop.sy - shakenM.tileH * 0.5;
      const maxY = pBottom.sy + shakenM.tileH * 0.5;
      const bgW = (maxX - minX) * (ISO_CONFIG.bgScale || 1.0);
      const bgH = (maxY - minY) * (ISO_CONFIG.bgScale || 1.0);
      const bgX = minX + (ISO_CONFIG.bgOffsetX || 0) * shakenM.zoom;
      const bgY = minY + (ISO_CONFIG.bgOffsetY || 0) * shakenM.zoom;
      ctx.drawImage(img, bgX, bgY, bgW, bgH);
    }

    const selUnit = getSelectedUnit();
    const selEnemy = getSelectedEnemy();
    const reachableTiles = (b.phase === "player" && b.mode === "move" && selUnit && selUnit.ap >= 1)
      ? getReachableTiles(b, selUnit)
      : null;
    const isForestMission = b.missionIndex === 0;
    const cullX = shakenM.tileW * 3.2;
    const cullY = Math.max(shakenM.tileW * 4.5, shakenM.wallH * 5);

    for (let sum = 0; sum <= GRID_W + GRID_H - 2; sum++) {
      const minGy = Math.max(0, sum - (GRID_W - 1));
      const maxGy = Math.min(GRID_H - 1, sum);
      for (let gy = minGy; gy <= maxGy; gy++) {
        const gx = sum - gy;
        const { sx, sy, elev } = worldToIso(gx, gy, b, shakenM);
        if (sx < -cullX || sx > shakenM.w + cullX || sy < -cullY || sy > shakenM.h + cullY) continue;

        const smokeHere = isInSmoke(b, gx, gy);
        const canMoveHere = Boolean(reachableTiles && reachableTiles.has(`${gx},${gy}`));

        const surfaceType = getCellTerrainSurface(b, gx, gy);
        const coverAtMoveTile = canMoveHere ? getTileCoverAt(b, gx, gy) : 0;
        drawIsoTerrainColumn(ctx, sx, sy, shakenM.tileW, shakenM.tileH, elev, surfaceType, gx, gy, canMoveHere, b.mode === "move", smokeHere, coverAtMoveTile);

        if (b.hoverTile && (b.mode === "frag" || b.mode === "smoke")) {
          const hx = b.hoverTile.x;
          const hy = b.hoverTile.y;
          if (b.mode === "frag") {
            if (Math.abs(gx - hx) <= 1 && Math.abs(gy - hy) <= 1) {
              const isCenter = gx === hx && gy === hy;
              drawIsoDiamond(
                ctx,
                sx,
                sy,
                shakenM.tileW,
                shakenM.tileH,
                isCenter ? "rgba(239, 68, 68, 0.42)" : "rgba(251, 146, 60, 0.28)",
                isCenter ? "#ff4d4d" : "#fb923c",
                isCenter ? 1.8 : 1.3
              );
            }
          } else if (b.mode === "smoke") {
            if (gy === hy && Math.abs(gx - hx) <= 1) {
              const isCenter = gx === hx;
              drawIsoDiamond(
                ctx,
                sx,
                sy,
                shakenM.tileW,
                shakenM.tileH,
                isCenter ? "rgba(226, 232, 240, 0.44)" : "rgba(148, 163, 184, 0.28)",
                "#f8fafc",
                isCenter ? 1.8 : 1.3
              );
            }
          }
        }
      }
    }

    drawPhase4GroundScarsAndLights(ctx, b, shakenM);

    const pointedEnemy = (b.mode === "fire" && selEnemy) ? selEnemy : null;
    if (selUnit && pointedEnemy) {
      const uPos = worldToIso(selUnit.x, selUnit.y, b, shakenM);
      const ePos = worldToIso(pointedEnemy.x, pointedEnemy.y, b, shakenM);
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = "rgba(250, 204, 21, 0.86)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(uPos.sx, uPos.sy - 14);
      ctx.lineTo(ePos.sx, ePos.sy - 14);
      ctx.stroke();
      ctx.restore();
    }

    // Segunda passagem em ordem isométrica: unidades, reféns e obstáculos
    // também percorrem os 40x30 tiles para não desaparecerem fora da antiga janela.
    for (let sum = 0; sum <= GRID_W + GRID_H - 2; sum++) {
      const minGy = Math.max(0, sum - (GRID_W - 1));
      const maxGy = Math.min(GRID_H - 1, sum);
      for (let gy = minGy; gy <= maxGy; gy++) {
        const gx = sum - gy;
        const { sx, sy } = worldToIso(gx, gy, b, shakenM);
        if (sx < -cullX || sx > shakenM.w + cullX || sy < -cullY || sy > shakenM.h + cullY) continue;

        const tileType = b.grid[gy][gx];
        const unitHere = b.units.find((u) => u.x === gx && u.y === gy && u.hp > 0);
        const enemyHere = b.enemies.find((e) => e.x === gx && e.y === gy && e.hp > 0);

        if (tileType === 1 || tileType === 2 || tileType === 3 || tileType === 4) {
          drawIsoCoverBlock(ctx, sx, sy, shakenM.tileW, shakenM.tileH, shakenM.wallH, tileType, isForestMission, gx, gy);
        }

        const hostageSpriteHere = (b.hostages || []).find((h) => !h.rescued && h.x === gx && h.y === gy);
        if (hostageSpriteHere) {
          drawTacticalCornerBrackets(ctx, sx, sy, shakenM.tileW * 0.9, shakenM.tileH * 0.9, "#facc15", 1.8);
          drawIsoSoldierSprite(ctx, sx, sy, shakenM.tileW, shakenM.tileH, { ...hostageSpriteHere, crouched: true }, false, 0);
          ctx.fillStyle = "#fde047";
          ctx.font = "bold 8px monospace";
          ctx.textAlign = "center";
          ctx.fillText("SOS", sx, sy - shakenM.tileH * 0.95);
        }

        if (unitHere) {
          const snap = getCoverSnapOffset(b, gx, gy, shakenM.tileW, shakenM.tileH);
          const isUnitSel = Boolean(selUnit && selUnit.id === unitHere.id);
          const activeMoveAnim = (b.vfxQueue || []).find((v) => v.type === "move_anim" && v.unitId === unitHere.id);
          const activeFireAnim = (b.vfxQueue || []).find((v) => v.type === "shot" && v.shooterId === unitHere.id);
          let drawSx = sx + snap.ox;
          let drawSy = sy + snap.oy;
          const animState = {
            dirX: unitHere.facingX || 1,
            stridePhase: 0,
            isMoving: false,
            isFiring: Boolean(activeFireAnim),
            recoil: 0
          };
          if (activeMoveAnim) {
            const p = Math.min(1, (performance.now() - activeMoveAnim.createdAt) / activeMoveAnim.duration);
            const fromPt = worldToIso(activeMoveAnim.fromX, activeMoveAnim.fromY, b, shakenM);
            const toPt = worldToIso(gx, gy, b, shakenM);
            drawSx = fromPt.sx + (toPt.sx - fromPt.sx) * p;
            drawSy = fromPt.sy + (toPt.sy - fromPt.sy) * p;
            animState.isMoving = true;
            animState.stridePhase = p * Math.PI * 5;
            animState.dirX = (toPt.sx - fromPt.sx) >= 0 ? 1 : -1;
          }
          if (activeFireAnim) {
            const p = Math.min(1, (performance.now() - activeFireAnim.createdAt) / activeFireAnim.duration);
            animState.recoil = p < 0.35 ? (1 - p / 0.35) : 0;
          }
          drawIsoSoldierSprite(ctx, drawSx, drawSy, shakenM.tileW, shakenM.tileH, unitHere, isUnitSel, snap.coverLevel, animState);
        }

        if (enemyHere) {
          drawIsoAlienSprite(ctx, sx, sy, shakenM.tileW, shakenM.tileH, enemyHere, Boolean(selEnemy && selEnemy.id === enemyHere.id));
        }
      }
    }

    drawBattleVfxLayer(ctx, b, shakenM);
    drawPhase4DynamicAmbientAndParticles(ctx, b, shakenM);

    // Âncoras visuais de calibração (HELIPORTO z+1, PONTE z0, CRATERA z-2)
    if (b.calibOpen) {
      const anchors = [
        { x: 5, y: 25, label: "HELIPORTO (z+1)", color: "#4ef2a1" },
        { x: 5, y: 16, label: "PONTE (z0)", color: "#38bdf8" },
        { x: 34, y: 18, label: "CRATERA (z-2)", color: "#f87171" }
      ];
      anchors.forEach((anc) => {
        const pos = worldToIso(anc.x, anc.y, b, shakenM);
        drawIsoDiamond(ctx, pos.sx, pos.sy, shakenM.tileW * 1.15, shakenM.tileH * 1.15, "rgba(255,255,255,0.12)", anc.color, 2.0);
        ctx.fillStyle = "rgba(5, 10, 18, 0.88)";
        ctx.fillRect(pos.sx - 44, pos.sy - shakenM.tileH - 14, 88, 13);
        ctx.fillStyle = anc.color;
        ctx.font = "bold 9px monospace";
        ctx.textAlign = "center";
        ctx.fillText(anc.label, pos.sx, pos.sy - shakenM.tileH - 5);
      });
    }

    ctx.restore();

    renderIsoCalibratorPanel(b, canvas.parentElement);

    // Manter loop visual ativo enquanto houver animações/partículas/tremor
    const hasActiveAnim =
      (b.vfxQueue && b.vfxQueue.length > 0) ||
      (p4 && p4.particles && p4.particles.length > 0) ||
      (p4 && p4.shakeUntil && performance.now() < p4.shakeUntil);
    if (hasActiveAnim && !ozVfxLoopActive) {
      ensureVfxAnimationLoop();
    }
  };
}


function renderIsoCalibratorPanel(battle, hostEl) {
  if (!hostEl) return;
  let panel = document.getElementById("oz-iso-calibrator-panel");
  if (!battle || !battle.calibOpen) {
    if (panel) panel.style.display = "none";
    return;
  }

  if (!panel) {
    panel = document.createElement("div");
    panel.id = "oz-iso-calibrator-panel";
    panel.style.cssText = `
      position:absolute;
      top:max(108px, calc(env(safe-area-inset-top) + 104px));
      left:max(8px, env(safe-area-inset-left));
      z-index:35;
      width:min(285px, 84vw);
      background:rgba(7, 13, 21, 0.94);
      border:1px solid rgba(56, 189, 248, 0.65);
      border-left:3px solid #38bdf8;
      border-radius:8px;
      padding:8px 10px;
      color:#f1f5f9;
      font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size:0.68rem;
      box-shadow:0 10px 28px rgba(0, 0, 0, 0.72);
      pointer-events:auto;
    `;
    hostEl.appendChild(panel);
  }

  panel.style.display = "block";
  const fine = Boolean(battle.calibFine);
  const pxStep = fine ? 1 : 8;
  const scaleStep = fine ? 0.01 : 0.05;
  const bgLabel = ISO_CONFIG.bgMode === "image" ? "FOLHA 1 IMG" : ISO_CONFIG.bgMode === "procedural" ? "2.5D PROC" : "AUTO";

  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(148,163,184,0.25);padding-bottom:4px;margin-bottom:6px;">
      <b style="color:#38bdf8;">🎯 CALIBRADOR ISOMÉTRICO V2</b>
      <button type="button" id="oz-cal-close" style="background:#1e293b;color:#f8fafc;border:1px solid rgba(148,163,184,0.35);border-radius:4px;padding:1px 6px;cursor:pointer;">✕</button>
    </div>
    <div style="display:flex;gap:4px;margin-bottom:6px;flex-wrap:wrap;">
      <button type="button" id="oz-cal-step" style="flex:1;background:rgba(56,189,248,0.18);color:#7dd3fc;border:1px solid rgba(56,189,248,0.45);border-radius:4px;padding:3px 5px;font-weight:700;cursor:pointer;">PASSO: ${fine ? "FINO" : "RÁPIDO"}</button>
      <button type="button" id="oz-cal-bgmode" style="flex:1;background:rgba(78,242,161,0.18);color:#4ef2a1;border:1px solid rgba(78,242,161,0.45);border-radius:4px;padding:3px 5px;font-weight:700;cursor:pointer;">BASE: ${bgLabel}</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr auto auto;gap:4px 6px;align-items:center;">
      <span>originX: <b>${Math.round(ISO_CONFIG.originX)}</b></span>
      <button type="button" data-cal-k="originX" data-cal-d="${-pxStep}" style="padding:2px 8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:4px;">−</button>
      <button type="button" data-cal-k="originX" data-cal-d="${pxStep}" style="padding:2px 8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:4px;">+</button>

      <span>originY: <b>${Math.round(ISO_CONFIG.originY)}</b></span>
      <button type="button" data-cal-k="originY" data-cal-d="${-pxStep}" style="padding:2px 8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:4px;">−</button>
      <button type="button" data-cal-k="originY" data-cal-d="${pxStep}" style="padding:2px 8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:4px;">+</button>

      <span>tileW: <b>${(ISO_CONFIG.tileScaleX || 1).toFixed(2)}x</b></span>
      <button type="button" data-cal-k="tileScaleX" data-cal-d="${-scaleStep}" style="padding:2px 8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:4px;">−</button>
      <button type="button" data-cal-k="tileScaleX" data-cal-d="${scaleStep}" style="padding:2px 8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:4px;">+</button>

      <span>tileH: <b>${(ISO_CONFIG.tileScaleY || 1).toFixed(2)}x</b></span>
      <button type="button" data-cal-k="tileScaleY" data-cal-d="${-scaleStep}" style="padding:2px 8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:4px;">−</button>
      <button type="button" data-cal-k="tileScaleY" data-cal-d="${scaleStep}" style="padding:2px 8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:4px;">+</button>

      <span>zStep: <b>${(ISO_CONFIG.zStepScale || 1).toFixed(2)}x</b></span>
      <button type="button" data-cal-k="zStepScale" data-cal-d="${-scaleStep}" style="padding:2px 8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:4px;">−</button>
      <button type="button" data-cal-k="zStepScale" data-cal-d="${scaleStep}" style="padding:2px 8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:4px;">+</button>
    </div>
    <div style="display:flex;gap:5px;margin-top:7px;">
      <button type="button" id="oz-cal-copy" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:4px;padding:4px 6px;font-weight:700;cursor:pointer;">📋 COPIAR</button>
      <button type="button" id="oz-cal-reset" style="background:#334155;color:#e2e8f0;border:none;border-radius:4px;padding:4px 8px;font-weight:700;cursor:pointer;">REPOR</button>
    </div>
  `;

  panel.querySelector("#oz-cal-close")?.addEventListener("click", (ev) => {
    ev.stopPropagation();
    battle.calibOpen = false;
    renderBattle();
  });
  panel.querySelector("#oz-cal-step")?.addEventListener("click", (ev) => {
    ev.stopPropagation();
    battle.calibFine = !battle.calibFine;
    renderBattle();
  });
  panel.querySelector("#oz-cal-bgmode")?.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const modes = ["auto", "image", "procedural"];
    const nextIdx = (modes.indexOf(ISO_CONFIG.bgMode) + 1) % modes.length;
    ISO_CONFIG.bgMode = modes[nextIdx];
    saveIsoConfig();
    renderBattle();
  });
  panel.querySelectorAll("[data-cal-k]").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const k = btn.getAttribute("data-cal-k");
      const d = Number(btn.getAttribute("data-cal-d"));
      if (k && !Number.isNaN(d)) {
        const cur = Number(ISO_CONFIG[k] || 0);
        const next = k.includes("Scale") ? Math.max(0.35, Math.min(2.5, Number((cur + d).toFixed(2)))) : cur + d;
        ISO_CONFIG[k] = next;
        saveIsoConfig();
        renderBattle();
      }
    });
  });
  panel.querySelector("#oz-cal-copy")?.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const txt = `const ISO_CONFIG = ${JSON.stringify(ISO_CONFIG, null, 2)};`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(() => {});
    }
    addBattleLog("ISO_CONFIG copiado para a área de transferência.");
  });
  panel.querySelector("#oz-cal-reset")?.addEventListener("click", (ev) => {
    ev.stopPropagation();
    ISO_CONFIG = { ...DEFAULT_ISO_CONFIG };
    saveIsoConfig();
    renderBattle();
  });
}
