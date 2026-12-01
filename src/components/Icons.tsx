import React from 'react';

/**
 * Ícones de traço fino no espírito SF Symbols (desenhados do zero, grade 24×24).
 * Genéricos, sem marcas.
 */
export type IconName =
  | 'users'
  | 'people3'
  | 'folder'
  | 'doc'
  | 'branch'
  | 'checklist'
  | 'table'
  | 'bug'
  | 'bubble'
  | 'calendar'
  | 'stack'
  | 'cap'
  | 'briefcase'
  | 'code'
  | 'link'
  | 'eye'
  | 'peer'
  | 'seal'
  | 'grid'
  | 'clock'
  | 'bolt'
  | 'flask'
  | 'flow'
  | 'tasks';

const P: Record<IconName, React.ReactNode> = {
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.2 19.2c0-3.2 2.6-5.6 5.8-5.6s5.8 2.4 5.8 5.6" />
      <circle cx="16.8" cy="8.8" r="2.6" />
      <path d="M16 13.7c2.8 0 4.9 2.1 4.9 4.9" />
    </>
  ),
  people3: (
    <>
      <circle cx="12" cy="7.2" r="2.7" />
      <path d="M7.2 18.6c0-2.9 2.1-5 4.8-5s4.8 2.1 4.8 5" />
      <circle cx="5.2" cy="9.4" r="2.1" />
      <path d="M1.8 18.2c0-2.2 1.5-3.9 3.6-3.9" />
      <circle cx="18.8" cy="9.4" r="2.1" />
      <path d="M22.2 18.2c0-2.2-1.5-3.9-3.6-3.9" />
    </>
  ),
  folder: <path d="M3 7.4A1.6 1.6 0 0 1 4.6 5.8h4.3l1.9 2.1h8.6A1.6 1.6 0 0 1 21 9.5v8.1a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 17.6z" />,
  doc: (
    <>
      <path d="M6.6 2.8h7.2l4.6 4.6v12.2a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 19.6V4.4a1.6 1.6 0 0 1 1.6-1.6z" />
      <path d="M13.6 2.9v4.7h4.7M8.4 12h7.2M8.4 15.4h7.2M8.4 18.6h4.4" />
    </>
  ),
  branch: (
    <>
      <circle cx="6.5" cy="5.2" r="2.1" />
      <circle cx="6.5" cy="18.8" r="2.1" />
      <circle cx="17.5" cy="7.8" r="2.1" />
      <path d="M6.5 7.3v9.4M17.5 9.9c0 4.2-6.4 3.4-9.8 7.2" />
    </>
  ),
  checklist: (
    <>
      <path d="M3.6 6.2l1.6 1.6 2.8-3M3.6 12.2l1.6 1.6 2.8-3M3.6 18.2l1.6 1.6 2.8-3" />
      <path d="M11.2 6.6h9.2M11.2 12.6h9.2M11.2 18.6h9.2" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="4.4" width="18" height="15.2" rx="2" />
      <path d="M3 9.4h18M3 14.4h18M9.4 4.4v15.2M15.2 4.4v15.2" />
    </>
  ),
  bug: (
    <>
      <path d="M12 7.6c3.2 0 5.4 2.6 5.4 6.2 0 3.6-2.4 6.4-5.4 6.4s-5.4-2.8-5.4-6.4c0-3.6 2.2-6.2 5.4-6.2z" />
      <path d="M9.4 8.3a2.8 2.8 0 0 1 5.2 0M12 10.2v9.8M6.7 12.4H3.4M20.6 12.4h-3.3M7.1 16.8l-2.8 1.8M16.9 16.8l2.8 1.8M7.4 9.4L5 7.6M16.6 9.4L19 7.6" />
    </>
  ),
  bubble: (
    <>
      <path d="M4.2 5.2h15.6a1.6 1.6 0 0 1 1.6 1.6v8.6a1.6 1.6 0 0 1-1.6 1.6H11l-4.6 3.6V17H4.2a1.6 1.6 0 0 1-1.6-1.6V6.8a1.6 1.6 0 0 1 1.6-1.6z" />
      <path d="M7.4 9.6h9.2M7.4 12.8h6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.2" y="4.8" width="17.6" height="15.6" rx="2.2" />
      <path d="M3.2 9.6h17.6M8 2.8v3.6M16 2.8v3.6M7.4 13.4h1.6M11.2 13.4h1.6M15 13.4h1.6M7.4 16.8h1.6M11.2 16.8h1.6" />
    </>
  ),
  stack: (
    <>
      <path d="M12 3.2l8.6 4.4-8.6 4.4-8.6-4.4z" />
      <path d="M3.4 12l8.6 4.4 8.6-4.4M3.4 16.2l8.6 4.4 8.6-4.4" />
    </>
  ),
  cap: (
    <>
      <path d="M12 4.6l10 4.8-10 4.8-10-4.8z" />
      <path d="M6.2 11.6v4.6c1.6 1.6 3.6 2.4 5.8 2.4s4.2-.8 5.8-2.4v-4.6M21.6 9.6v5.4" />
    </>
  ),
  briefcase: (
    <>
      <rect x="2.8" y="7" width="18.4" height="12.6" rx="2.2" />
      <path d="M8.6 7V5.4A1.6 1.6 0 0 1 10.2 3.8h3.6a1.6 1.6 0 0 1 1.6 1.6V7M2.8 12.6h18.4M10.6 12.6v1.6h2.8v-1.6" />
    </>
  ),
  code: <path d="M8.2 7.4L3.6 12l4.6 4.6M15.8 7.4l4.6 4.6-4.6 4.6M13.4 5.4l-2.8 13.2" />,
  link: (
    <>
      <circle cx="5.4" cy="12" r="2.2" />
      <circle cx="18.6" cy="5.8" r="2.2" />
      <circle cx="18.6" cy="18.2" r="2.2" />
      <path d="M7.4 11l9.2-4.2M7.4 13l9.2 4.2" />
    </>
  ),
  eye: (
    <>
      <path d="M1.8 12s3.8-6.6 10.2-6.6S22.2 12 22.2 12s-3.8 6.6-10.2 6.6S1.8 12 1.8 12z" />
      <circle cx="12" cy="12" r="3.2" />
    </>
  ),
  peer: (
    <>
      <circle cx="8" cy="8.4" r="2.8" />
      <path d="M3 18.8c0-2.8 2.2-5 5-5 1.6 0 3 .7 3.9 1.8" />
      <circle cx="17.2" cy="16.4" r="4.4" />
      <path d="M15.2 16.4l1.4 1.4 2.6-2.8" />
    </>
  ),
  seal: (
    <>
      <path d="M12 2.6l2.3 1.7 2.9-.1.9 2.7 2.4 1.7-.9 2.7.9 2.7-2.4 1.7-.9 2.7-2.9-.1L12 19.8l-2.3-1.7-2.9.1-.9-2.7-2.4-1.7.9-2.7-.9-2.7 2.4-1.7.9-2.7 2.9.1z" />
      <path d="M8.6 11.4l2.4 2.4 4.4-4.6" />
    </>
  ),
  grid: (
    <>
      <rect x="3.4" y="3.4" width="7.2" height="7.2" rx="1.8" />
      <rect x="13.4" y="3.4" width="7.2" height="7.2" rx="1.8" />
      <rect x="3.4" y="13.4" width="7.2" height="7.2" rx="1.8" />
      <rect x="13.4" y="13.4" width="7.2" height="7.2" rx="1.8" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.8V12l3.6 2.2" />
    </>
  ),
  bolt: <path d="M13.4 2.6L5 13.4h6.2l-1 8 8.4-10.8h-6.2z" />,
  flask: (
    <>
      <path d="M9.4 3h5.2M10.2 3v6L4.8 18.4A1.8 1.8 0 0 0 6.4 21h11.2a1.8 1.8 0 0 0 1.6-2.6L13.8 9V3" />
      <path d="M7.2 14.6h9.6" />
    </>
  ),
  flow: (
    <>
      <rect x="2.6" y="9.2" width="5.2" height="5.6" rx="1.4" />
      <rect x="9.4" y="9.2" width="5.2" height="5.6" rx="1.4" />
      <rect x="16.2" y="9.2" width="5.2" height="5.6" rx="1.4" />
    </>
  ),
  tasks: (
    <>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="3" />
      <path d="M7.4 12.2l3 3 6.2-6.4" />
    </>
  ),
};

export const Icon: React.FC<{
  name: IconName;
  size?: number;
  color?: string;
  stroke?: number;
  style?: React.CSSProperties;
}> = ({ name, size = 28, color = 'currentColor', stroke = 1.7, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: 'block', flexShrink: 0, ...style }}
  >
    {P[name]}
  </svg>
);
