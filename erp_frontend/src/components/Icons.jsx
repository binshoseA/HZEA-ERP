const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  viewBox: '0 0 24 24',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export const IconDashboard = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

export const IconHR = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export const IconFinance = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M14.5 9a2.5 2.5 0 0 0-5 0c0 1.5 2.5 2 2.5 2s2.5.5 2.5 2a2.5 2.5 0 0 1-5 0" />
    <path d="M12 6.5v11" />
  </svg>
);

export const IconPurchasing = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);

export const IconInventory = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <path d="m21 16-9 5-9-5V8l9-5 9 5z" />
    <path d="M3.27 6.96 12 12.01l8.73-5.05" />
    <path d="M12 22.08V12" />
  </svg>
);

export const IconMfg = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
  </svg>
);

export const IconSales = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

export const IconLogistics = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </svg>
);

export const IconMarketing = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <path d="m3 11 18-5v12L3 14v-3z" />
    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
  </svg>
);

export const IconReporting = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <path d="M3 3v18h18" />
    <path d="m19 9-5 5-4-4-3 3" />
  </svg>
);

export const IconIT = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14a9 3 0 0 0 18 0V5" />
    <path d="M3 12a9 3 0 0 0 18 0" />
  </svg>
);

export const IconShield = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const IconSearch = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

export const IconBell = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

export const IconSun = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

export const IconMoon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

export const IconMenu = ({ className = 'w-5 h-5' }) => (
  <svg className={className} {...baseProps}>
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

export const IconChevronLeft = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

export const IconSettings = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
  </svg>
);

export const IconLogout = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" x2="9" y1="12" y2="12" />
  </svg>
);

export const IconPlus = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <path d="M5 12h14M12 5v14" />
  </svg>
);

export const IconTrash = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  </svg>
);

export const IconX = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const IconCheck = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const IconArrowUpRight = ({ className = 'w-4 h-4' }) => (
  <svg className={className} {...baseProps}>
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

export function ModuleIcon({ iconKey, className = 'w-5 h-5' }) {
  const map = {
    dashboard: <IconDashboard className={className} />,
    hr: <IconHR className={className} />,
    finance: <IconFinance className={className} />,
    purchasing: <IconPurchasing className={className} />,
    inventory: <IconInventory className={className} />,
    mfg: <IconMfg className={className} />,
    sales: <IconSales className={className} />,
    logistics: <IconLogistics className={className} />,
    marketing: <IconMarketing className={className} />,
    reporting: <IconReporting className={className} />,
    it: <IconIT className={className} />,
    shield: <IconShield className={className} />,
  };
  return map[iconKey] || <IconDashboard className={className} />;
}
