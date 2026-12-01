export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 60,
  durationInSeconds: 150,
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
};

export const MEDIA_ASSETS = {
  SLOT_LOGO_SISGIP: { src: '', fit: 'contain' },
  SLOT_TELA_PROJETOS_SPRINTS: { src: '' },
  SLOT_TELA_REQUISITOS: { src: '' },
  SLOT_TELA_INTEGRACAO: { src: '' },
  SLOT_TELA_VALIDACAO_BUGS: { src: '' },
  SLOT_TELA_DIFERENCIAIS: { src: '' },
  SLOT_VIDEO_FLUXO_REAL: { src: '' },
  SLOT_EQUIPE_1: { src: '' },
  SLOT_EQUIPE_2: { src: '' },
  SLOT_EQUIPE_3: { src: '' },
  SLOT_PROFESSORES: { src: '' },
  SLOT_TELA_NAVEGACAO_FINAL: { src: '' },
  SLOT_FOTO_PROFESSOR: { src: '', fit: 'cover' },
  SLOT_FOTO_DESENVOLVEDOR: { src: '', fit: 'cover' },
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
export type VoiceLine = { id: string; speaker: Speaker; at: number; dur: number; text: string; src: string };

export const VOICE_LINES: VoiceLine[] = [
  { id: '01', speaker: 'narrador', at: 0.5, dur: 4.2, src: 'audio/voz/01-narrador.mp3', text: 'Como acompanhar vários projetos de software ao mesmo tempo?' },
  { id: '02', speaker: 'narrador', at: 5.2, dur: 6.0, src: 'audio/voz/02-narrador.mp3', text: 'São equipes, integrantes, repositórios, atividades e documentações diferentes.' },
  { id: '03', speaker: 'narrador', at: 14.4, dur: 8.6, src: 'audio/voz/03-narrador.mp3', text: 'E ainda é preciso saber quem fez cada entrega, organizar roteiros de teste, reunir feedbacks e acompanhar os bugs até a correção.' },
  { id: '04', speaker: 'dev', at: 28.0, dur: 2.2, src: 'audio/voz/04-dev.mp3', text: 'Eu tenho a solução para o seu problema!' },
  { id: '05', speaker: 'prof', at: 30.5, dur: 0.6, src: 'audio/voz/05-prof.mp3', text: 'Qual?' },
  { id: '06', speaker: 'dev', at: 31.3, dur: 1.0, src: 'audio/voz/06-dev.mp3', text: 'SISGIP+!' },
  { id: '07', speaker: 'narrador', at: 35.9, dur: 4.0, src: 'audio/voz/07-narrador.mp3', text: 'Mais organização, mais tempo e mais eficiência.' },
  { id: '08', speaker: 'narrador', at: 40.4, dur: 3.2, src: 'audio/voz/08-narrador.mp3', text: 'SISGIP+: o seu projeto em um só lugar.' },
  { id: '09', speaker: 'narrador', at: 45.8, dur: 9.0, src: 'audio/voz/09-narrador.mp3', text: 'O SISGIP+ centraliza a gestão de projetos de software, equipes, tarefas e sprints, facilitando o acompanhamento de responsabilidades e entregas.' },
  { id: '10', speaker: 'narrador', at: 58.8, dur: 8.6, src: 'audio/voz/10-narrador.mp3', text: 'Na Engenharia de Requisitos, organiza casos de uso, requisitos e dependências, conectando informações do planejamento ao desenvolvimento.' },
  { id: '11', speaker: 'narrador', at: 71.8, dur: 10.0, src: 'audio/voz/11-narrador.mp3', text: 'Na Validação e Qualidade, apoia a criação e o acompanhamento de roteiros, o convite de testadores, o registro de feedbacks e o monitoramento dos bugs e de suas correções.' },
  { id: '12', speaker: 'narrador', at: 85.6, dur: 7.0, src: 'audio/voz/12-narrador.mp3', text: 'O diferencial é conectar gestão de equipes, Engenharia de Requisitos e Validação e Qualidade em um mesmo ambiente.' },
  { id: '13', speaker: 'narrador', at: 94.6, dur: 7.0, src: 'audio/voz/13-narrador.mp3', text: 'Com avaliação por pares, rastreabilidade e acompanhamento da qualidade, as equipes ganham mais visibilidade sobre o projeto.' },
  { id: '14', speaker: 'narrador', at: 103.6, dur: 8.6, src: 'audio/voz/14-narrador.mp3', text: 'Universidades e equipes de desenvolvimento precisam coordenar pessoas, entregas e validações. O SISGIP+ foi pensado para apoiar esse desafio.' },
  { id: '15', speaker: 'narrador', at: 115.6, dur: 9.4, src: 'audio/voz/15-narrador.mp3', text: 'A plataforma já reúne funcionalidades implementadas. Na prática, mostramos como informações e processos podem ser acompanhados em um fluxo integrado.' },
  { id: '16', speaker: 'narrador', at: 128.6, dur: 7.6, src: 'audio/voz/16-narrador.mp3', text: 'O SISGIP+ é fruto da colaboração de diferentes equipes de estudantes e professores da Universidade Federal de Sergipe.' },
  { id: '17', speaker: 'prof', at: 140.6, dur: 1.5, src: 'audio/voz/17-prof.mp3', text: 'Agora ficou mais fácil!' },
  { id: '18', speaker: 'dev', at: 142.4, dur: 1.0, src: 'audio/voz/18-dev.mp3', text: 'Eu não disse?' },
  { id: '19', speaker: 'narrador', at: 145.2, dur: 3.4, src: 'audio/voz/19-narrador.mp3', text: 'SISGIP+. O seu projeto em um só lugar.' },
];

export const SPEAKERS = {
  prof: { name: 'Professor', role: 'Orientação de projetos' },
  dev: { name: 'Desenvolvedor', role: 'Equipe SISGIP+' },
};

export type CreditGroup = { slot: SlotId; title: string; names: string[] };

export const CREDITS: CreditGroup[] = [
  { slot: 'SLOT_EQUIPE_1', title: 'Equipe 1', names: ['Nome Completo do Integrante', 'Nome Completo do Integrante', 'Nome Completo do Integrante', 'Nome Completo do Integrante'] },
  { slot: 'SLOT_EQUIPE_2', title: 'Equipe 2', names: ['Nome Completo do Integrante', 'Nome Completo do Integrante', 'Nome Completo do Integrante', 'Nome Completo do Integrante'] },
  { slot: 'SLOT_EQUIPE_3', title: 'Equipe 3', names: ['Nome Completo do Integrante', 'Nome Completo do Integrante', 'Nome Completo do Integrante', 'Nome Completo do Integrante'] },
  { slot: 'SLOT_PROFESSORES', title: 'Professores', names: ['Prof. Nome Completo', 'Prof.ª Nome Completo'] },
];

export const CONTACT = {
  label: 'Contato',
  value: '',
};

export const FLOW_STEP_TIMES: [number, number, number] = [0.6, 4.6, 8.8];

export const COPY = {
  scene1Headline: 'Vários projetos.',
  scene1Words: ['Equipes.', 'Repositórios.', 'Documentos.'],
  scene2Pillars: ['Organização', 'Tempo', 'Otimização'],
  tagline: 'O seu projeto em um só lugar.',
  modules: ['Gestão de Projetos', 'Engenharia de Requisitos', 'Validação e Qualidade'],
  labels3A: ['Projetos', 'Equipes', 'Tarefas', 'Sprints'],
  labels3B: ['Casos de uso', 'Requisitos', 'Dependências'],
  labels3C: ['Roteiros', 'Testadores', 'Feedbacks', 'Bugs'],
  scene4Cards: ['Gestão de Equipes', 'Engenharia de Requisitos', 'Validação e Qualidade'],
  scene4Unified: 'Um mesmo ambiente.',
  scene4Bento: ['Avaliação por pares', 'Rastreabilidade', 'Visibilidade'],
  scene5Audience: ['Professores', 'Equipes Acadêmicas', 'Profissionais de Software'],
  scene5Pillars: ['Pessoas', 'Entregas', 'Validações'],
  scene6Steps: ['Projeto', 'Roteiro de validação', 'Registro e acompanhamento de bug'],
  scene6Badge: 'Fluxo real implementado',
  scene7Eyebrow: 'Equipes e professores',
  scene7Title: 'Universidade Federal de Sergipe',
};