// Shared outline icons use the surrounding text color, including in dark mode.
export default function StudioIcon({ name, className = "" }) {
  const shapes = {
    code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2.5-12-3 14" />,
    layout: <>
      <rect x="3" y="3" width="18" height="18" rx="1.5" />
      <path d="M3 9h18M11 9v12" />
    </>,
    trend: <path d="M3 18V5m0 13h18M6 14l5-5 4 3 6-6m-5 0h5v5" />,
    moon: <path d="M20.5 14.1A8.7 8.7 0 0 1 9.9 3.5 8.8 8.8 0 1 0 20.5 14.1Z" />,
    sun: <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    diagonal: <path d="M6 18 18 6M8 6h10v10" />,
    menu: <path d="M4 8h16M4 16h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    plus: <path d="M12 5v14M5 12h14" />,
  };

  return (
    <svg
      className={`studio-icon ${className}`.trim()}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shapes[name] || shapes.layout}
    </svg>
  );
}
