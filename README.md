# SISGIP+ · Vídeo de pitch (Remotion)

1920×1080 · 16:9 · 60 fps · ~2:06 (duração calculada a partir das falas em `src/timeline.ts`) · H.264 MP4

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
│   └── fotos/      fotos das equipes, POs e personagens
└── audio/
    ├── voz/        locução (uma faixa por fala OU faixa única)
    ├── sfx/        whoosh, click, hit, shimmer (opcionais)
    └── trilha.mp3  trilha de fundo
```

Não precisa editar o `config.ts`: cada slot já espera um **nome de arquivo fixo**. Salve o arquivo com o nome abaixo, em qualquer uma destas extensões — `.mp4`, `.webm`, `.mov`, `.png`, `.jpg`, `.jpeg`, `.webp` — e ele entra sozinho no vídeo.

| Salvar como (dentro de `public/`) | Slot | Cena | Na tela | Formato |
|---|---|---|---|---|
| `media/logo/sisgip-logo.png` | `SLOT_LOGO_SISGIP` | 2 e 8 | — | PNG **transparente**, logo claro (fica sobre fundo escuro). Já preenchido |
| `media/telas/3a-projetos-sprints` | `SLOT_TELA_PROJETOS_SPRINTS` | 3 (Gestão de Projetos) | ~11 s | 16:9 — projetos, equipes, tarefas, sprints |
| `media/telas/3b-requisitos` | `SLOT_TELA_REQUISITOS` | 3 (Eng. de Requisitos) | ~10 s | 16:9 — casos de uso, requisitos, dependências |
| `media/telas/3b-integracao` | `SLOT_TELA_INTEGRACAO` | 3 | ~4 s | **opcional**, miniatura no canto |
| `media/telas/3c-validacao-bugs` | `SLOT_TELA_VALIDACAO_BUGS` | 3 (Validação e Qualidade) | ~12 s | 16:9 — roteiros, testadores, feedbacks, bugs |
| `media/telas/4-diferenciais` | `SLOT_TELA_DIFERENCIAIS` | 4 | ~9 s | 16:9 — rastreabilidade / avaliação por pares |
| `media/video/6-fluxo-integrado` | `SLOT_VIDEO_FLUXO_REAL` | 6 | ~11 s | 16:9 — gravação do fluxo |
| `media/telas/8-navegacao-final` | `SLOT_TELA_NAVEGACAO_FINAL` | 8 | ~4 s | 16:9 |
| `media/fotos/professor` | `SLOT_FOTO_PROFESSOR` | 1 e 8 | — | **opcional**, quadrada; vazio = rosto ilustrado |
| `media/fotos/desenvolvedor` | `SLOT_FOTO_DESENVOLVEDOR` | 1 e 8 | — | **opcional**, quadrada; vazio = rosto ilustrado |

**Fotos individuais (sem montagem):** salve a foto de cada pessoa em `public/media/fotos/membros/` com o nome completo em minúsculas, sem acentos e com hífens — ex.: `pedro-paulo-oliveira-barros-souza.jpg`. Na cena 7 (grade 2×2 das equipes) cada foto aparece redonda à esquerda do nome; quem não tem foto ganha um círculo com as iniciais. Prefira fotos verticais ou quadradas com o rosto no terço de cima.

Exemplo: a gravação de requisitos vira `public/media/telas/3b-requisitos.mp4`; um print serviria como `public/media/telas/3b-requisitos.png`. Use **um** arquivo por nome (se houver dois, o vídeo tem prioridade).

Regras dos slots:

* Sem arquivo → plano chroma-key **#00FF00** uniforme, com etiqueta mostrando o nome esperado (se `showSlotLabels = true`).
* Slots **opcionais** sem arquivo não ficam verdes: a miniatura some e o personagem mantém o rosto ilustrado.
* Se o Studio (`npm run dev`) não pegar um arquivo novo, reinicie-o.
* Vídeos tocam mudos, a partir do momento em que a tela entra. Grave clipes **iguais ou maiores** que a duração na tela (o último quadro congela se acabar antes). Use `trimBefore` para pular o início e `playbackRate` para acelerar.
* Prefira gravações 1920×1080 a 30 ou 60 fps (MP4 H.264).

## 3. Áudio

* **Locução, opção B (recomendada):** um arquivo por fala em `public/audio/voz/` e `src` preenchido em `VOICE_LINES`. Cada fala entra no tempo certo sozinha.
* **Locução, opção A:** uma faixa única de 2:30 em `AUDIO.voiceover.src`.
* **Trilha:** `AUDIO.music.src`. O ducking é automático: a trilha abaixa quando alguém fala (lido da forma de onda real; sem locução, usa os tempos das falas).
* **SFX:** `AUDIO.sfx` (whoosh nas transições do "+", click nas abas/etapas, hit no "SISGIP+!", shimmer na logo).
* O roteiro de gravação com ênfases, pausas e tempos está em **`DIRECAO_VOCAL.md`**.

## 4. Textos, créditos e contato

* `CREDITS`: título e nomes completos de cada equipe e dos POs (`{ name, role }` adiciona um papel abaixo do nome).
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
