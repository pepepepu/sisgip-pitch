export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 60,
  // a duração total é calculada a partir das falas — ver TOTAL_SECONDS em timeline.ts
} as const;

export type DisplayMode = 'real' | 'chromaKey';
export const DISPLAY_MODE: DisplayMode = 'real';

export const showSlotLabels = true;

export type MediaAsset = {
  src: string;
  fit?: 'cover' | 'contain';
  trimBefore?: number;
  playbackRate?: number;
  position?: string;
  /** cor de fundo da tela quando a mídia não preenche tudo (fit: 'contain') */
  background?: string;
  /** sem arquivo → mostra um substituto em vez do chroma-key */
  optional?: boolean;
};

/**
 * Cada slot aponta para um NOME DE ARQUIVO SEM EXTENSÃO dentro de public/.
 * Basta salvar o arquivo com esse nome — .mp4, .webm, .mov, .png, .jpg, .jpeg
 * ou .webp — que ele entra sozinho. Sem arquivo: chroma-key verde com etiqueta.
 * (Também aceita caminho completo com extensão, se preferir.)
 */
export const MEDIA_ASSETS = {
  // Cenas 2 e 8 · PNG transparente (fundo escuro)
  SLOT_LOGO_SISGIP: { src: 'media/logo/sisgip-logo', fit: 'contain' },
  // Cena 3 · telas 16:9
  SLOT_TELA_PROJETOS_SPRINTS: { src: 'media/telas/3a-projetos-sprints' },
  SLOT_TELA_REQUISITOS: { src: 'media/telas/3b-requisitos' },
  SLOT_TELA_INTEGRACAO: { src: 'media/telas/3b-integracao' }, // opcional
  SLOT_TELA_VALIDACAO_BUGS: { src: 'media/telas/3c-validacao-bugs' },
  // Cena 4 · tela 16:9
  SLOT_TELA_DIFERENCIAIS: { src: 'media/telas/4-diferenciais' },
  // Cena 6 · gravação 16:9
  // gravação recortada (sem a barra do navegador): 1908×912 — a moldura da Cena 6 usa essa proporção
  SLOT_VIDEO_FLUXO_REAL: { src: 'media/video/6-fluxo-integrado' },
  // Cena 7 · fotos individuais: public/media/fotos/membros/<nome-sem-acento> (ver CREDITS)
  // Cena 8 · tela 16:9
  SLOT_TELA_NAVEGACAO_FINAL: { src: 'media/telas/8-navegacao-final' },
  // Cenas 1 e 8 · fotos quadradas (opcionais; vazio = rosto ilustrado)
  SLOT_FOTO_PROFESSOR: { src: 'media/fotos/professor', fit: 'cover' },
  SLOT_FOTO_DESENVOLVEDOR: { src: 'media/fotos/desenvolvedor', fit: 'cover' },
} satisfies Record<string, MediaAsset>;

export type SlotId = keyof typeof MEDIA_ASSETS;

export const AUDIO = {
  voiceover: { src: '', volume: 1, offsetSeconds: 0 },
  music: {
    src: 'audio/trilha.mp3',
    volume: 0.32,
    duckedVolume: 0.085,
    fadeInSeconds: 1.2,
    fadeOutSeconds: 3,
    loop: true,
    /** null = entra 1,3 s antes do "SisGIP+!" (calculado na linha do tempo) */
    startAtSeconds: null as number | null,
  },
  ducking: {
    mode: 'auto' as 'auto' | 'cues' | 'off',
    threshold: 0.12,
    attackMs: 90,
    releaseMs: 520,
  },
  sfx: {
    volume: 0.45,
    whoosh: '',
    click: '',
    plusHit: '',
    shimmer: '',
  },
};

export type Speaker = 'narrador' | 'dev' | 'prof';
/**
 * Falas gravadas. `speech` = segundos até o fim da fala dentro do arquivo
 * (sem o silêncio final), medido nos MP3s. Os instantes de entrada de cada
 * fala são calculados em timeline.ts — sem esperas longas entre elas.
 */
export type VoiceClip = { id: string; speaker: Speaker; speech: number; text: string; src: string };

export const VOICE_CLIPS: VoiceClip[] = [
  { id: '01', speaker: 'narrador', speech: 3.42, src: 'audio/voz/01-narrador.mp3', text: 'Como acompanhar vários projetos de software ao mesmo tempo?' },
  { id: '02', speaker: 'narrador', speech: 5.27, src: 'audio/voz/02-narrador.mp3', text: 'São equipes, integrantes, repositórios, atividades e documentações diferentes.' },
  { id: '03', speaker: 'narrador', speech: 7.43, src: 'audio/voz/03-narrador.mp3', text: 'E ainda é preciso saber quem fez cada entrega, organizar roteiros de teste, reunir feedbacks e acompanhar os bugs até a correção.' },
  { id: '04', speaker: 'dev', speech: 2.49, src: 'audio/voz/04-dev.mp3', text: 'Eu tenho a solução para o seu problema.' },
  { id: '05', speaker: 'prof', speech: 0.55, src: 'audio/voz/05-prof.mp3', text: 'Qual?' },
  { id: '06', speaker: 'dev', speech: 1.54, src: 'audio/voz/06-dev.mp3', text: 'SisGIP+!' },
  { id: '07', speaker: 'narrador', speech: 4.36, src: 'audio/voz/07-narrador.mp3', text: 'Mais organização, mais tempo e mais eficiência.' },
  { id: '08', speaker: 'narrador', speech: 4.16, src: 'audio/voz/08-narrador.mp3', text: 'SisGIP+, o seu projeto em um só lugar.' },
  { id: '09', speaker: 'narrador', speech: 9.26, src: 'audio/voz/09-narrador.mp3', text: 'O SisGIP+ centraliza a gestão de projetos de software, equipes, tarefas e sprints, facilitando o acompanhamento de responsabilidades e entregas.' },
  { id: '10', speaker: 'narrador', speech: 8.85, src: 'audio/voz/10-narrador.mp3', text: 'Na engenharia de requisitos, organiza casos de uso, requisitos e dependências, conectando informações do planejamento ao desenvolvimento.' },
  { id: '11', speaker: 'narrador', speech: 10.59, src: 'audio/voz/11-narrador.mp3', text: 'Na validação e qualidade, apoia a criação e o acompanhamento de roteiros, o convite de testadores, o registro de feedbacks e o monitoramento dos bugs e de suas correções.' },
  { id: '12', speaker: 'narrador', speech: 8.04, src: 'audio/voz/12-narrador.mp3', text: 'O diferencial é conectar gestão de equipes, engenharia de requisitos e validação e qualidade em um mesmo ambiente.' },
  { id: '13', speaker: 'narrador', speech: 7.43, src: 'audio/voz/13-narrador.mp3', text: 'Com avaliação por pares, rastreabilidade e acompanhamento da qualidade, as equipes ganham mais visibilidade sobre o projeto.' },
  { id: '14', speaker: 'narrador', speech: 9.69, src: 'audio/voz/14-narrador.mp3', text: 'Universidades e equipes de desenvolvimento precisam coordenar pessoas, entregas e validações. O SisGIP+ foi pensado para apoiar esse desafio.' },
  { id: '15', speaker: 'narrador', speech: 9.13, src: 'audio/voz/15-narrador.mp3', text: 'A plataforma já reúne funcionalidades implementadas. Na prática, mostramos como informações e processos podem ser acompanhados em um fluxo integrado.' },
  { id: '16', speaker: 'narrador', speech: 7.01, src: 'audio/voz/16-narrador.mp3', text: 'O SisGIP+ é fruto da colaboração de diferentes equipes de estudantes e professores da Universidade Federal de Sergipe.' },
  { id: '17', speaker: 'prof', speech: 1.81, src: 'audio/voz/17-prof.mp3', text: 'Agora ficou mais fácil!' },
  { id: '18', speaker: 'dev', speech: 1.34, src: 'audio/voz/18-dev.mp3', text: 'Eu não disse?' },
  { id: '19', speaker: 'narrador', speech: 4.5, src: 'audio/voz/19-narrador.mp3', text: 'SisGIP+, o seu projeto em um só lugar.' },
];

export const SPEAKERS = {
  prof: { name: 'Professor', role: 'Orientação de projetos' },
  dev: { name: 'Desenvolvedor', role: 'Equipe SISGIP+' },
};

/** Integrante; `role` opcional aparece em cinza abaixo do nome. */
export type CreditName = string | { name: string; role: string };
export type CreditGroup = { title: string; names: CreditName[] };

export const CREDITS: CreditGroup[] = [
  {
    title: 'Documentação de Software',
    names: [
      'Guilherme de Jesus Santos',
      'João Pedro Soares Galvão Santos',
      'José Gabriel da Silva Carvalho',
      'Leandro de Jesus Dias Santana',
      'Tiago Oliveira dos Santos',
    ],
  },
  {
    title: 'Gestão do Trabalho',
    names: [
      'Ana Letícia Alves Silveira',
      'Erivelton dos Santos da Silva',
      'Larissa Vitória Nascimento da Silva',
      'Natalo Santos Bezerra',
      'Paulo Eduardo dos Santos Reis',
      'Vinicius Moitinho da Silva Santos',
    ],
  },
  {
    title: 'Validação e Qualidade',
    names: [
      'André Filipe Fontes Freitas',
      'Antônio José Martins Mascarenhas',
      'Brennda Caitano dos Santos',
      'Carlos Alexandre da Silva Santos',
      'Kaíque Teixeira Rodrigues',
      'Murilo Granja Ferreira da Silva',
      'Pedro Paulo Oliveira Barros Souza',
    ],
  },
  {
    title: 'Product Owners',
    names: [
      'Adicinéia Aparecida de Oliveira',
      { name: 'Débora Maria Coelho Nascimento', role: 'Orientadora e PO' },
      'Edilayne Meneses Salgueiro',
      'Ricardo José Paiva de Britto Salgueiro',
    ],
  },
];

export const CONTACT = {
  label: 'Contato',
  value: 'sisgip@dcomp.ufs.br',
};

export const COPY = {
  // Cena 1 — falas 01/02/03
  scene1Headline: 'Vários projetos.',
  scene1Sub: 'Ao mesmo tempo.',
  scene1Words: ['Equipes', 'Integrantes', 'Repositórios', 'Atividades', 'Documentações'],
  // Cena 2 — falas 07/08
  scene2Pillars: ['Organização', 'Tempo', 'Eficiência'],
  tagline: 'O seu projeto em um só lugar.',
  // Cena 3 — falas 09/10/11
  modules: ['Gestão de Projetos', 'Engenharia de Requisitos', 'Validação e Qualidade'],
  labels3A: ['Projetos', 'Equipes', 'Tarefas', 'Sprints'],
  labels3B: ['Casos de uso', 'Requisitos', 'Dependências', 'Planejamento → Desenvolvimento'],
  labels3C: ['Roteiros', 'Testadores', 'Feedbacks', 'Bugs e correções'],
  // Cena 4A — fala 12 + comparativo com ferramentas do mercado (por categoria, sem citar marcas)
  scene4Eyebrow: 'Comparativo',
  scene4Title: 'Outras ferramentas resolvem partes.',
  scene4Tools: ['Gerenciadores de tarefas', 'Planilhas e documentos', 'Rastreadores de bugs', 'SISGIP+'],
  scene4Rows: ['Gestão de equipes', 'Engenharia de requisitos', 'Validação e qualidade', 'Tudo em um mesmo ambiente'],
  /** 2 = completo · 1 = parcial/manual · 0 = não cobre (linhas × ferramentas) */
  scene4Matrix: [
    [2, 1, 0, 2],
    [1, 1, 0, 2],
    [0, 1, 1, 2],
    [0, 0, 0, 2],
  ] as (0 | 1 | 2)[][],
  // Cena 4B — fala 13
  scene4Bento: ['Avaliação por pares', 'Rastreabilidade', 'Acompanhamento da qualidade'],
  scene4Visibility: 'Mais visibilidade sobre o projeto.',
  // Cena 5 — fala 14 + recado de mercado
  scene5Eyebrow: 'Mercado',
  scene5Audience: ['Universidades', 'Cursos de TI', 'Equipes de desenvolvimento'],
  scene5AudienceSub: [
    'Disciplinas de projeto e engenharia de software',
    'Todo curso da área precisa desse acompanhamento',
    'Também fora da academia, no mercado',
  ],
  scene5Pillars: ['Pessoas', 'Entregas', 'Validações'],
  scene5Closing: 'Não é feito só para a academia: é para quem desenvolve software.',
  // Cena 6 — fala 15
  scene6Steps: ['Projeto', 'Roteiro de validação', 'Registro e acompanhamento de bug'],
  scene6Badge: 'Funcionalidades implementadas',
  // Cena 7 — fala 16
  scene7Eyebrow: 'Equipes de estudantes e professores',
  scene7Title: 'Universidade Federal de Sergipe',
};
