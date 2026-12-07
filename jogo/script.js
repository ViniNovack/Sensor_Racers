    const TRACK_LENGTH_M = 750;
    const PHASE_LENGTH_M = 150; // 5 fases de 150m = 750m
    const FIXED_ZONE_WIDTH = 24; // Largura fixa do quadrado verde do Push Button (não diminui!)

    // Configuração das 5 Fases (cenários distintos + transição + obstáculos inevitáveis; sem tempo e com zona fixa no Push Button)
    const PHASES = [
      {
        num: 1,
        minM: 0,
        maxM: 150,
        title: 'FASE 1/5: 🚧 ASFALTO EM OBRAS ★☆☆☆☆',
        gateLabel: '🚧 FASE 1: ASFALTO EM OBRAS',
        sceneryTitle: 'ASFALTO EM OBRAS',
        scenerySub: 'Quebre as Barricadas de Cones para passar!',
        icon: '🚧',
        themeColor: '#f97316',
        obsType: 'cone',
        obsName: 'BARRICADA DE CONES',
        penaltyM: 5,
        penaltyMsg: '🚧 BATEU NA BARRICADA! -5m',
        ballSpeed: 1.05,
        zoneWidth: FIXED_ZONE_WIDTH,
        uTol: 3,
        uFillSpeed: 3.2,
        potTol: 10,
        normalTimeFrames: 360,    // 6.0s p/ Potenciômetro na pista livre
        challengeTimeFrames: 270  // 4.5s p/ Potenciômetro no Desafio
      },
      {
        num: 2,
        minM: 150,
        maxM: 300,
        title: 'FASE 2/5: 🟤 PÂNTANO DE LAMA ★★☆☆☆',
        gateLabel: '🟤 FASE 2: PÂNTANO DE LAMA (150m)',
        sceneryTitle: 'PÂNTANO DE LAMA',
        scenerySub: 'Trincheiras viscosas! Desafie p/ desatolar!',
        icon: '🟤',
        themeColor: '#a3e635',
        obsType: 'mud',
        obsName: 'TRINCHEIRA DE LAMA',
        penaltyM: 8,
        penaltyMsg: '🟤 AFUNDOU NA LAMA! -8m',
        ballSpeed: 1.38,
        zoneWidth: FIXED_ZONE_WIDTH,
        uTol: 2.5,
        uFillSpeed: 2.9,
        potTol: 8,
        normalTimeFrames: 330,    // 5.5s
        challengeTimeFrames: 245  // 4.1s
      },
      {
        num: 3,
        minM: 300,
        maxM: 450,
        title: 'FASE 3/5: ❄️ GELEIRA ÁRTICA ★★★☆☆',
        gateLabel: '❄️ FASE 3: GELEIRA ÁRTICA (300m)',
        sceneryTitle: 'GELEIRA ÁRTICA',
        scenerySub: 'Muralhas de Gelo! Atinja a sequência rápida!',
        icon: '❄️',
        themeColor: '#38bdf8',
        obsType: 'ice',
        obsName: 'MURALHA DE GELO',
        penaltyM: 10,
        penaltyMsg: '❄️ ESCORREGOU NO GELO! -10m',
        ballSpeed: 1.72,
        zoneWidth: FIXED_ZONE_WIDTH,
        uTol: 2,
        uFillSpeed: 2.7,
        potTol: 7,
        normalTimeFrames: 300,    // 5.0s
        challengeTimeFrames: 220  // 3.7s
      },
      {
        num: 4,
        minM: 450,
        maxM: 600,
        title: 'FASE 4/5: ⚡ FORTALEZA CYBER-LASER ★★★★☆',
        gateLabel: '⚡ FASE 4: FORTALEZA CYBER-LASER (450m)',
        sceneryTitle: 'FORTALEZA CYBER-LASER',
        scenerySub: 'Desarme os Portões de Laser c/ códigos rápidos!',
        icon: '⚡',
        themeColor: '#c084fc',
        obsType: 'laser',
        obsName: 'PORTÃO DE LASERS',
        penaltyM: 12,
        penaltyMsg: '⚡ CHOQUE NO LASER! -12m',
        ballSpeed: 2.08,
        zoneWidth: FIXED_ZONE_WIDTH,
        uTol: 2,
        uFillSpeed: 2.5,
        potTol: 6,
        normalTimeFrames: 270,    // 4.5s
        challengeTimeFrames: 195  // 3.25s
      },
      {
        num: 5,
        minM: 600,
        maxM: 750,
        title: 'FASE 5/5: 🔥 CRATERA VULCÂNICA ★★★★★',
        gateLabel: '🔥 FASE 5 FINAL: CRATERA VULCÂNICA (600m)',
        sceneryTitle: 'CRATERA VULCÂNICA',
        scenerySub: 'Espere o Jato de Fogo apagar para desafiar!',
        icon: '🔥',
        themeColor: '#ef4444',
        obsType: 'fire',
        obsName: 'GRELHA DE FOGO',
        penaltyM: 20,
        penaltyMsg: '🔥 QUEIMOU NO JATO DE FOGO! -20m',
        ballSpeed: 2.45,
        zoneWidth: FIXED_ZONE_WIDTH,
        uTol: 2,
        uFillSpeed: 2.4,
        potTol: 5,
        normalTimeFrames: 250,    // 4.1s
        challengeTimeFrames: 185  // 3.1s
      }
    ];

    // Obstáculos Inevitáveis ao longo dos 750m: o boneco trava neles e PRECISA atingir uma sequência de números aleatórios!
    const TRACK_OBSTACLES = [
      // Fase 1 (0 - 150m): Barricadas de Cones (2 números aleatórios seguidos p/ quebrar)
      { m: 45, type: 'cone', req: 2 }, { m: 105, type: 'cone', req: 2 },
      // Fase 2 (150 - 300m): Trincheiras de Lama (3 números aleatórios seguidos)
      { m: 195, type: 'mud', req: 3 }, { m: 255, type: 'mud', req: 3 },
      // Fase 3 (300 - 450m): Muralhas de Gelo (3 números aleatórios seguidos)
      { m: 345, type: 'ice', req: 3 }, { m: 405, type: 'ice', req: 3 },
      // Fase 4 (450 - 600m): Portões de Laser (4 números aleatórios seguidos)
      { m: 495, type: 'laser', req: 4 }, { m: 555, type: 'laser', req: 4 },
      // Fase 5 (600 - 750m): Grelhas de Jatos de Fogo (4 números aleatórios c/ fogo apagado!)
      { m: 640, type: 'fire', req: 4 }, { m: 685, type: 'fire', req: 4 }, { m: 725, type: 'fire', req: 4 }
    ];

    // Controle de obstáculos já superados, progresso de acertos no desafio atual e ordem de chegada
    const clearedObstacles = {
      botao: new Set(),
      ultrassom: new Set(),
      pot: new Set()
    };
    const obsChallengeHits = { botao: 0, ultrassom: 0, pot: 0 };
    const currentRunnerPhase = { botao: 1, ultrassom: 1, pot: 1 };
    let finishOrder = [];
    let lastPodiumFinisherCount = 0;

    // Cronômetro de tempo limite mantido para o Potenciômetro (Botão e Ultrassom não têm tempo)
    const qteTimer = {
      pot: { left: 360, max: 360 }
    };

    // Estado cíclico dos Jatos de Fogo da Fase 5: 'SAFE' (apagado) -> 'WARN' (aquecendo) -> 'FIRE' (jato ativo!)
    let fireJetState = 'SAFE';
    let fireCycleTimer = 0;

    // Sempre começa na largada (0m) - Alvos estáticos até serem atingidos e quadrado do Push Button sempre fixo!
    const dist = { botao: 0, ultrassom: 0, pot: 0 };
    let ballPos = 70, ballDir = 1, zoneStart = 58, zoneWidth = FIXED_ZONE_WIDTH;
    let uTarget = 30, uHold = 0;
    let pCur = 90, pTgt = 35, dragging = false;
    let pReqDir = -1;       // 1 = Horário/Direita (↻), -1 = Anti-horário/Esquerda (↺)
    let pAnchorDeg = 90;    // Ângulo de referência p/ detectar giro no sentido errado
    let pHold = 0;          // Progresso de trava ao parar no ponto (0 a 100%)
    let potJamTimer = 0;    // Frames de mola travada (60 = 1.0s) se girar rápido demais
    let potCooldown = 0;

    const CROWN_SVG = `
      <svg width="34" height="24" viewBox="0 0 40 28" style="vertical-align: middle;">
        <path d="M4 24 L4 8 L14 16 L22 6 L29 15 L36 7 L36 24 Z" fill="#facc15" stroke="#111" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="15" cy="20" r="1.8" fill="#111"/>
        <circle cx="22" cy="19" r="1.8" fill="#111"/>
        <circle cx="28" cy="20" r="1.8" fill="#111"/>
      </svg>
    `;

    // =========================================================================
    // 1. HUMANOIDE CARTOON: PUSH BUTTON (Robô Parrudo Blindado da Foto)
    // =========================================================================
    document.getElementById('svg-botao').innerHTML = `
      <svg width="135" height="145" viewBox="0 0 180 190">
        <!-- Sombra no chão -->
        <ellipse cx="90" cy="176" rx="54" ry="9" fill="rgba(0,0,0,0.22)"/>

        <!-- BRAÇO ESQUERDO (Aberto c/ garra de 3 dedos) -->
        <g stroke="#111827" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
          <!-- Ombreira esquerda -->
          <path d="M52 72 C34 72, 28 88, 36 98 L54 92 Z" fill="#cbd5e1"/>
          <path d="M35 84 L49 91" stroke="#ef4444" stroke-width="4"/>
          <!-- Braço e antebraço esquerdo -->
          <path d="M36 92 C24 98, 18 106, 14 112 L26 122 C32 116, 40 108, 48 102 Z" fill="#64748b"/>
          <!-- Punho vermelho esquerdo -->
          <rect x="11" y="103" width="16" height="10" rx="3" transform="rotate(-35 19 108)" fill="#ef4444"/>
          <!-- Garra / Mão esquerda -->
          <path d="M12 106 C4 98, 2 90, 9 88 C13 87, 16 93, 18 98" fill="#475569"/>
          <path d="M8 112 C1 112, 1 120, 9 121 C14 121, 18 117, 20 113" fill="#475569"/>
          <circle cx="15" cy="106" r="6" fill="#334155"/>
        </g>

        <!-- BRAÇO DIREITO (Aberto c/ garra de 3 dedos) -->
        <g stroke="#111827" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
          <!-- Ombreira direita -->
          <path d="M128 72 C146 72, 152 88, 144 98 L126 92 Z" fill="#cbd5e1"/>
          <path d="M145 84 L131 91" stroke="#ef4444" stroke-width="4"/>
          <!-- Braço e antebraço direito -->
          <path d="M144 92 C156 98, 162 106, 166 112 L154 122 C148 116, 140 108, 132 102 Z" fill="#64748b"/>
          <!-- Punho vermelho direito -->
          <rect x="153" y="103" width="16" height="10" rx="3" transform="rotate(35 161 108)" fill="#ef4444"/>
          <!-- Garra / Mão direita -->
          <path d="M168 106 C176 98, 178 90, 171 88 C167 87, 164 93, 162 98" fill="#475569"/>
          <path d="M172 112 C179 112, 179 120, 171 121 C166 121, 162 117, 160 113" fill="#475569"/>
          <circle cx="165" cy="106" r="6" fill="#334155"/>
        </g>

        <!-- PERNAS BLINDADAS E BOTAS -->
        <g stroke="#111827" stroke-width="3.5" stroke-linejoin="round">
          <!-- Perna Esquerda -->
          <rect x="52" y="132" width="26" height="22" rx="6" fill="#475569"/>
          <path d="M46 148 L80 148 L82 172 L42 172 C40 162, 43 153, 46 148 Z" fill="#cbd5e1"/>
          <path d="M42 167 L82 167 L82 173 L42 173 Z" fill="#334155"/>
          <circle cx="74" cy="160" r="3.5" fill="#ef4444"/>

          <!-- Perna Direita -->
          <rect x="102" y="132" width="26" height="22" rx="6" fill="#475569"/>
          <path d="M100 148 L134 148 C137 153, 140 162, 138 172 L98 172 Z" fill="#cbd5e1"/>
          <path d="M98 167 L138 167 L138 173 L98 173 Z" fill="#334155"/>
          <circle cx="106" cy="160" r="3.5" fill="#ef4444"/>
        </g>

        <!-- TRONCO / PEITORAL ROBUSTO -->
        <g stroke="#111827" stroke-width="3.5" stroke-linejoin="round">
          <!-- Quadril / Cintura -->
          <path d="M52 122 L128 122 C130 136, 114 144, 90 144 C66 144, 50 136, 52 122 Z" fill="#94a3b8"/>
          <rect x="50" y="118" width="80" height="9" rx="4" fill="#334155"/>
          <rect x="78" y="119" width="24" height="7" rx="2" fill="#facc15"/>

          <!-- Peitoral Blindado Prateado -->
          <path d="M46 70 L134 70 L128 120 L52 120 Z" fill="#cbd5e1"/>
          <!-- Sombra e Placa Central do Peito -->
          <path d="M68 120 L74 96 L106 96 L112 120 Z" fill="#475569"/>
          <line x1="90" y1="78" x2="90" y2="96" stroke="#111827" stroke-width="3"/>
          <!-- Gola Amarela e Vermelha -->
          <path d="M72 70 L77 82 L103 82 L108 70 Z" fill="#facc15"/>
          <path d="M77 70 L80 77 L100 77 L103 70 Z" fill="#ef4444"/>
        </g>

        <!-- CABEÇA: BASE CILÍNDRICA ESCURA + BOTÃO VERMELHO NO TOPO -->
        <g stroke="#111827" stroke-width="3.5" stroke-linejoin="round">
          <!-- Base cilíndrica cinza-escura da cabeça -->
          <path d="M50 40 L50 68 C50 77, 130 77, 130 68 L130 40 Z" fill="#374151"/>
          <ellipse cx="90" cy="40" rx="40" ry="11" fill="#64748b"/>
          <ellipse cx="90" cy="40" rx="31" ry="8" fill="#1f2937"/>

          <!-- Olhinhos amarelos brilhantes na base -->
          <ellipse cx="64" cy="56" rx="4.5" ry="6.5" fill="#facc15"/>
          <ellipse cx="116" cy="56" rx="4.5" ry="6.5" fill="#facc15"/>

          <!-- Grande Push-Button Vermelho no Topo (Animado no Dash de Pistão) -->
          <g class="piston-cap">
            <path d="M61 20 L61 39 C61 46, 119 46, 119 39 L119 20 Z" fill="#dc2626"/>
            <ellipse cx="90" cy="20" rx="29" ry="9.5" fill="#f87171"/>
            <!-- Brilho no topo do botão vermelho -->
            <path d="M70 18 C78 13, 102 13, 110 18" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="3" stroke-linecap="round"/>
          </g>
        </g>
      </svg>
    `;

    // =========================================================================
    // 2. HUMANOIDE CARTOON: SENSOR HC-SR04 (Robô de Circuito da Foto)
    // =========================================================================
    document.getElementById('svg-ultrassom').innerHTML = `
      <svg width="145" height="148" viewBox="0 0 190 190">
        <!-- Sombra no chão -->
        <ellipse cx="92" cy="178" rx="48" ry="8" fill="rgba(0,0,0,0.22)"/>

        <!-- PERNAS FINAS ROBÓTICAS + TÊNIS METÁLICOS -->
        <g stroke="#111827" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
          <!-- Perna Esquerda -->
          <line x1="78" y1="122" x2="70" y2="168" stroke="#0f172a" stroke-width="7"/>
          <line x1="78" y1="122" x2="70" y2="168" stroke="#1e3a8a" stroke-width="3"/>
          <circle cx="74" cy="145" r="5.5" fill="#64748b"/>
          <path d="M74 166 L52 174 C50 177, 56 179, 76 176 L76 166 Z" fill="#cbd5e1"/>

          <!-- Perna Direita -->
          <line x1="104" y1="122" x2="112" y2="168" stroke="#0f172a" stroke-width="7"/>
          <line x1="104" y1="122" x2="112" y2="168" stroke="#1e3a8a" stroke-width="3"/>
          <circle cx="108" cy="145" r="5.5" fill="#64748b"/>
          <path d="M108 166 L130 174 C132 177, 126 179, 106 176 L106 166 Z" fill="#cbd5e1"/>
        </g>

        <!-- BRAÇO ESQUERDO (Tubo flexível p/ baixo) -->
        <g stroke="#111827" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
          <path d="M68 78 C46 84, 38 104, 42 124" fill="none" stroke="#111827" stroke-width="9"/>
          <path d="M68 78 C46 84, 38 104, 42 124" fill="none" stroke="#1e3a8a" stroke-width="4.5" stroke-dasharray="4 4"/>
          <rect x="36" y="121" width="12" height="5" rx="2" fill="#facc15"/>
          <!-- Mão esquerda -->
          <path d="M38 126 C32 134, 34 142, 40 142" fill="none" stroke="#334155" stroke-width="4"/>
          <path d="M46 126 C52 133, 52 140, 46 141" fill="none" stroke="#334155" stroke-width="4"/>
        </g>

        <!-- BRAÇO DIREITO (Levantado acenando igual à foto!) -->
        <g stroke="#111827" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
          <path d="M114 78 C134 92, 148 88, 160 68" fill="none" stroke="#111827" stroke-width="9"/>
          <path d="M114 78 C134 92, 148 88, 160 68" fill="none" stroke="#1e3a8a" stroke-width="4.5" stroke-dasharray="4 4"/>
          <!-- Mão direita acenando -->
          <g transform="translate(154, 48) rotate(20)">
            <rect x="0" y="10" width="14" height="12" rx="4" fill="#334155"/>
            <rect x="1" y="19" width="12" height="4" rx="1.5" fill="#facc15"/>
            <!-- 4 Dedinhos abertos -->
            <rect x="-4" y="4" width="4.5" height="9" rx="2" transform="rotate(-25 -2 8)" fill="#94a3b8"/>
            <rect x="2" y="-1" width="4.5" height="11" rx="2" fill="#94a3b8"/>
            <rect x="8" y="0" width="4.5" height="11" rx="2" transform="rotate(12 10 5)" fill="#94a3b8"/>
            <rect x="13" y="4" width="4.5" height="10" rx="2" transform="rotate(30 15 9)" fill="#94a3b8"/>
          </g>
        </g>

        <!-- TRONCO ESGUIO COM TRILHAS DE CIRCUITO (PCB) -->
        <g stroke="#111827" stroke-width="3.2" stroke-linejoin="round">
          <path d="M70 72 C64 72, 66 124, 76 126 L106 126 C116 124, 118 72, 112 72 Z" fill="#0f172a"/>
          <!-- Detalhes amarelos nos ombros e quadril -->
          <path d="M70 72 C74 79, 74 85, 68 89" fill="none" stroke="#facc15" stroke-width="4"/>
          <path d="M112 72 C108 79, 108 85, 114 89" fill="none" stroke="#facc15" stroke-width="4"/>
          <path d="M73 115 C80 117, 82 121, 80 126" fill="none" stroke="#facc15" stroke-width="3.5"/>
          <path d="M109 115 C102 117, 100 121, 102 126" fill="none" stroke="#facc15" stroke-width="3.5"/>
          <!-- Trilhas Ciano de Placa de Circuito no Peito -->
          <g stroke="#06b6d4" stroke-width="1.8" fill="none">
            <path d="M82 76 L82 94 L92 102 L92 120"/>
            <path d="M98 78 L98 90 L86 98 L86 116"/>
            <path d="M74 96 L82 96"/>
            <path d="M98 104 L108 104"/>
            <circle cx="82" cy="94" r="2" fill="#38bdf8"/>
            <circle cx="98" cy="90" r="2" fill="#38bdf8"/>
            <circle cx="92" cy="102" r="2" fill="#38bdf8"/>
            <circle cx="86" cy="116" r="2" fill="#38bdf8"/>
          </g>
        </g>

        <!-- PESCOÇO + 4 PINOS DOURADOS DO SENSOR -->
        <g stroke="#111827" stroke-width="2.5">
          <rect x="78" y="54" width="4.5" height="12" rx="1.5" fill="#facc15"/>
          <rect x="84" y="54" width="4.5" height="12" rx="1.5" fill="#facc15"/>
          <rect x="97" y="54" width="4.5" height="12" rx="1.5" fill="#facc15"/>
          <rect x="103" y="54" width="4.5" height="12" rx="1.5" fill="#facc15"/>
          <rect x="88" y="54" width="8" height="18" rx="2" fill="#334155" stroke-width="3"/>
          <path d="M84 72 C88 77, 96 77, 100 72" fill="none" stroke="#facc15" stroke-width="3.5"/>
        </g>

        <!-- CABEÇA: PLACA AZUL DO SENSOR ULTRASSÔNICO HC-SR04 + ONDAS DOS DOIS LADOS -->
        <g transform="rotate(-4 92 34)" stroke="#111827" stroke-width="3.2" stroke-linejoin="round">
          <!-- Ondas Sonoras Esquerda e Direita (Brilham no Dash Sônico) -->
          <g class="sonic-head-waves">
            <path d="M32 24 A16 16 0 0 0 32 46" fill="none" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M23 18 A24 24 0 0 0 23 52" fill="none" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M14 12 A32 32 0 0 0 14 58" fill="none" stroke="#111827" stroke-width="2.8" stroke-linecap="round"/>

            <path d="M152 24 A16 16 0 0 1 152 46" fill="none" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M161 18 A24 24 0 0 1 161 52" fill="none" stroke="#111827" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M170 12 A32 32 0 0 1 170 58" fill="none" stroke="#111827" stroke-width="2.8" stroke-linecap="round"/>
          </g>

          <!-- Cúpulas amarelas laterais -->
          <path d="M44 28 C37 28, 37 42, 44 42 Z" fill="#facc15"/>
          <path d="M140 28 C147 28, 147 42, 140 42 Z" fill="#facc15"/>

          <!-- Placa Azul Principal HC-SR04 -->
          <rect x="44" y="10" width="96" height="46" rx="8" fill="#1d4ed8"/>
          <!-- Cristal Prateado no topo -->
          <rect x="82" y="13" width="20" height="7" rx="3" fill="#cbd5e1" stroke-width="2.5"/>
          <!-- Furinhos nos 4 cantos da placa -->
          <circle cx="50" cy="16" r="2" fill="#0f172a" stroke="none"/>
          <circle cx="134" cy="16" r="2" fill="#0f172a" stroke="none"/>
          <circle cx="50" cy="50" r="2" fill="#0f172a" stroke="none"/>
          <circle cx="134" cy="50" r="2" fill="#0f172a" stroke="none"/>

          <!-- Olho Metálico Esquerdo (Transmissor T) -->
          <circle cx="69" cy="34" r="16" fill="#e2e8f0"/>
          <circle cx="69" cy="34" r="11" fill="#64748b" stroke-width="2.5"/>
          <circle cx="69" cy="34" r="6" fill="#1e293b"/>
          <circle cx="65" cy="30" r="2.2" fill="#fff" stroke="none"/>

          <!-- Olho Metálico Direito (Receptor R) -->
          <circle cx="115" cy="34" r="16" fill="#e2e8f0"/>
          <circle cx="115" cy="34" r="11" fill="#64748b" stroke-width="2.5"/>
          <circle cx="115" cy="34" r="6" fill="#1e293b"/>
          <circle cx="111" cy="30" r="2.2" fill="#fff" stroke="none"/>
        </g>
      </svg>
    `;

    // =========================================================================
    // 3. HUMANOIDE CARTOON: KNOB 1/2 VOLTA (Robô Cofre c/ Colete Roxo da Foto)
    // =========================================================================
    document.getElementById('svg-pot').innerHTML = `
      <svg width="140" height="148" viewBox="0 0 185 190">
        <!-- Sombra no chão -->
        <ellipse cx="94" cy="178" rx="50" ry="8" fill="rgba(0,0,0,0.22)"/>

        <!-- PERNAS ROBÓTICAS E BOTAS DE AÇO -->
        <g stroke="#111827" stroke-width="3.2" stroke-linejoin="round">
          <!-- Quadril metálico -->
          <path d="M68 122 L120 122 L114 136 L74 136 Z" fill="#94a3b8"/>
          <!-- Perna Esquerda -->
          <rect x="70" y="134" width="16" height="22" rx="3" fill="#94a3b8"/>
          <rect x="68" y="142" width="20" height="9" rx="3" fill="#475569"/>
          <path d="M64 156 L88 156 L90 174 L56 174 C56 164, 60 158, 64 156 Z" fill="#64748b"/>
          <!-- Perna Direita -->
          <rect x="102" y="134" width="16" height="22" rx="3" fill="#94a3b8"/>
          <rect x="100" y="142" width="20" height="9" rx="3" fill="#475569"/>
          <path d="M100 156 L124 156 C128 158, 132 164, 132 174 L98 174 Z" fill="#64748b"/>
        </g>

        <!-- BRAÇO ESQUERDO (Apontando igual à foto!) -->
        <g stroke="#111827" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
          <path d="M64 84 L42 102 L26 92" fill="none" stroke="#111827" stroke-width="12"/>
          <path d="M64 84 L42 102 L26 92" fill="none" stroke="#94a3b8" stroke-width="6.5"/>
          <circle cx="42" cy="102" r="5.5" fill="#64748b"/>
          <!-- Punho dourado e mão apontando -->
          <rect x="22" y="86" width="10" height="12" rx="2" transform="rotate(-30 27 92)" fill="#facc15"/>
          <path d="M22 88 L8 78 C5 76, 3 80, 7 84 L18 93 Z" fill="#94a3b8"/>
          <circle cx="18" cy="92" r="6" fill="#64748b"/>
        </g>

        <!-- BRAÇO DIREITO (Mão na cintura igual à foto!) -->
        <g stroke="#111827" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
          <path d="M124 84 L146 102 L130 118" fill="none" stroke="#111827" stroke-width="12"/>
          <path d="M124 84 L146 102 L130 118" fill="none" stroke="#94a3b8" stroke-width="6.5"/>
          <circle cx="146" cy="102" r="5.5" fill="#64748b"/>
          <rect x="126" y="108" width="12" height="8" rx="2" transform="rotate(40 132 112)" fill="#facc15"/>
          <circle cx="124" cy="120" r="7" fill="#475569"/>
        </g>

        <!-- TRONCO: COLETE ROXO E AZUL + ENGRENAGENS NO PEITO -->
        <g stroke="#111827" stroke-width="3.2" stroke-linejoin="round">
          <!-- Fundo metálico do peito com engrenagens -->
          <rect x="68" y="78" width="52" height="44" rx="4" fill="#64748b"/>
          <circle cx="90" cy="96" r="7" fill="#475569" stroke-dasharray="3 2"/>
          <circle cx="94" cy="110" r="6" fill="#475569" stroke-dasharray="3 2"/>

          <!-- Colete Roxo com Gola Azul -->
          <path d="M62 78 L82 78 L82 122 L64 122 Z" fill="#7e22ce"/>
          <path d="M106 78 L126 78 L124 122 L106 122 Z" fill="#7e22ce"/>
          <!-- Lapelas Azuis -->
          <path d="M62 78 L78 78 L75 102 L63 98 Z" fill="#2563eb"/>
          <path d="M110 78 L126 78 L125 98 L113 102 Z" fill="#2563eb"/>
        </g>

        <!-- CABEÇA: CAIXA DE COFRINHO METÁLICO 3D COM DIAL DE MEIA-VOLTA ROXO/AMARELO -->
        <g stroke="#111827" stroke-width="3.5" stroke-linejoin="round">
          <!-- Face Lateral Direita 3D do Cofre -->
          <polygon points="134,12 152,20 150,76 134,76" fill="#475569"/>
          <!-- Face Frontal do Cofre -->
          <rect x="46" y="12" width="88" height="64" rx="6" fill="#64748b"/>
          <!-- Porta Interna do Cofre -->
          <rect x="55" y="20" width="70" height="48" rx="4" fill="#475569" stroke-width="2.5"/>
          <!-- Dobradiças à esquerda -->
          <rect x="52" y="27" width="6" height="10" rx="1.5" fill="#94a3b8" stroke-width="2"/>
          <rect x="52" y="49" width="6" height="10" rx="1.5" fill="#94a3b8" stroke-width="2"/>

          <!-- Luzinhas Ciano Inferiores -->
          <circle cx="67" cy="62" r="4.5" fill="#67e8f9" stroke-width="2.5"/>
          <circle cx="113" cy="62" r="4.5" fill="#67e8f9" stroke-width="2.5"/>

          <!-- MOSTRADOR CENTRAL DE MEIA-VOLTA (Metade Roxa / Metade Amarela + Seta) -->
          <circle cx="90" cy="42" r="21" fill="#eab308" stroke-width="3"/>
          <!-- Metade esquerda Roxa -->
          <path d="M90 24 A18 18 0 0 0 90 60 Z" fill="#9333ea" stroke-width="2"/>
          <!-- Metade direita Amarela -->
          <path d="M90 24 A18 18 0 0 1 90 60 Z" fill="#facc15" stroke-width="2"/>
          <!-- Ponteiro Amarelo apontando na diagonal (Gira no Dash de Torque) -->
          <g class="pot-head-needle">
            <line x1="90" y1="54" x2="101" y2="34" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
            <line x1="90" y1="54" x2="101" y2="34" stroke="#facc15" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="90" cy="54" r="4" fill="#facc15" stroke-width="2.5"/>
          </g>
        </g>
      </svg>
    `;

    function flashQte(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove('qte-flash');
      void el.offsetWidth;
      el.classList.add('qte-flash');
    }

    // =========================================================================
    // DISPARADOR DAS ANIMAÇÕES DE DASH ESPECÍFICAS DE CADA BONECO
    // =========================================================================
    function triggerDashAnimation(playerKey) {
      const runnerWrap = document.getElementById(`r-${playerKey}`);
      const figEl = document.getElementById(`svg-${playerKey}`);
      const colEl = runnerWrap ? runnerWrap.closest('.column-screen') : null;
      if (!runnerWrap || !figEl) return;

      // Remove camada anterior de VFX se houver
      const oldVfx = runnerWrap.querySelector('.dash-vfx-layer');
      if (oldVfx) oldVfx.remove();

      const vfx = document.createElement('div');
      vfx.className = 'dash-vfx-layer';

      if (playerKey === 'botao') {
        // 1. DASH DO BOTÃO (+15m): Compacta e ejeta como um pistão com fumaça e impacto no chão
        figEl.classList.remove('dash-piston');
        void figEl.offsetWidth;
        figEl.classList.add('dash-piston');

        if (colEl) {
          colEl.classList.remove('shake-impact');
          void colEl.offsetWidth;
          colEl.classList.add('shake-impact');
        }

        // Onda de impacto no chão + linhas de pressão hidráulica + nuvens de fumaça
        let smokeHTML = `
          <div class="dash-boost-label" style="background:#80e545; color:#000;">💥 +15m PISTON DASH!</div>
          <div class="piston-speed-lines"></div>
          <div class="impact-crater-ring"></div>
        `;
        const puffs = [
          [-75, -10], [-52, 18], [-25, 26], [25, 26], [52, 18], [75, -10], [-40, -25], [40, -25]
        ];
        puffs.forEach(([tx, ty]) => {
          smokeHTML += `<div class="smoke-puff" style="--tx:${tx}px; --ty:${ty}px;"></div>`;
        });
        vfx.innerHTML = smokeHTML;

      } else if (playerKey === 'ultrassom') {
        // 2. DASH DO ULTRASSOM (+20m): Projeta-se aerodinamicamente surfando em ondas sônicas rápidas
        figEl.classList.remove('dash-sonic-surf');
        void figEl.offsetWidth;
        figEl.classList.add('dash-sonic-surf');

        vfx.innerHTML = `
          <div class="dash-boost-label" style="background:#ff55b8; color:#000;">🌊 +20m SONIC SURF!</div>
          <svg class="sonic-surfboard" viewBox="0 0 200 110">
            <!-- Prancha de ondas sônicas concêntricas sob os pés -->
            <path d="M20 75 Q100 35 180 75" fill="none" stroke="#00f5d4" stroke-width="7" stroke-linecap="round"/>
            <path d="M35 90 Q100 55 165 90" fill="none" stroke="#ff55b8" stroke-width="6" stroke-linecap="round"/>
            <path d="M55 103 Q100 76 145 103" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
            <!-- Linhas aerodinâmicas de vento -->
            <line x1="30" y1="10" x2="10" y2="65" stroke="#00f5d4" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="10 6"/>
            <line x1="170" y1="10" x2="190" y2="65" stroke="#00f5d4" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="10 6"/>
          </svg>
        `;

      } else if (playerKey === 'pot') {
        // 3. DASH DO POTENCIÔMETRO (+15m): Giro rápido por torque da mola interna + engrenagens e faíscas
        figEl.classList.remove('dash-torque-spin');
        void figEl.offsetWidth;
        figEl.classList.add('dash-torque-spin');

        const gearSVG = `
          <svg viewBox="0 0 40 40" width="100%" height="100%">
            <circle cx="20" cy="20" r="13" fill="#94a3b8" stroke="#111" stroke-width="3" stroke-dasharray="5 3"/>
            <circle cx="20" cy="20" r="6" fill="#facc15" stroke="#111" stroke-width="2.5"/>
          </svg>
        `;

        let torqueHTML = `
          <div class="dash-boost-label" style="background:#05c3ea; color:#000;">⚙️ +15m TORQUE SPIN!</div>
        `;

        // 4 Engrenagens saltando com o giro
        const gears = [
          [-68, -45, '240deg'], [68, -40, '-260deg'], [-62, 36, '-200deg'], [64, 40, '220deg']
        ];
        gears.forEach(([gx, gy, grot]) => {
          torqueHTML += `<div class="flying-gear" style="--gx:${gx}px; --gy:${gy}px; --grot:${grot};">${gearSVG}</div>`;
        });

        // 10 Faíscas de atrito metálico/mola
        for (let i = 0; i < 10; i++) {
          const ang = i * 36;
          torqueHTML += `<div class="torque-spark" style="--sang:${ang}deg;"></div>`;
        }
        vfx.innerHTML = torqueHTML;
      }

      runnerWrap.appendChild(vfx);
      setTimeout(() => {
        figEl.classList.remove('dash-piston', 'dash-sonic-surf', 'dash-torque-spin');
        if (vfx.parentNode) vfx.remove();
      }, 880);
    }

    // Retorna o objeto da Fase (1 a 5) baseado na distância atual do jogador
    function getPlayerPhase(meters) {
      const idx = Math.min(4, Math.floor(Math.max(0, meters) / PHASE_LENGTH_M));
      return PHASES[idx];
    }

    // Verifica se o corredor está exatamente parado/bloqueado diante de um obstáculo não superado
    function getBlockingObstacle(playerKey) {
      const curM = dist[playerKey];
      return TRACK_OBSTACLES.find(o => o.m === curM && !clearedObstacles[playerKey].has(o.m)) || null;
    }

    // Verifica se há algum obstáculo não superado no caminho entre fromM e toM (impede pular sem desafiar!)
    function getFirstObstacleInPath(playerKey, fromM, toM) {
      return TRACK_OBSTACLES.find(o => o.m >= fromM && o.m <= toM && !clearedObstacles[playerKey].has(o.m)) || null;
    }

    // Sorteia um NOVO número/posição aleatória bem diferente do anterior para o sensor indicado
    function pickNewRandomTarget(playerKey) {
      if (playerKey === 'botao') {
        // O tamanho do quadrado verde do Push Button permanece SEMPRE FIXO (não muda de tamanho!)
        zoneWidth = FIXED_ZONE_WIDTH;
        let nextZone = zoneStart;
        for (let tries = 0; tries < 10; tries++) {
          nextZone = Math.floor(10 + Math.random() * (82 - zoneWidth));
          if (Math.abs(nextZone - zoneStart) >= 16) break;
        }
        zoneStart = nextZone;
        document.getElementById('zone').style.left = zoneStart + '%';
        document.getElementById('zone').style.width = zoneWidth + '%';

      } else if (playerKey === 'ultrassom') {
        let nextU = uTarget;
        for (let tries = 0; tries < 12; tries++) {
          nextU = Math.floor(5 + Math.random() * 42);
          if (Math.abs(nextU - uTarget) >= 10) break;
        }
        uTarget = nextU;
        const uEl = document.getElementById('u-tgt');
        if (uEl) {
          uEl.textContent = uTarget + 'cm';
          uEl.classList.remove('jumped');
          void uEl.offsetWidth;
          uEl.classList.add('jumped');
        }
        const uVisTgt = document.getElementById('u-visual-tgt');
        if (uVisTgt) {
          uVisTgt.style.left = (((uTarget - 2) / 48) * 88 + 6) + '%';
        }

      } else if (playerKey === 'pot') {
        let nextP = pTgt;
        for (let tries = 0; tries < 18; tries++) {
          nextP = Math.floor(14 + Math.random() * 152);
          if (Math.abs(nextP - pCur) >= 34 && Math.abs(nextP - pTgt) >= 24) break;
        }
        pTgt = nextP;
        pReqDir = pTgt > pCur ? 1 : -1;
        pAnchorDeg = pCur;
        pHold = 0;
        document.getElementById('pot-tgt').style.transform = `rotate(${pTgt - 180}deg)`;
        const pEl = document.getElementById('p-tgt');
        if (pEl) {
          pEl.textContent = pTgt + '°';
          pEl.classList.remove('jumped');
          void pEl.offsetWidth;
          pEl.classList.add('jumped');
        }
        refreshPotDirectionBadge();
      }
    }

    // Atualiza o badge de Sentido Obrigatório (Horário ↻ / Anti-horário ↺) ou Mola Travada no Cofre
    function refreshPotDirectionBadge() {
      const badgeEl = document.getElementById('pot-dir-badge');
      const dialEl = document.getElementById('pot-dial');
      if (!badgeEl || !dialEl) return;

      if (potJamTimer > 0) {
        const jamSecs = (potJamTimer / 60).toFixed(1);
        badgeEl.classList.add('dir-jammed');
        badgeEl.textContent = `⚙️ MOLA TRAVADA! GIRE DEVAGAR (${jamSecs}s)`;
        dialEl.classList.add('jammed');
        dialEl.classList.remove('in-zone');
        return;
      }

      badgeEl.classList.remove('dir-jammed');
      dialEl.classList.remove('jammed');
      if (pReqDir === 1) {
        badgeEl.textContent = `↻ GIRE P/ DIREITA ATÉ ${pTgt}°`;
      } else {
        badgeEl.textContent = `↺ GIRE P/ ESQUERDA ATÉ ${pTgt}°`;
      }
    }

    // Reinicia o cronômetro de tempo limite apenas para o Potenciômetro (Push Button e Ultrassom não têm tempo!)
    function resetPlayerTimer(playerKey) {
      if (!qteTimer[playerKey]) return;
      const ph = getPlayerPhase(dist[playerKey]);
      const blockingObs = getBlockingObstacle(playerKey);
      const maxFrames = blockingObs ? ph.challengeTimeFrames : ph.normalTimeFrames;
      qteTimer[playerKey].max = maxFrames;
      qteTimer[playerKey].left = maxFrames;
    }

    // Dispara a animação cinematográfica de mudança de Fase + troca de Cenário na raia do jogador
    function triggerPhaseTransition(playerKey, phaseObj) {
      const colId = playerKey === 'pot' ? 'col-pot' : `col-${playerKey}`;
      const colEl = document.getElementById(colId);
      if (!colEl) return;

      const oldOverlay = colEl.querySelector('.phase-transition-overlay');
      if (oldOverlay) oldOverlay.remove();

      const overlay = document.createElement('div');
      overlay.className = 'phase-transition-overlay';
      overlay.style.setProperty('--ph-color', phaseObj.themeColor);
      overlay.innerHTML = `
        <div class="phase-transition-card" style="--ph-color: ${phaseObj.themeColor};">
          <div class="phase-transition-icon">${phaseObj.icon}</div>
          <div class="phase-transition-kicker">✨ NOVO CENÁRIO — FASE ${phaseObj.num} DE 5 ✨</div>
          <div class="phase-transition-title">${phaseObj.sceneryTitle}</div>
          <div class="phase-transition-sub">${phaseObj.scenerySub}</div>
        </div>
      `;
      colEl.appendChild(overlay);

      setTimeout(() => {
        if (overlay.parentNode) overlay.remove();
      }, 1780);
    }

    // Dispara penalidade quando o jogador erra, estoura o tempo ou avança no Jato de Fogo ativo
    function triggerHazardPenalty(playerKey, customMsg, penaltyMeters, minFloorM = 0) {
      obsChallengeHits[playerKey] = 0;
      dist[playerKey] = Math.max(minFloorM, dist[playerKey] - penaltyMeters);
      resetPlayerTimer(playerKey);

      const runnerWrap = document.getElementById(`r-${playerKey}`);
      const figEl = document.getElementById(`svg-${playerKey}`);
      const colEl = runnerWrap ? runnerWrap.closest('.column-screen') : null;
      if (!runnerWrap || !figEl) return;

      figEl.classList.remove('hit-hazard');
      void figEl.offsetWidth;
      figEl.classList.add('hit-hazard');

      if (colEl) {
        colEl.classList.remove('shake-impact');
        void colEl.offsetWidth;
        colEl.classList.add('shake-impact');
      }

      const oldVfx = runnerWrap.querySelector('.dash-vfx-layer');
      if (oldVfx) oldVfx.remove();

      const vfx = document.createElement('div');
      vfx.className = 'dash-vfx-layer';

      let smokeHTML = `<div class="hazard-penalty-label">${customMsg}</div>`;
      const puffs = [[-45, -10], [45, -10], [-25, 20], [25, 20]];
      puffs.forEach(([tx, ty]) => {
        smokeHTML += `<div class="smoke-puff" style="--tx:${tx}px; --ty:${ty}px; background: radial-gradient(circle, #f97316 20%, #1e293b 85%);"></div>`;
      });
      vfx.innerHTML = smokeHTML;
      runnerWrap.appendChild(vfx);

      setTimeout(() => {
        figEl.classList.remove('hit-hazard');
        if (vfx.parentNode) vfx.remove();
      }, 850);

      updatePositions();
    }

    // Gera o HTML visual da barreira de obstáculo (de ponta a ponta na pista)
    function buildObstacleHTML(obs, isLockedHere, isCleared, curHits) {
      const lockBadge = isCleared
        ? `<div class="barrier-lock-tag">✅ OBSTÁCULO SUPERADO (${obs.m}m)</div>`
        : (isLockedHere
            ? `<div class="barrier-lock-tag">⚔️ DESAFIO (${curHits}/${obs.req} ALVOS) — ACERTE RÁPIDO!</div>`
            : `<div class="barrier-lock-tag">🔒 BARREIRA (${obs.m}m) — ${obs.req} ALVOS</div>`);

      if (obs.type === 'cone') {
        const coneSVG = `
          <svg class="cone-svg" width="20" height="22" viewBox="0 0 28 30">
            <polygon points="14,2 25,26 3,26" fill="#f97316" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>
            <polygon points="9,13 19,13 21,18 7,18" fill="#fff"/>
            <rect x="2" y="25" width="24" height="4" rx="1.5" fill="#111"/>
          </svg>
        `;
        return `
          ${lockBadge}
          <div class="obs-cone-barricade">
            ${coneSVG}
            <span class="obs-badge" style="background:#facc15; color:#111;">🚧 BARRICADA DE OBRAS</span>
            ${coneSVG}
          </div>
        `;
      }
      if (obs.type === 'mud') {
        return `
          ${lockBadge}
          <div class="obs-mud-trench">🟤 TRINCHEIRA DE LAMA PROFUNDA 🟤</div>
        `;
      }
      if (obs.type === 'ice') {
        return `
          ${lockBadge}
          <div class="obs-ice-wall">❄️ MURALHA DE GELO ÁRTICO ❄️</div>
        `;
      }
      if (obs.type === 'laser') {
        return `
          ${lockBadge}
          <div class="obs-laser-beam">
            <div class="laser-node"></div>
            <div class="laser-ray"></div>
            <span class="obs-badge" style="background:#7e22ce; color:#fff; margin:0 6px;">⚡ PORTÃO LASER</span>
            <div class="laser-ray"></div>
            <div class="laser-node"></div>
          </div>
        `;
      }
      if (obs.type === 'fire') {
        const jetClass = fireJetState === 'FIRE' ? 'jet-active' : (fireJetState === 'WARN' ? 'jet-warn' : '');
        const label = fireJetState === 'FIRE'
          ? '🔥 JATO DE FOGO! ESPERE! 🔥'
          : (fireJetState === 'WARN' ? '⚠️ AQUECENDO... ESPERE!' : '🟢 JATO APAGADO — DESAFIE!');
        return `
          ${lockBadge}
          <div class="obs-fire-jet-row ${jetClass}" data-fire-jet="1">
            <div class="fire-nozzle"></div>
            <div class="fire-stream">${label}</div>
            <div class="fire-nozzle"></div>
          </div>
        `;
      }
      return '';
    }

    // Objetos de Ambientação nas laterais da pista ao longo dos 750m
    const SCENERY_PROPS = [
      // Fase 1 (0 - 150m): Prédios, Máquinas de Obra e Carros
      { m: 12, side: 'left', type: 'building' },
      { m: 24, side: 'right', type: 'car' },
      { m: 36, side: 'left', type: 'excavator' },
      { m: 62, side: 'right', type: 'building' },
      { m: 78, side: 'left', type: 'car' },
      { m: 92, side: 'right', type: 'excavator' },
      { m: 125, side: 'left', type: 'building' },
      { m: 138, side: 'right', type: 'car' },

      // Fase 2 (150 - 300m): Bolas de Lama Gigantes e Máquinas Atoladas
      { m: 162, side: 'left', type: 'mudball' },
      { m: 176, side: 'right', type: 'mud_machine' },
      { m: 212, side: 'left', type: 'mud_machine' },
      { m: 228, side: 'right', type: 'mudball' },
      { m: 242, side: 'left', type: 'mudball' },
      { m: 272, side: 'right', type: 'mud_machine' },
      { m: 288, side: 'left', type: 'mudball' },

      // Fase 3 (300 - 450m): Bolas de Neve, Bonecos de Neve e Máquinas Limpa-Neve
      { m: 315, side: 'left', type: 'snowball' },
      { m: 330, side: 'right', type: 'snowman' },
      { m: 362, side: 'left', type: 'snow_machine' },
      { m: 378, side: 'right', type: 'snowball' },
      { m: 392, side: 'left', type: 'snowman' },
      { m: 422, side: 'right', type: 'snow_machine' },
      { m: 438, side: 'left', type: 'snowball' },

      // Fase 4 (450 - 600m): Naves Espaciais, OVNIs e Prédios Cyberpunk
      { m: 465, side: 'left', type: 'ufo' },
      { m: 480, side: 'right', type: 'cyber_building' },
      { m: 512, side: 'left', type: 'spaceship' },
      { m: 528, side: 'right', type: 'ufo' },
      { m: 542, side: 'left', type: 'cyber_building' },
      { m: 572, side: 'right', type: 'spaceship' },
      { m: 588, side: 'left', type: 'ufo' },

      // Fase 5 (600 - 750m): Vulcões em Erupção e Crateras de Lava
      { m: 615, side: 'left', type: 'volcano' },
      { m: 628, side: 'right', type: 'volcano' },
      { m: 658, side: 'left', type: 'volcano' },
      { m: 672, side: 'right', type: 'volcano' },
      { m: 702, side: 'left', type: 'volcano' },
      { m: 715, side: 'right', type: 'volcano' },
      { m: 738, side: 'left', type: 'volcano' }
    ];

    const lastAmbientPhase = { botao: 0, ultrassom: 0, pot: 0 };

    // Gera os SVGs detalhados de Prédios, Máquinas, Carros, Bolas de Lama, Neve, Naves e Vulcões
    function buildSceneryPropSVG(type) {
      switch (type) {
        case 'building':
          return `
            <svg width="46" height="58" viewBox="0 0 50 64">
              <rect x="6" y="10" width="38" height="52" rx="3" fill="#334155" stroke="#111" stroke-width="2.5"/>
              <rect x="14" y="3" width="22" height="8" fill="#475569" stroke="#111" stroke-width="2"/>
              <line x1="25" y1="0" x2="25" y2="4" stroke="#ef4444" stroke-width="2.5"/>
              <!-- Janelas acesas -->
              <rect x="12" y="16" width="7" height="7" fill="#facc15"/><rect x="22" y="16" width="7" height="7" fill="#38bdf8"/><rect x="32" y="16" width="7" height="7" fill="#facc15"/>
              <rect x="12" y="28" width="7" height="7" fill="#facc15"/><rect x="22" y="28" width="7" height="7" fill="#1e293b"/><rect x="32" y="28" width="7" height="7" fill="#facc15"/>
              <rect x="12" y="40" width="7" height="7" fill="#38bdf8"/><rect x="22" y="40" width="7" height="7" fill="#facc15"/><rect x="32" y="40" width="7" height="7" fill="#facc15"/>
            </svg>
          `;
        case 'excavator':
          return `
            <div class="prop-machine-rumble">
              <svg width="54" height="46" viewBox="0 0 64 54">
                <!-- Esteira da Máquina Escavadeira -->
                <rect x="8" y="38" width="38" height="12" rx="6" fill="#1e293b" stroke="#111" stroke-width="2.5"/>
                <circle cx="16" cy="44" r="3.5" fill="#94a3b8"/><circle cx="27" cy="44" r="3.5" fill="#94a3b8"/><circle cx="38" cy="44" r="3.5" fill="#94a3b8"/>
                <!-- Corpo amarelo da Máquina -->
                <rect x="10" y="20" width="32" height="18" rx="4" fill="#facc15" stroke="#111" stroke-width="2.5"/>
                <rect x="24" y="23" width="14" height="10" rx="2" fill="#38bdf8" stroke="#111" stroke-width="2"/>
                <!-- Braço hidráulico e pá -->
                <path d="M40 26 L54 12 L60 24" fill="none" stroke="#f97316" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M54 24 L62 24 L59 34 L50 31 Z" fill="#475569" stroke="#111" stroke-width="2"/>
              </svg>
            </div>
          `;
        case 'car':
          return `
            <svg width="50" height="32" viewBox="0 0 60 38">
              <!-- Carro Esportivo / Táxi Urbano -->
              <path d="M6 22 L14 10 L42 10 L52 22 L56 24 L56 32 L4 32 L4 22 Z" fill="#ef4444" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>
              <path d="M16 12 L28 12 L28 21 L12 21 Z" fill="#bae6fd" stroke="#111" stroke-width="1.8"/>
              <path d="M31 12 L40 12 L46 21 L31 21 Z" fill="#bae6fd" stroke="#111" stroke-width="1.8"/>
              <!-- Faróis e Rodas -->
              <rect x="52" y="23" width="5" height="4" rx="1" fill="#facc15"/>
              <circle cx="16" cy="32" r="6" fill="#1e293b" stroke="#111" stroke-width="2"/><circle cx="16" cy="32" r="2.5" fill="#cbd5e1"/>
              <circle cx="44" cy="32" r="6" fill="#1e293b" stroke="#111" stroke-width="2"/><circle cx="44" cy="32" r="2.5" fill="#cbd5e1"/>
            </svg>
          `;
        case 'mudball':
          return `
            <div class="prop-mudball-bounce">
              <svg width="46" height="44" viewBox="0 0 54 52">
                <!-- Bola de Lama Gigante c/ gotas e lodo -->
                <circle cx="27" cy="28" r="19" fill="#78350f" stroke="#290f02" stroke-width="3"/>
                <path d="M14 20 Q26 12 38 22 Q32 30 22 26 Z" fill="#451a03"/>
                <circle cx="19" cy="33" r="4" fill="#a3e635" opacity="0.8"/>
                <circle cx="34" cy="27" r="3" fill="#a3e635" opacity="0.8"/>
                <!-- Respingos de lama voando -->
                <circle cx="10" cy="12" r="3.5" fill="#78350f" stroke="#290f02" stroke-width="1.5"/>
                <circle cx="45" cy="14" r="4" fill="#78350f" stroke="#290f02" stroke-width="1.5"/>
                <circle cx="28" cy="6" r="3" fill="#a3e635" stroke="#111" stroke-width="1.5"/>
              </svg>
            </div>
          `;
        case 'mud_machine':
          return `
            <div class="prop-machine-rumble">
              <svg width="54" height="44" viewBox="0 0 62 50">
                <!-- Trator / Máquina Pesada Atolada na Lama -->
                <rect x="10" y="14" width="34" height="22" rx="4" fill="#ca8a04" stroke="#111" stroke-width="2.5"/>
                <rect x="14" y="6" width="6" height="10" fill="#475569" stroke="#111" stroke-width="2"/>
                <circle cx="17" cy="3" r="3" fill="#94a3b8"/>
                <circle cx="20" cy="38" r="9" fill="#290f02" stroke="#111" stroke-width="2.5"/>
                <circle cx="42" cy="38" r="9" fill="#290f02" stroke="#111" stroke-width="2.5"/>
                <!-- Monte de lama cobrindo as rodas -->
                <path d="M4 46 Q20 30 32 42 Q45 30 58 46 Z" fill="#78350f" stroke="#290f02" stroke-width="2"/>
              </svg>
            </div>
          `;
        case 'snowball':
          return `
            <div class="prop-mudball-bounce">
              <svg width="46" height="44" viewBox="0 0 52 50">
                <!-- Bola de Neve Gigante Rolando -->
                <circle cx="26" cy="26" r="19" fill="#f8fafc" stroke="#0284c7" stroke-width="3"/>
                <path d="M15 18 A12 12 0 0 1 36 18" fill="none" stroke="#bae6fd" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M18 33 A10 10 0 0 0 35 31" fill="none" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/>
                <circle cx="10" cy="11" r="3" fill="#fff" stroke="#38bdf8" stroke-width="1.5"/>
                <circle cx="43" cy="13" r="3.5" fill="#fff" stroke="#38bdf8" stroke-width="1.5"/>
              </svg>
            </div>
          `;
        case 'snowman':
          return `
            <svg width="44" height="54" viewBox="0 0 50 60">
              <!-- Boneco de Neve Ártico -->
              <circle cx="25" cy="43" r="14" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
              <circle cx="25" cy="23" r="10" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
              <!-- Cachecol Vermelho e Cenoura -->
              <rect x="15" y="30" width="20" height="5" rx="2.5" fill="#ef4444" stroke="#111" stroke-width="1.8"/>
              <polygon points="25,22 36,25 25,27" fill="#f97316" stroke="#111" stroke-width="1.5"/>
              <!-- Cartola -->
              <rect x="14" y="12" width="22" height="3" fill="#1e293b"/>
              <rect x="18" y="3" width="14" height="10" fill="#1e293b" stroke="#111" stroke-width="1.5"/>
            </svg>
          `;
        case 'snow_machine':
          return `
            <div class="prop-machine-rumble">
              <svg width="54" height="42" viewBox="0 0 62 48">
                <!-- Máquina Limpa-Neve (Snowplow) -->
                <rect x="8" y="16" width="32" height="18" rx="3" fill="#0284c7" stroke="#111" stroke-width="2.5"/>
                <rect x="24" y="19" width="12" height="9" fill="#e0f2fe" stroke="#111" stroke-width="1.8"/>
                <!-- Pá de Neve Frontal -->
                <path d="M42 14 L54 10 L50 38 L42 34 Z" fill="#facc15" stroke="#111" stroke-width="2.5"/>
                <rect x="10" y="34" width="30" height="10" rx="5" fill="#1e293b" stroke="#111" stroke-width="2"/>
              </svg>
            </div>
          `;
        case 'ufo':
          return `
            <div class="prop-ufo-hover">
              <svg width="56" height="54" viewBox="0 0 64 62">
                <!-- Feixe Trator Luminoso da Nave -->
                <polygon points="22,28 42,28 54,60 10,60" fill="rgba(34, 211, 238, 0.28)"/>
                <!-- Cúpula Alienígena -->
                <path d="M18 22 A14 12 0 0 1 46 22 Z" fill="#22d3ee" stroke="#111" stroke-width="2.5"/>
                <!-- Disco Metálico Neon -->
                <ellipse cx="32" cy="24" rx="26" ry="8" fill="#7e22ce" stroke="#111" stroke-width="2.5"/>
                <circle cx="16" cy="24" r="3" fill="#facc15"/><circle cx="32" cy="26" r="3" fill="#facc15"/><circle cx="48" cy="24" r="3" fill="#facc15"/>
              </svg>
            </div>
          `;
        case 'spaceship':
          return `
            <div class="prop-ufo-hover">
              <svg width="54" height="46" viewBox="0 0 60 52">
                <!-- Caça Espacial Sci-Fi -->
                <polygon points="30,4 54,36 38,32 30,44 22,32 6,36" fill="#06b6d4" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>
                <polygon points="30,12 36,28 24,28" fill="#f0abfc" stroke="#111" stroke-width="1.8"/>
                <!-- Jato de Propulsão -->
                <polygon points="25,40 35,40 30,51" fill="#facc15"/>
              </svg>
            </div>
          `;
        case 'cyber_building':
          return `
            <svg width="46" height="60" viewBox="0 0 52 66">
              <rect x="8" y="8" width="36" height="56" rx="3" fill="#0f0728" stroke="#c084fc" stroke-width="2.5"/>
              <line x1="14" y1="16" x2="38" y2="16" stroke="#22d3ee" stroke-width="3"/>
              <line x1="14" y1="26" x2="38" y2="26" stroke="#f0abfc" stroke-width="3"/>
              <line x1="14" y1="36" x2="38" y2="36" stroke="#22d3ee" stroke-width="3"/>
              <line x1="14" y1="46" x2="38" y2="46" stroke="#facc15" stroke-width="3"/>
            </svg>
          `;
        case 'volcano':
          return `
            <div class="prop-volcano-erupt">
              <svg width="58" height="58" viewBox="0 0 66 66">
                <!-- Jato de Lava e Bombas Vulcânicas Expelidas -->
                <g class="lava-plume">
                  <circle cx="33" cy="14" r="9" fill="#f97316" opacity="0.85"/>
                  <circle cx="22" cy="9" r="5" fill="#facc15"/>
                  <circle cx="44" cy="10" r="5.5" fill="#ef4444"/>
                  <path d="M26 24 Q33 4 40 24" fill="#facc15"/>
                </g>
                <!-- Cone do Vulcão -->
                <polygon points="6,62 22,24 44,24 60,62" fill="#292524" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>
                <!-- Rios de Lava escorrendo da cratera -->
                <path d="M23 24 Q26 38 20 48 Q28 42 31 32 Q34 45 38 52 Q41 38 43 24 Z" fill="#ea580c" stroke="#facc15" stroke-width="1.5"/>
              </svg>
            </div>
          `;
        default:
          return '';
      }
    }

    // Gera o Diorama Panorâmico de Horizonte no topo da pista conforme a Fase (1 a 5)
    function buildHorizonDioramaSVG(phaseNum) {
      if (phaseNum === 1) {
        // Fase 1: Prédios Urbanos, Guindaste/Máquina e Carros passando
        return `
          <svg width="100%" height="100%" viewBox="0 0 360 62" preserveAspectRatio="none">
            <rect width="360" height="62" fill="#0f172a"/>
            <!-- Prédios de fundo -->
            <rect x="10" y="12" width="38" height="50" fill="#1e293b" stroke="#111" stroke-width="2"/>
            <rect x="16" y="18" width="6" height="6" fill="#facc15"/><rect x="28" y="18" width="6" height="6" fill="#facc15"/>
            <rect x="16" y="30" width="6" height="6" fill="#38bdf8"/><rect x="28" y="30" width="6" height="6" fill="#facc15"/>
            <rect x="54" y="6" width="44" height="56" fill="#334155" stroke="#111" stroke-width="2"/>
            <rect x="62" y="14" width="8" height="6" fill="#facc15"/><rect x="78" y="14" width="8" height="6" fill="#facc15"/>
            <rect x="62" y="26" width="8" height="6" fill="#facc15"/><rect x="78" y="26" width="8" height="6" fill="#38bdf8"/>
            <!-- Guindaste / Máquina de Obra -->
            <line x1="135" y1="58" x2="135" y2="10" stroke="#facc15" stroke-width="5"/>
            <line x1="120" y1="12" x2="185" y2="12" stroke="#f97316" stroke-width="4"/>
            <line x1="175" y1="12" x2="175" y2="34" stroke="#cbd5e1" stroke-width="2"/>
            <rect x="166" y="34" width="18" height="10" fill="#ef4444" stroke="#111" stroke-width="1.5"/>
            <!-- Carros no Viaduto -->
            <rect x="215" y="38" width="34" height="14" rx="4" fill="#22c55e" stroke="#111" stroke-width="2"/>
            <circle cx="223" cy="52" r="4" fill="#111"/><circle cx="241" cy="52" r="4" fill="#111"/>
            <rect x="268" y="38" width="34" height="14" rx="4" fill="#eab308" stroke="#111" stroke-width="2"/>
            <circle cx="276" cy="52" r="4" fill="#111"/><circle cx="294" cy="52" r="4" fill="#111"/>
            <rect x="312" y="10" width="38" height="52" fill="#1e293b" stroke="#111" stroke-width="2"/>
            <rect x="320" y="18" width="7" height="7" fill="#facc15"/><rect x="334" y="18" width="7" height="7" fill="#38bdf8"/>
          </svg>
        `;
      }
      if (phaseNum === 2) {
        // Fase 2: Pântano, Bolas de Lama e Escavadeiras
        return `
          <svg width="100%" height="100%" viewBox="0 0 360 62" preserveAspectRatio="none">
            <rect width="360" height="62" fill="#1a2e05"/>
            <path d="M0 62 Q60 28 130 52 Q210 20 290 50 Q330 30 360 55 L360 62 Z" fill="#3f6212"/>
            <!-- Bolas de Lama Gigantes e Trator no horizonte -->
            <circle cx="55" cy="42" r="15" fill="#78350f" stroke="#290f02" stroke-width="2.5"/>
            <circle cx="50" cy="38" r="3.5" fill="#a3e635"/>
            <rect x="145" y="26" width="42" height="24" rx="4" fill="#ca8a04" stroke="#111" stroke-width="2"/>
            <circle cx="155" cy="52" r="8" fill="#290f02"/><circle cx="177" cy="52" r="8" fill="#290f02"/>
            <circle cx="265" cy="40" r="17" fill="#78350f" stroke="#290f02" stroke-width="2.5"/>
            <circle cx="315" cy="45" r="12" fill="#78350f" stroke="#290f02" stroke-width="2.5"/>
          </svg>
        `;
      }
      if (phaseNum === 3) {
        // Fase 3: Cordilheira Ártica, Neve, Boneco de Neve e Bolas de Neve
        return `
          <svg width="100%" height="100%" viewBox="0 0 360 62" preserveAspectRatio="none">
            <rect width="360" height="62" fill="#082f49"/>
            <polygon points="0,62 55,10 115,62" fill="#0284c7" stroke="#bae6fd" stroke-width="1.5"/>
            <polygon points="37,27 55,10 73,27 64,31 55,24 46,31" fill="#ffffff"/>
            <polygon points="95,62 165,6 235,62" fill="#0369a1" stroke="#bae6fd" stroke-width="1.5"/>
            <polygon points="140,26 165,6 190,26 176,30 165,22 154,30" fill="#ffffff"/>
            <polygon points="220,62 290,12 360,62" fill="#0284c7" stroke="#bae6fd" stroke-width="1.5"/>
            <polygon points="266,29 290,12 314,29" fill="#ffffff"/>
            <circle cx="120" cy="48" r="11" fill="#fff" stroke="#38bdf8" stroke-width="2"/>
            <circle cx="245" cy="46" r="13" fill="#fff" stroke="#38bdf8" stroke-width="2"/>
          </svg>
        `;
      }
      if (phaseNum === 4) {
        // Fase 4: Prédios Cyberpunk e Naves Espaciais voando
        return `
          <svg width="100%" height="100%" viewBox="0 0 360 62" preserveAspectRatio="none">
            <rect width="360" height="62" fill="#090418"/>
            <rect x="18" y="14" width="34" height="48" fill="#1e1b4b" stroke="#c084fc" stroke-width="2"/>
            <rect x="65" y="8" width="40" height="54" fill="#0f0728" stroke="#22d3ee" stroke-width="2"/>
            <rect x="260" y="10" width="42" height="52" fill="#1e1b4b" stroke="#e879f9" stroke-width="2"/>
            <rect x="312" y="18" width="34" height="44" fill="#0f0728" stroke="#22d3ee" stroke-width="2"/>
            <!-- Naves Espaciais / OVNIs patrulhando o céu -->
            <polygon points="145,28 165,28 175,60 135,60" fill="rgba(34,211,238,0.25)"/>
            <ellipse cx="155" cy="26" rx="22" ry="6" fill="#a855f7" stroke="#fff" stroke-width="1.5"/>
            <ellipse cx="215" cy="20" rx="20" ry="5.5" fill="#06b6d4" stroke="#fff" stroke-width="1.5"/>
          </svg>
        `;
      }
      // Fase 5: Cadeia de Vulcões em Erupção cuspindo Lava!
      return `
        <svg width="100%" height="100%" viewBox="0 0 360 62" preserveAspectRatio="none">
          <rect width="360" height="62" fill="#1f0404"/>
          <!-- Vulcão 1 -->
          <circle cx="70" cy="14" r="10" fill="#f97316"/>
          <polygon points="20,62 54,22 86,22 120,62" fill="#292524" stroke="#111" stroke-width="2"/>
          <path d="M56 22 Q68 42 62 56 Q72 40 84 22 Z" fill="#facc15"/>
          <!-- Vulcão Central Gigante -->
          <circle cx="185" cy="10" r="13" fill="#ef4444"/>
          <circle cx="172" cy="8" r="7" fill="#facc15"/><circle cx="198" cy="8" r="7" fill="#facc15"/>
          <polygon points="125,62 165,18 205,18 245,62" fill="#1c1917" stroke="#111" stroke-width="2"/>
          <path d="M168 18 Q180 44 174 60 Q188 42 202 18 Z" fill="#ea580c"/>
          <!-- Vulcão 3 -->
          <circle cx="295" cy="15" r="9" fill="#f97316"/>
          <polygon points="248,62 280,24 310,24 344,62" fill="#292524" stroke="#111" stroke-width="2"/>
          <path d="M282 24 Q295 42 292 56 Q302 40 308 24 Z" fill="#facc15"/>
        </svg>
      `;
    }

    // Atualiza o Horizonte e as Partículas de Clima (Neve na Fase 3, Feixes Cyber na Fase 4, Brasas de Vulcão na Fase 5)
    function updateHorizonAndAmbientFX(playerKey, phaseNum) {
      if (lastAmbientPhase[playerKey] === phaseNum) return;
      lastAmbientPhase[playerKey] = phaseNum;

      const horizonEl = document.getElementById(`horizon-${playerKey}`);
      if (horizonEl) {
        horizonEl.innerHTML = buildHorizonDioramaSVG(phaseNum);
      }

      const ambientEl = document.getElementById(`ambient-${playerKey}`);
      if (!ambientEl) return;
      ambientEl.innerHTML = '';

      if (phaseNum === 3) {
        // Fase 3: Tempestade de Flocos de Neve
        let snowHTML = '';
        for (let i = 0; i < 16; i++) {
          const left = (i * 6.2 + 3) % 94;
          const dur = (2.2 + (i % 4) * 0.55).toFixed(2);
          const dly = ((i * 0.35) % 2.8).toFixed(2);
          const sz = 5 + (i % 3) * 2;
          snowHTML += `<div class="snow-flake" style="left:${left}%; --dur:${dur}s; --dly:-${dly}s; --sz:${sz}px;"></div>`;
        }
        ambientEl.innerHTML = snowHTML;
      } else if (phaseNum === 4) {
        // Fase 4: Feixes de Luz Sci-Fi / Naves
        let cyberHTML = '';
        for (let i = 0; i < 10; i++) {
          const left = (i * 9.5 + 5) % 92;
          const dur = (1.3 + (i % 3) * 0.4).toFixed(2);
          const dly = ((i * 0.25) % 1.8).toFixed(2);
          cyberHTML += `<div class="cyber-star" style="left:${left}%; --dur:${dur}s; --dly:-${dly}s;"></div>`;
        }
        ambientEl.innerHTML = cyberHTML;
      } else if (phaseNum === 5) {
        // Fase 5: Brasas e Fagulhas de Vulcão subindo
        let emberHTML = '';
        for (let i = 0; i < 16; i++) {
          const left = (i * 6 + 4) % 94;
          const dur = (1.8 + (i % 4) * 0.45).toFixed(2);
          const dly = ((i * 0.3) % 2.4).toFixed(2);
          const sz = 5 + (i % 3) * 2;
          emberHTML += `<div class="lava-ember" style="left:${left}%; --dur:${dur}s; --dly:-${dly}s; --sz:${sz}px;"></div>`;
        }
        ambientEl.innerHTML = emberHTML;
      }
    }

    // Atualiza o visual dos Jatos de Fogo em tempo real sem precisar recriar toda a pista
    function refreshFireJetsVisuals() {
      const jetClass = fireJetState === 'FIRE' ? 'jet-active' : (fireJetState === 'WARN' ? 'jet-warn' : '');
      const streamText = fireJetState === 'FIRE'
        ? '🔥 JATO DE FOGO! ESPERE! 🔥'
        : (fireJetState === 'WARN' ? '⚠️ AQUECENDO... ESPERE!' : '🟢 JATO APAGADO — DESAFIE!');

      document.querySelectorAll('[data-fire-jet="1"]').forEach(el => {
        el.className = `obs-fire-jet-row ${jetClass}`;
        const stream = el.querySelector('.fire-stream');
        if (stream) stream.textContent = streamText;
      });

      ['botao', 'ultrassom', 'pot'].forEach(k => {
        const ph = getPlayerPhase(dist[k]);
        const fireHud = document.getElementById(`fire-hud-${k}`);
        if (!fireHud) return;
        if (ph.num === 5 && dist[k] < TRACK_LENGTH_M) {
          fireHud.classList.add('visible');
          fireHud.classList.remove('state-safe', 'state-warn', 'state-fire');
          if (fireJetState === 'SAFE') {
            fireHud.classList.add('state-safe');
            fireHud.textContent = '🟢 JATO APAGADO — AVANCE/DESAFIE AGORA!';
          } else if (fireJetState === 'WARN') {
            fireHud.classList.add('state-warn');
            fireHud.textContent = '⚠️ AQUECENDO... PARE E ESPERE!';
          } else {
            fireHud.classList.add('state-fire');
            fireHud.textContent = '🔥 JATO DE FOGO! ESPERE APAGAR!';
          }
        } else {
          fireHud.classList.remove('visible');
        }
      });
    }

    // Converte uma metragem (m) dentro da Fase atual (ph.minM até ph.maxM = 150m)
    // para a posição vertical real em escala na tela (de 5% na base até 78% no topo da Fase!)
    function phaseMeterToBottomPct(m, ph) {
      const ratio = Math.max(0, Math.min(1, (m - ph.minM) / PHASE_LENGTH_M));
      return 5 + ratio * 73;
    }

    function updatePositions() {
      const leaderDist = Math.max(dist.botao, dist.ultrassom, dist.pot);
      ['botao', 'ultrassom', 'pot'].forEach(k => {
        const gapToLeader = leaderDist - dist[k];
        const isLead = leaderDist > 0 && gapToLeader === 0;
        const ph = getPlayerPhase(dist[k]);
        const blockingObs = getBlockingObstacle(k);
        const runnerEl = document.getElementById(`r-${k}`);

        // Atualiza o Diorama de Horizonte e Efeitos Climáticos da Fase
        updateHorizonAndAmbientFX(k, ph.num);

        // Se o jogador mudou de Fase, aplica o novo Cenário, reseta a posição p/ a base da nova Fase e dispara a Transição!
        const colId = k === 'pot' ? 'col-pot' : `col-${k}`;
        const colEl = document.getElementById(colId);
        if (colEl) {
          colEl.classList.remove('scenery-phase-1', 'scenery-phase-2', 'scenery-phase-3', 'scenery-phase-4', 'scenery-phase-5');
          colEl.classList.add(`scenery-phase-${ph.num}`);
        }
        if (ph.num !== currentRunnerPhase[k]) {
          const enteredHigherPhase = ph.num > currentRunnerPhase[k];
          currentRunnerPhase[k] = ph.num;
          if (runnerEl) {
            runnerEl.classList.add('instant-phase-reset');
            setTimeout(() => runnerEl.classList.remove('instant-phase-reset'), 50);
          }
          if (enteredHigherPhase) {
            triggerPhaseTransition(k, ph);
          }
        }

        // Na largada (0m) mostra 0m; durante a corrida o líder fica com a coroinha e os outros falam quanto falta até ele
        document.getElementById(`b-${k}`).innerHTML = isLead ? CROWN_SVG : `${gapToLeader}m`;
        document.getElementById(`pos-${k}`).textContent = `Pista: ${dist[k]}m / ${TRACK_LENGTH_M}m (Fase ${ph.num}: ${ph.minM}m–${ph.maxM}m)`;

        // Atualiza Badge da Fase atual (1/5 até 5/5)
        const phaseEl = document.getElementById(`phase-${k}`);
        if (phaseEl) {
          phaseEl.textContent = dist[k] >= TRACK_LENGTH_M ? '🏆 VENCEDOR 750m! 🏆' : ph.title;
          phaseEl.classList.toggle('phase-5-fire', ph.num === 5 && dist[k] < TRACK_LENGTH_M);
        }

        // Atualiza HUD e destaque da caixa QTE quando está bloqueado em um Obstáculo Inevitável!
        const obsHudEl = document.getElementById(`obs-hud-${k}`);
        const qteBoxEl = document.getElementById(`qte-${k}`);
        const comboEl = document.getElementById(`combo-${k}`);
        const gainVal = k === 'ultrassom' ? 20 : 15;

        if (obsHudEl && qteBoxEl && comboEl) {
          if (blockingObs) {
            obsHudEl.classList.add('visible');
            obsHudEl.textContent = `⚔️ DESAFIO (${obsChallengeHits[k]}/${blockingObs.req}): ATINJA OS NÚMEROS ALEATÓRIOS!`;
            qteBoxEl.classList.add('challenging-obstacle');
            comboEl.textContent = `⚔️ DESAFIO: ${obsChallengeHits[k]} / ${blockingObs.req} ALVOS`;
          } else {
            obsHudEl.classList.remove('visible');
            qteBoxEl.classList.remove('challenging-obstacle');
            comboEl.textContent = `PISTA LIVRE (+${gainVal}m)`;
          }
        }

        // Atualiza largura da zona (sempre FIXA no Push Button!) e dicas de cada sensor
        if (k === 'botao') {
          zoneWidth = FIXED_ZONE_WIDTH;
          document.getElementById('zone').style.width = zoneWidth + '%';
          const speedMult = (1 + (dist.botao / TRACK_LENGTH_M) * 1.0).toFixed(2);
          document.getElementById('hint-botao').textContent = blockingObs
            ? `⚔️ DESAFIO (${obsChallengeHits.botao}/${blockingObs.req}): Acerte o quadrado fixo! (Vel: ${speedMult}x)`
            : `[ESPAÇO] ou Clique no quadrado verde! (Vel: ${speedMult}x | +15m)`;
        } else if (k === 'ultrassom') {
          document.getElementById('hint-ultrassom').textContent = blockingObs
            ? `⚔️ DESAFIO (${obsChallengeHits.ultrassom}/${blockingObs.req}): Atinja os números aleatórios seguidos!`
            : `Acerte a distância (±${ph.uTol}cm) — Fase ${ph.num} (+20m)`;
        } else if (k === 'pot') {
          document.getElementById('hint-pot').textContent = blockingObs
            ? `⚔️ DESAFIO (${obsChallengeHits.pot}/${blockingObs.req}): Atinja os ângulos aleatórios!`
            : `Gire 1/2 volta (±${ph.potTol}°) c/ mouse ou ⬅️➡️ (+15m)`;
        }

        // POSIÇÃO EM ESCALA REAL DA FASE (150m inteiros visíveis de 5% até 78% da pista):
        // O personagem REALMENTE caminha/avança de baixo para cima ao longo dos 150m da Fase!
        const runnerBottom = blockingObs
          ? Math.max(5, phaseMeterToBottomPct(blockingObs.m, ph) - 4.5)
          : phaseMeterToBottomPct(dist[k], ph);
        if (runnerEl) {
          runnerEl.style.bottom = runnerBottom + '%';
        }

        const ruler = document.getElementById(`ruler-${k}`);
        ruler.innerHTML = '';

        // 1. Renderiza TODA a Fase atual em escala (de ph.minM até ph.maxM de 25m em 25m)
        for (let m = ph.minM; m <= ph.maxM; m += 25) {
          const lineBottom = phaseMeterToBottomPct(m, ph);
          const line = document.createElement('div');
          if (m === 0) {
            line.className = 'col-meter-line start-line';
            line.innerHTML = '<span>🏁 LARGADA 0m — FASE 1: OBRAS 🏁</span>';
          } else if (m === TRACK_LENGTH_M) {
            line.className = 'col-meter-line finish';
            line.innerHTML = '<span>🏁 CHEGADA FINAL 750m 🏁</span>';
          } else if (m === ph.minM) {
            line.className = 'col-meter-line start-line';
            line.innerHTML = `<span>🚩 INÍCIO FASE ${ph.num} (${m}m) 🚩</span>`;
          } else if (m === ph.maxM) {
            const nextPh = PHASES[Math.min(4, m / PHASE_LENGTH_M)];
            line.className = 'col-meter-line phase-gate';
            line.innerHTML = `<span>${nextPh.gateLabel}</span>`;
          } else {
            line.className = 'col-meter-line';
            line.innerHTML = `
              <span class="meter-pill-tag">${m}m</span>
              <span class="track-chevron">❯❯❯</span>
              <span class="meter-pill-tag">${m}m</span>
            `;
          }
          line.style.bottom = lineBottom + '%';
          ruler.appendChild(line);
        }

        // 2. Renderiza em escala todos os elementos de Ambientação desta Fase (ph.minM a ph.maxM)
        SCENERY_PROPS.forEach(prop => {
          if (prop.m < ph.minM || prop.m > ph.maxM) return;
          const propBottom = phaseMeterToBottomPct(prop.m, ph);
          const propEl = document.createElement('div');
          propEl.className = `track-scenery-prop side-${prop.side}`;
          propEl.style.bottom = propBottom + '%';
          propEl.innerHTML = buildSceneryPropSVG(prop.type);
          ruler.appendChild(propEl);
        });

        // 3. Renderiza em escala todas as Barreiras de Obstáculos Inevitáveis desta Fase (ph.minM a ph.maxM)
        TRACK_OBSTACLES.forEach(obs => {
          if (obs.m < ph.minM || obs.m > ph.maxM) return;
          const isLockedHere = blockingObs && blockingObs.m === obs.m;
          const isCleared = clearedObstacles[k].has(obs.m);
          const obsBottom = phaseMeterToBottomPct(obs.m, ph);

          const obsEl = document.createElement('div');
          obsEl.className = 'track-obstacle' +
            (isLockedHere ? ' locked-barrier' : '') +
            (isCleared ? ' cleared-barrier' : '');
          obsEl.style.bottom = obsBottom + '%';
          obsEl.innerHTML = buildObstacleHTML(obs, isLockedHere, isCleared, obsChallengeHits[k]);
          ruler.appendChild(obsEl);
        });
      });

      refreshFireJetsVisuals();
    }

    // Metadados dos 3 corredores para montar o Placar / Pódio com Imagem
    const RUNNER_INFO = {
      botao: {
        name: 'BOTÃO',
        tag: 'PUSH BUTTON',
        color: '#22c55e',
        svgId: 'svg-botao'
      },
      ultrassom: {
        name: 'ULTRASSOM',
        tag: 'SENSOR HC-SR04',
        color: '#ec4899',
        svgId: 'svg-ultrassom'
      },
      pot: {
        name: 'POTENCIÔMETRO',
        tag: 'KNOB 1/2 VOLTA',
        color: '#06b6d4',
        svgId: 'svg-pot'
      }
    };

    // Exibe o Placar / Pódio com imagem após 2 jogadores cruzarem os 750m (e novamente quando o 3º cruzar!)
    function showPodiumScoreboard(customOrder) {
      let ranked;
      if (Array.isArray(customOrder) && customOrder.length === 3) {
        ranked = customOrder;
      } else {
        const allKeys = ['botao', 'ultrassom', 'pot'];
        const finished = [...finishOrder];
        const remaining = allKeys
          .filter(k => !finished.includes(k))
          .sort((a, b) => dist[b] - dist[a]);
        ranked = [...finished, ...remaining].slice(0, 3);
      }

      const [firstKey, secondKey, thirdKey] = ranked;
      const stageEl = document.getElementById('podium-stage');
      const subEl = document.getElementById('podium-summary-sub');
      const kickerEl = document.getElementById('podium-kicker-badge');
      const overlayEl = document.getElementById('podium-overlay');
      if (!stageEl || !overlayEl) return;

      if (kickerEl) {
        kickerEl.textContent = finishOrder.length >= 3
          ? '🏁 PROVA COMPLETA — TODOS OS 3 CORREDORES CRUZARAM 750m!'
          : '🏁 FIM DE PROVA — 2 CORREDORES CRUZARAM 750m!';
      }

      if (subEl) {
        subEl.textContent = `🥇 1º ${RUNNER_INFO[firstKey].name} • 🥈 2º ${RUNNER_INFO[secondKey].name} • 🥉 3º ${RUNNER_INFO[thirdKey].name}`;
      }

      // Ordem visual clássica de pódio: 2º Lugar (esquerda), 1º Lugar (centro mais alto), 3º Lugar (direita)
      const podiumSlots = [
        { key: secondKey, place: 2, medal: '🥈', label: '2º LUGAR' },
        { key: firstKey,  place: 1, medal: '🥇', label: '1º CAMPEÃO' },
        { key: thirdKey,  place: 3, medal: '🥉', label: '3º LUGAR' }
      ];

      stageEl.innerHTML = podiumSlots.map(slot => {
        const info = RUNNER_INFO[slot.key];
        const charSvg = document.getElementById(info.svgId)?.innerHTML || '';
        const finalMeters = dist[slot.key];
        return `
          <div class="podium-column place-${slot.place}">
            <div class="podium-avatar-frame" style="border-color: ${slot.place === 1 ? '#facc15' : info.color};">
              <div class="podium-medal-badge">${slot.medal}</div>
              <div class="podium-avatar-svg">${charSvg}</div>
            </div>
            <div class="podium-runner-name" style="color: ${info.color};">${info.name}</div>
            <div class="podium-runner-dist">${finalMeters}m / ${TRACK_LENGTH_M}m</div>
            <div class="podium-pedestal">
              <div>${slot.place}º</div>
              <span>${slot.label}</span>
            </div>
          </div>
        `;
      }).join('');

      overlayEl.classList.add('active');
    }

    function closePodiumScoreboard() {
      const overlayEl = document.getElementById('podium-overlay');
      if (overlayEl) overlayEl.classList.remove('active');
    }

    function resetRaceFromPodium() {
      dist.botao = 0;
      dist.ultrassom = 0;
      dist.pot = 0;
      clearedObstacles.botao.clear();
      clearedObstacles.ultrassom.clear();
      clearedObstacles.pot.clear();
      obsChallengeHits.botao = 0;
      obsChallengeHits.ultrassom = 0;
      obsChallengeHits.pot = 0;
      currentRunnerPhase.botao = 1;
      currentRunnerPhase.ultrassom = 1;
      currentRunnerPhase.pot = 1;
      lastAmbientPhase.botao = 0;
      lastAmbientPhase.ultrassom = 0;
      lastAmbientPhase.pot = 0;
      finishOrder = [];
      lastPodiumFinisherCount = 0;
      resetPlayerTimer('pot');
      closePodiumScoreboard();
      updatePositions();
    }

    // Comando global para testar o Placar / Pódio imediatamente pelo Console (F12)
    window.testarPlacar = function(primeiro = 'botao', segundo = 'ultrassom', terceiro = 'pot') {
      if (dist[primeiro] < TRACK_LENGTH_M) dist[primeiro] = TRACK_LENGTH_M;
      if (dist[segundo] < TRACK_LENGTH_M) dist[segundo] = TRACK_LENGTH_M;
      finishOrder = [primeiro, segundo];
      lastPodiumFinisherCount = finishOrder.length;
      updatePositions();
      showPodiumScoreboard([primeiro, segundo, terceiro]);
      return `🏆 Placar de teste exibido! Ordem: 1º ${primeiro}, 2º ${segundo}, 3º ${terceiro}`;
    };

    // Processa o acerto do sensor: no Desafio de Obstáculo, sorteia novos números aleatórios até completar a sequência!
    function tryAdvanceRunner(playerKey, gainMeters, qteBoxId) {
      if (dist[playerKey] >= TRACK_LENGTH_M) return false;
      const curM = dist[playerKey];
      const ph = getPlayerPhase(curM);

      // Fase 5 (600m a 750m): Jatos de Fogo! Se tentar avançar ou desafiar com o jato de fogo ligado, queima!
      if (ph.num === 5 && fireJetState === 'FIRE') {
        triggerHazardPenalty(playerKey, '🔥 QUEIMOU NO JATO DE FOGO! ESPERE APAGAR! (-20m)', 20, 600);
        return false;
      }

      const blockingObs = getBlockingObstacle(playerKey);
      if (blockingObs) {
        obsChallengeHits[playerKey]++;

        // Ainda faltam números aleatórios para completar o Desafio deste Obstáculo!
        if (obsChallengeHits[playerKey] < blockingObs.req) {
          flashQte(qteBoxId);
          pickNewRandomTarget(playerKey);
          resetPlayerTimer(playerKey);
          updatePositions();
          return true;
        }

        // Completou TODOS os números aleatórios do Desafio do Obstáculo -> Destrói a barreira e dá o Dash!
        clearedObstacles[playerKey].add(blockingObs.m);
        obsChallengeHits[playerKey] = 0;
        const afterClearTarget = Math.min(TRACK_LENGTH_M, curM + gainMeters);
        const nextObs = getFirstObstacleInPath(playerKey, curM + 1, afterClearTarget);
        dist[playerKey] = nextObs ? nextObs.m : afterClearTarget;
      } else {
        // Pista livre: verifica se existe um obstáculo não superado no caminho; se houver, trava nele!
        const targetM = Math.min(TRACK_LENGTH_M, curM + gainMeters);
        const pathObs = getFirstObstacleInPath(playerKey, curM, targetM);
        if (pathObs) {
          dist[playerKey] = pathObs.m;
          obsChallengeHits[playerKey] = 0;
        } else {
          dist[playerKey] = targetM;
        }
      }

      // Verifica se o jogador acabou de cruzar a linha de chegada (750m)
      if (dist[playerKey] >= TRACK_LENGTH_M && !finishOrder.includes(playerKey)) {
        finishOrder.push(playerKey);
      }

      flashQte(qteBoxId);
      triggerDashAnimation(playerKey);
      pickNewRandomTarget(playerKey);
      resetPlayerTimer(playerKey);
      updatePositions();

      // Exibe o Placar quando o 2º corredor cruzar os 750m E exibe NOVAMENTE quando o 3º corredor também cruzar!
      if (finishOrder.length >= 2 && finishOrder.length > lastPodiumFinisherCount) {
        lastPodiumFinisherCount = finishOrder.length;
        setTimeout(() => {
          showPodiumScoreboard();
        }, 550);
      }

      return true;
    }

    function hitBotao() {
      const btnIllust = document.getElementById('arcade-btn-illust');
      if (btnIllust) {
        btnIllust.classList.add('pressed');
        setTimeout(() => btnIllust.classList.remove('pressed'), 140);
      }
      const ph = getPlayerPhase(dist.botao);
      if (ballPos >= zoneStart - 3 && ballPos <= zoneStart + zoneWidth + 3) {
        tryAdvanceRunner('botao', 15, 'qte-botao');
      } else {
        // Errou o quadrado verde do botão -> muda a posição e recua!
        pickNewRandomTarget('botao');
        triggerHazardPenalty('botao', ph.penaltyMsg, ph.penaltyM, ph.minM);
      }
    }

    const slider = document.getElementById('u-slider');
    slider.addEventListener('input', () => {
      document.getElementById('u-cur').textContent = slider.value + 'cm';
      const uVisCur = document.getElementById('u-visual-cur');
      if (uVisCur) {
        uVisCur.style.left = (((+slider.value - 2) / 48) * 88 + 6) + '%';
      }
    });

    const dial = document.getElementById('pot-dial');
    function updatePot(deg, fromKeyboard = false, isInit = false) {
      if (isInit) {
        pCur = Math.max(0, Math.min(180, Math.round(deg)));
        pReqDir = pTgt > pCur ? 1 : -1;
        pAnchorDeg = pCur;
        document.getElementById('pot-wedge').style.transform = `translateY(50%) rotate(${pCur - 180}deg)`;
        document.getElementById('pot-tgt').style.transform = `rotate(${pTgt - 180}deg)`;
        document.getElementById('p-cur').textContent = pCur + '°';
        document.getElementById('p-tgt').textContent = pTgt + '°';
        refreshPotDirectionBadge();
        return;
      }

      // Se estiver no cooldown de travamento, ignora novas leituras até expirar (evita loop infinito!)
      if (potJamTimer > 0 || potCooldown > 0) return;

      const targetDeg = Math.max(0, Math.min(180, Math.round(deg)));
      const delta = targetDeg - pCur;
      const absDelta = Math.abs(delta);
      if (absDelta === 0) return;

      // 1. TRAVA TEMPORÁRIA (Giro Brusco): Cooldown curto de 1.2s apenas UMA VEZ
      if (!fromKeyboard && absDelta > 45) {
        potJamTimer = 70; // ~1.1 segundo de cooldown a 60fps
        pHold = 0;
        dragging = false;
        pCur = targetDeg; // Atualiza a posição para não reativar o delta no próximo frame!
        pAnchorDeg = targetDeg;
        refreshPotDirectionBadge();
        return;
      }

      pCur = targetDeg;
      document.getElementById('pot-wedge').style.transform = `translateY(50%) rotate(${pCur - 180}deg)`;
      document.getElementById('pot-tgt').style.transform = `rotate(${pTgt - 180}deg)`;
      document.getElementById('p-cur').textContent = pCur + '°';
      document.getElementById('p-tgt').textContent = pTgt + '°';

      const ph = getPlayerPhase(dist.pot);
      const blockingObs = getBlockingObstacle('pot');
      const effectiveTol = blockingObs ? Math.max(4, ph.potTol - 2) : ph.potTol;

      // Atualiza âncora de progresso no sentido correto
      if (pReqDir === 1 && pCur > pAnchorDeg) pAnchorDeg = pCur;
      if (pReqDir === -1 && pCur < pAnchorDeg) pAnchorDeg = pCur;

      // 2. SENTIDO OBRIGATÓRIO (Horário ↻ / Anti-horário ↺):
      // Se girar para o lado errado (> 8° contra o sentido pedido), a trava do cofre reseta e perde metros!
      const turnedWrongWay =
        (pReqDir === 1 && pCur < pAnchorDeg - 8) ||
        (pReqDir === -1 && pCur > pAnchorDeg + 8);

      if (turnedWrongWay) {
        potCooldown = 22;
        pHold = 0;
        dragging = false;
        pickNewRandomTarget('pot');
        triggerHazardPenalty('pot', `🔒 SENTIDO ERRADO NO COFRE! -${ph.penaltyM}m`, ph.penaltyM, ph.minM);
        return;
      }

      // 3. PENALIDADE POR PASSAR DO PONTO (Overshoot):
      // Se passar direto do ângulo-alvo além da margem, a combinação escapa e perde metros!
      const overshotTarget =
        (pReqDir === 1 && pCur > pTgt + effectiveTol + 4) ||
        (pReqDir === -1 && pCur < pTgt - effectiveTol - 4);

      if (overshotTarget) {
        potCooldown = 22;
        pHold = 0;
        dragging = false;
        pickNewRandomTarget('pot');
        triggerHazardPenalty('pot', `🔒 PASSOU DO PONTO (${pTgt}°)! -${ph.penaltyM}m`, ph.penaltyM, ph.minM);
        return;
      }
    }

    function getHalfTurnDeg(e) {
      const r = dial.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.bottom;
      const dx = e.clientX - cx;
      const dy = cy - e.clientY;
      if (dy <= 0) return dx < 0 ? 0 : 180;
      return (Math.atan2(dy, -dx) * 180) / Math.PI;
    }

    dial.addEventListener('mousedown', e => {
      if (potJamTimer > 0) return;
      dragging = true;
      updatePot(getHalfTurnDeg(e), false);
    });
    window.addEventListener('mouseup', () => dragging = false);
    window.addEventListener('mousemove', e => {
      if (!dragging) return;
      updatePot(getHalfTurnDeg(e), false);
    });

    window.addEventListener('keydown', e => {
      if (e.code === 'Space') { e.preventDefault(); hitBotao(); }
      if (e.key === 'w' || e.key === 'W') { slider.value = Math.min(50, +slider.value + 2); slider.dispatchEvent(new Event('input')); }
      if (e.key === 's' || e.key === 'S') { slider.value = Math.max(2, +slider.value - 2); slider.dispatchEvent(new Event('input')); }
      if (e.key === 'ArrowRight') updatePot(pCur + 4, true);
      if (e.key === 'ArrowLeft') updatePot(pCur - 4, true);
    });

    function loop() {
      if (potCooldown > 0) potCooldown--;

      // Controle do Cooldown de Mola Travada (decresce e destrava limpo)
      if (potJamTimer > 0) {
        potJamTimer--;
        refreshPotDirectionBadge();
      } else {
        const phPot = getPlayerPhase(dist.pot);
        const potBlocked = getBlockingObstacle('pot');
        const effectivePotTol = potBlocked ? Math.max(4, phPot.potTol - 2) : phPot.potTol;

        if (potCooldown === 0 && Math.abs(pCur - pTgt) <= effectivePotTol) {
          dial.classList.add('in-zone');
          pHold += 4.6; // Precisa parar e segurar ~0.35s no ponto sem passar direto!
          if (pHold >= 100) {
            pHold = 0;
            potCooldown = 20;
            dial.classList.remove('in-zone');
            tryAdvanceRunner('pot', 15, 'qte-pot');
          }
        } else {
          dial.classList.remove('in-zone');
          pHold = Math.max(0, pHold - 4);
        }
      }
      const potLockFillEl = document.getElementById('pot-lock-fill');
      if (potLockFillEl) {
        potLockFillEl.style.width = pHold + '%';
      }

      // 1. Ciclo dos Jatos de Fogo da Fase 5 (Alterna: SAFE -> WARN -> FIRE)
      fireCycleTimer++;
      const cycleTick = fireCycleTimer % 360; // ~6 segundos por ciclo completo a 60fps
      const prevFireState = fireJetState;
      if (cycleTick < 185) {
        fireJetState = 'SAFE'; // ~3.1s Fogo apagado (pode avançar/desafiar!)
      } else if (cycleTick < 250) {
        fireJetState = 'WARN'; // ~1.1s Aquecendo grelha (aviso amarelo!)
      } else {
        fireJetState = 'FIRE'; // ~1.8s Jato de Fogo ativo (tem que esperar!)
      }
      if (fireJetState !== prevFireState) {
        refreshFireJetsVisuals();
      }

      // 2. Cronômetro de Tempo apenas para o Potenciômetro (Push Button e Ultrassom não têm tempo!)
      {
        const k = 'pot';
        const txtEl = document.getElementById('timer-txt-pot');
        const barEl = document.getElementById('timer-bar-pot');
        if (txtEl && barEl) {
          const ph = getPlayerPhase(dist[k]);
          const blockingObs = getBlockingObstacle(k);

          if (dist[k] >= TRACK_LENGTH_M) {
            txtEl.textContent = '🏆 CHEGOU EM 750m!';
            barEl.style.width = '100%';
            barEl.classList.remove('low-time');
          } else if (dist[k] === 0 && !blockingObs) {
            txtEl.textContent = `⏱️ LARGADA (${(qteTimer[k].max / 60).toFixed(1)}s)`;
            barEl.style.width = '100%';
            barEl.classList.remove('low-time');
          } else if (ph.num === 5 && fireJetState !== 'SAFE') {
            txtEl.textContent = '⏸️ ESPERE O FOGO APAGAR!';
          } else {
            qteTimer[k].left--;
            const secs = Math.max(0, qteTimer[k].left / 60).toFixed(1);
            const pct = Math.max(0, (qteTimer[k].left / qteTimer[k].max) * 100);
            txtEl.textContent = blockingObs ? `⏱️ DESAFIO: ${secs}s` : `⏱️ TEMPO: ${secs}s`;
            barEl.style.width = pct + '%';
            barEl.classList.toggle('low-time', pct < 35);

            if (qteTimer[k].left <= 0) {
              pickNewRandomTarget(k);
              const failMsg = blockingObs
                ? `⏱️ TEMPO ESGOTADO NO DESAFIO! -${ph.penaltyM}m`
                : `⏱️ TEMPO ESGOTADO! -${ph.penaltyM}m`;
              triggerHazardPenalty(k, failMsg, ph.penaltyM, ph.minM);
            }
          }
        }
      }

      // 3. Movimento da bolinha do Push Button: começa em 1.0x (0.85) e sobe até 2.0x (1.70) nos 750m,
      // mantendo o tamanho do quadrado verde sempre fixo (24%)!
      const botaoProgress = Math.min(1, dist.botao / TRACK_LENGTH_M);
      const botaoBlocked = getBlockingObstacle('botao');
      const curBallSpeed = 0.85 * (1 + botaoProgress * 1.0) + (botaoBlocked ? 0.08 : 0);
      ballPos += ballDir * curBallSpeed;
      if (ballPos >= 92) { ballPos = 92; ballDir = -1; }
      if (ballPos <= 8) { ballPos = 8; ballDir = 1; }
      document.getElementById('ball').style.left = ballPos + '%';

      // 3. Ultrassom: Alvo FICA FIXO até ser atingido (sem tempo e sem mexer sozinho!)
      const phUltra = getPlayerPhase(dist.ultrassom);
      const uInZone = Math.abs(+slider.value - uTarget) <= phUltra.uTol;
      const uVisCurEl = document.getElementById('u-visual-cur');
      if (uVisCurEl) {
        uVisCurEl.classList.toggle('locked-on', uInZone);
      }
      if (uInZone) {
        uHold += phUltra.uFillSpeed;
        if (uHold >= 100) {
          uHold = 0;
          tryAdvanceRunner('ultrassom', 20, 'qte-ultrassom');
        }
      } else {
        uHold = Math.max(0, uHold - (1.2 + phUltra.num * 0.25));
      }
      document.getElementById('u-fill').style.width = uHold + '%';

      requestAnimationFrame(loop);
    }

    updatePot(90, false, true);

    // =========================================================================
    // INTEGRAÇÃO WEBSOCKETS DIRETA (COMUNICAÇÃO EM TEMPO REAL)
    // =========================================================================
    const WS_URL = 'ws://' + (window.location.hostname || '127.0.0.1') + ':9001';
    let socket = null;
    let lastRankSentTime = 0;

    function initSocket() {
      const statusText = document.getElementById('mqtt-status-text');
      const indicator = document.getElementById('mqtt-indicator');

      try {
        socket = new WebSocket(WS_URL);
      } catch(e) {
        if (statusText) statusText.textContent = 'WS: Erro ao iniciar';
        return;
      }

      socket.onopen = function() {
        console.log('[GAME WS] Conectado ao Servidor na porta 9001!');
        if (indicator) { indicator.style.background = '#22c55e'; indicator.style.boxShadow = '0 0 10px #22c55e'; }
        if (statusText) statusText.textContent = 'SENSORES: Conectado (Ao Vivo)';
      };

      socket.onclose = function() {
        if (indicator) { indicator.style.background = '#ef4444'; indicator.style.boxShadow = '0 0 10px #ef4444'; }
        if (statusText) statusText.textContent = 'SENSORES: Desconectado';
        setTimeout(initSocket, 2000);
      };

      socket.onerror = function() {
        if (indicator) { indicator.style.background = '#eab308'; indicator.style.boxShadow = '0 0 10px #eab308'; }
        if (statusText) statusText.textContent = 'SENSORES: Conectando...';
      };

      socket.onmessage = function(event) {
        try {
          const msg = JSON.parse(event.data);
          const topic = msg.topic;
          const payload = (msg.payload || '').trim();

          // 1. ESP Fim de Curso / Botão
          if (topic === 'sensores/fimdecurso/estado') {
            if (payload === 'PRESSIONADO') {
              hitBotao();
            }
          }
          // 2. ESP Ultrassom (Distância em cm)
          else if (topic === 'sensores/ultrassom/distancia') {
            const val = parseFloat(payload);
            if (!isNaN(val) && val >= 2 && val <= 50) {
              const uSlider = document.getElementById('u-slider');
              if (uSlider) {
                uSlider.value = Math.round(val);
                uSlider.dispatchEvent(new Event('input'));
              }
            }
          }
          // 3. ESP Potenciômetro
          else if (topic === 'sensores/potenciometro/porcentagem' || topic === 'sensores/potenciometro/valor') {
            let deg = 90;
            if (topic.endsWith('porcentagem')) {
              const pct = parseFloat(payload);
              deg = (pct / 100.0) * 180.0;
            } else {
              const raw = parseInt(payload, 10);
              deg = (raw / 4095.0) * 180.0;
            }
            if (!isNaN(deg)) {
              updatePot(deg, false);
            }
          }
        } catch(err) {
          console.error('[GAME WS] Erro ao processar mensagem:', err);
        }
      };
    }

    window.reconnectMQTTClient = function() {
      if (socket) {
        try { socket.close(); } catch(e){}
      }
      initSocket();
    };

    function publishRaceRankingsToESPs() {
      if (!socket || socket.readyState !== WebSocket.OPEN) return;

      const now = Date.now();
      if (now - lastRankSentTime < 1000) return;
      lastRankSentTime = now;

      const ranking = [
        { id: 'botao', name: 'Botao', d: dist.botao },
        { id: 'ultrassom', name: 'Ultrassom', d: dist.ultrassom },
        { id: 'pot', name: 'Potenciom', d: dist.pot }
      ].sort((a, b) => b.d - a.d);

      ranking.forEach((item, idx) => {
        const pos = idx + 1;
        const payload = JSON.stringify({ pos: pos, m: item.d, leaderDist: ranking[0].d });
        
        let targetTopic = '';
        if (item.id === 'botao') targetTopic = 'jogo/corrida/posicao/fimdecurso';
        else if (item.id === 'ultrassom') targetTopic = 'jogo/corrida/posicao/ultrassom';
        else if (item.id === 'pot') targetTopic = 'jogo/corrida/posicao/potenciometro';

        socket.send(JSON.stringify({ topic: targetTopic, payload: payload }));
      });
    }

    const origUpdatePositions = updatePositions;
    updatePositions = function() {
      origUpdatePositions();
      publishRaceRankingsToESPs();
    };

    // Inicializa MQTT assim que carregar a página
    window.addEventListener('DOMContentLoaded', () => {
      initSocket();
    });

    updatePositions();
    requestAnimationFrame(loop);