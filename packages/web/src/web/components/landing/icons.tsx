export function AppleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 512" className={className} fill="currentColor">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141 0 184.5 0 273.4c0 26.3 4.8 53.5 14.4 81.5 12.8 37 59 127.6 107.2 126.1 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-83.1 102.6-120.2-65.2-30.7-57.7-90-57.7-92.1zM254.5 65.2c26.9-32 24.5-61.2 23.7-71.7-23.8 1.4-51.4 16.3-67.1 34.6-17.3 19.4-27.5 43.5-25.3 70.5 25.6 2 48.9-10.9 68.7-33.4z" />
    </svg>
  );
}

export function WindowsGridIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" />
    </svg>
  );
}

export function CluelyMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ZoomIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <rect width="32" height="32" rx="8" fill="#2D8CFF" />
      <path d="M8 12.5a1.5 1.5 0 011.5-1.5h9A1.5 1.5 0 0120 12.5v7a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 018 19.5v-7z" fill="white" />
      <path d="M21 14l3-2v8l-3-2v-4z" fill="white" />
    </svg>
  );
}

export function SlackIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 122.8 122.8" className={className}>
      <path d="M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9z" fill="#E01E5A" />
      <path d="M32.3 77.6c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z" fill="#E01E5A" />
      <path d="M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2z" fill="#36C5F0" />
      <path d="M45.2 32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z" fill="#36C5F0" />
      <path d="M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2z" fill="#2EB67D" />
      <path d="M90.5 45.2c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z" fill="#2EB67D" />
      <path d="M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9z" fill="#ECB22E" />
      <path d="M77.6 90.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z" fill="#ECB22E" />
    </svg>
  );
}

export function WebexIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <circle cx="16" cy="16" r="16" fill="#00BCEB" />
      <circle cx="16" cy="16" r="9" fill="white" />
      <circle cx="16" cy="16" r="5.5" fill="#00BCEB" />
    </svg>
  );
}

export function TeamsIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <rect width="32" height="32" rx="6" fill="#5059C9" />
      <circle cx="21.5" cy="11" r="3" fill="#7B83EB" />
      <rect x="17" y="14" width="10" height="9" rx="2.5" fill="#7B83EB" />
      <circle cx="12.5" cy="10.5" r="3.8" fill="#4B53BC" />
      <rect x="6" y="14.5" width="13" height="11" rx="3" fill="white" />
      <rect x="9.5" y="17.5" width="6" height="1.6" rx="0.8" fill="#5059C9" />
      <rect x="9.5" y="20.2" width="6" height="1.6" rx="0.8" fill="#5059C9" />
    </svg>
  );
}
