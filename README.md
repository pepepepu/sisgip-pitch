# SISGIP+ · Vídeo de pitch (Remotion)

1920×1080 · 16:9 · 60 fps · 2:30 (150 s) · H.264 MP4

Você só edita **`src/config.ts`** e coloca arquivos em **`public/`**. Nenhuma animação precisa ser alterada.

## 1. Instalar e abrir o editor visual

```bash
npm install
npm run dev          # Remotion Studio em http://localhost:3000
```

Requer Node 18+ (testado no 22). Na primeira renderização o Remotion baixa sozinho o Chrome Headless (precisa de internet).

## 2. Onde colocar cada arquivo

```
public/
├── media/
│   ├── logo/       logo oficial (PNG transparente ou SVG)
│   ├── telas/      gravações/prints reais das telas do SISGIP+
│   ├── video/      gravação do fluxo integrado (Cena 6)
│   └── fotos/      fotos das 3 equipes e dos professores (4:3)
└── audio/
    ├── voz/        locução (uma faixa por fala OU faixa única)
    ├── sfx/        whoosh, click, hit, shimmer (opcionais)
    └── trilha.mp3  trilha de fundo
```

Depois aponte o caminho no `config.ts` (relativo a `public/`):

```ts
SLOT_TELA_REQUISITOS: { src: 'media/telas/requisitos.mp4' },
```

| Slot | Cena | Duração na tela | Dica |
|---|---|---|---|
| `SLOT_LOGO_SISGIP` | 2 e 8 | — | PNG transparente, sem moldura |
| `SLOT_TELA_PROJETOS_SPRINTS` | 3A | ~13 s | 16:9 |
| `SLOT_TELA_REQUISITOS` | 3B | ~13 s | 16:9 |
| `SLOT_TELA_INTEGRACAO` | 3B | ~6 s | **opcional**, aparece em miniatura só se preenchido |
| `SLOT_TELA_VALIDACAO_BUGS` | 3C | ~14 s | 16:9 |
| `SLOT_TELA_DIFERENCIAIS` | 4B | ~9 s | 16:9 |
| `SLOT_VIDEO_FLUXO_REAL` | 6 | ~13 s | 16:9; ajuste `FLOW_STEP_TIMES` às etapas da gravação |
| `SLOT_EQUIPE_1..3`, `SLOT_PROFESSORES` | 7 | ~12 s | foto 4:3 |
| `SLOT_TELA_NAVEGACAO_FINAL` | 8 | ~4,5 s | 16:9 |
| `SLOT_FOTO_PROFESSOR`, `SLOT_FOTO_DESENVOLVEDOR` | 1 e 8 | — | **opcionais**, foto quadrada; vazio = ícone |

Regras dos slots:

* Vazio → plano chroma-key **#00FF00** uniforme (etiqueta com o nome do slot se `showSlotLabels = true`).
* Caminho errado → chroma-key + aviso "arquivo não encontrado" na etiqueta.
* Vídeos tocam mudos, a partir do momento em que a tela entra. Grave clipes **iguais ou maiores** que a duração na tela (o último quadro congela se acabar antes). Use `trimBefore` para pular o início e `playbackRate` para acelerar.
* Prefira gravações 1920×1080 a 30 ou 60 fps (MP4 H.264).

## 3. Áudio

* **Locução, opção B (recomendada):** um arquivo por fala em `public/audio/voz/` e `src` preenchido em `VOICE_LINES`. Cada fala entra no tempo certo sozinha.
* **Locução, opção A:** uma faixa única de 2:30 em `AUDIO.voiceover.src`.
* **Trilha:** `AUDIO.music.src`. O ducking é automático: a trilha abaixa quando alguém fala (lido da forma de onda real; sem locução, usa os tempos das falas).
* **SFX:** `AUDIO.sfx` (whoosh nas transições do "+", click nas abas/etapas, hit no "SISGIP+!", shimmer na logo).
* O roteiro de gravação com ênfases, pausas e tempos está em **`DIRECAO_VOCAL.md`**.

## 4. Textos, créditos e contato

* `CREDITS`: título e nomes completos de cada equipe/professores (o tamanho da fonte se ajusta à quantidade).
* `CONTACT.value`: contato verificado da tela final (vazio = pílula oculta quando `showSlotLabels = false`).
* `COPY`: todos os textos visíveis na tela.

## 5. Renderizar

```bash
npm run build          # final: out/SISGIP-Pitch-1080p60.mp4
npm run build:preview  # rápido: 30 fps em meia resolução, para revisar ritmo
npm run build:chroma   # força TODOS os slots em verde para Chroma Key no editor
```

Comando final equivalente:

```bash
npx remotion render SISGIPPitch out/SISGIP-Pitch-1080p60.mp4
```

Para a versão de Chroma Key, deixe `showSlotLabels = false` antes de renderizar.

## Estrutura

```
src/
├── config.ts               ← único arquivo a editar
├── timeline.ts             tempos oficiais do roteiro (travados em 150 s)
├── theme.ts                paleta Apple claro/escuro, tipografia, gradientes
├── Pitch.tsx               composição principal (8 cenas + transições)
├── components/
│   ├── PlusSymbol.tsx      <PlusSymbol/> vidro fosco + núcleo luminoso
│   ├── PlusTransition.tsx  <PlusReveal/> zoom pelo "+", fade e push de câmera
│   ├── AppleDisplayFrame.tsx  moldura titânio/alumínio com <MediaSlot/>
│   ├── MediaSlot.tsx       mídia real ou chroma-key
│   ├── BentoCard.tsx       cartão bento + borda especular
│   ├── MaskedHeadline.tsx  títulos com máscara vertical
│   ├── SegmentedTabs.tsx   segmented control com "+" no ativo
│   ├── SpeakerCard.tsx     Professor / Desenvolvedor com onda de fala
│   └── …                   Stage, LogoSlot, MicroLabel, GlassWindow, Icons
├── audio/                  locução, trilha com ducking, SFX, envelope de voz
└── scenes/                 Scene1Problem … Scene8Closing
```

Fontes: Inter / Inter Display embutidas (licença OFL em `public/fonts`). Em Macs com SF Pro instalada, a SF Pro é usada primeiro.
