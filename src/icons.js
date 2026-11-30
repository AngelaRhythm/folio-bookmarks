// Icon Registry
// - Left sidebar icons (except collapse): Nucleo Glass aesthetic (layered translucent frosted glass + specular rim)
// - All other UI icons (including sidebar collapse): Tabler Icons (24x24, 1.75px round stroke)

export const ICONS = {
  // Brand aperture mark
  brand: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="7" height="7" rx="2" fill="url(#ng-cobalt)"/>
    <rect x="11" y="2" width="7" height="7" rx="2" fill="currentColor" fill-opacity="0.82"/>
    <rect x="2" y="11" width="7" height="7" rx="2" fill="currentColor" fill-opacity="0.82"/>
    <rect x="11" y="11" width="7" height="7" rx="2" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="0.9"/>
  </svg>`,

  // --- Nucleo Glass Style Sidebar Icons ---
  glassAllGrid: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="3" width="8.5" height="8.5" rx="2.4" fill="url(#ng-cobalt)"/>
    <rect x="12.5" y="12.5" width="8.5" height="8.5" rx="2.4" fill="url(#ng-cobalt)" fill-opacity="0.72"/>
    <rect x="12.5" y="3" width="8.5" height="8.5" rx="2.4" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <rect x="3" y="12.5" width="8.5" height="8.5" rx="2.4" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <path d="M5 5.2h4.2" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.1" stroke-linecap="round"/>
  </svg>`,

  glassInbox: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4.5" y="4" width="15" height="10" rx="2.5" fill="url(#ng-amber)" fill-opacity="0.9"/>
    <path d="M3.2 12.2a1.6 1.6 0 0 1 1.6-1.6h3.8l1.4 2.4h4l1.4-2.4h3.8a1.6 1.6 0 0 1 1.6 1.6v5.4a2.4 2.4 0 0 1-2.4 2.4H5.6a2.4 2.4 0 0 1-2.4-2.4v-5.4Z" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <path d="M7.5 7.5h9" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,

  glassFolder: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3 7.2A2.2 2.2 0 0 1 5.2 5h4.3c.62 0 1.21.27 1.62.74L12.5 7.3h6.3A2.2 2.2 0 0 1 21 9.5v8.3a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 17.8V7.2Z" fill="url(#ng-slate)" fill-opacity="0.72"/>
    <rect x="2.6" y="9.2" width="18.8" height="11" rx="2.5" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <path d="M6.2 12.2h6.6" stroke="#FFFFFF" stroke-opacity="0.52" stroke-width="1.15" stroke-linecap="round"/>
  </svg>`,

  glassFolderActive: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3 7.2A2.2 2.2 0 0 1 5.2 5h4.3c.62 0 1.21.27 1.62.74L12.5 7.3h6.3A2.2 2.2 0 0 1 21 9.5v8.3a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 17.8V7.2Z" fill="url(#ng-cobalt)"/>
    <rect x="2.6" y="9.2" width="18.8" height="11" rx="2.5" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <path d="M6.2 12.2h6.6" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="1.15" stroke-linecap="round"/>
  </svg>`,

  glassSettings: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M10.3 3.4a1.8 1.8 0 0 1 3.4 0l.4 1.3c.5.15 1 .36 1.45.62l1.2-.65a1.8 1.8 0 0 1 2.4 2.4l-.65 1.2c.26.45.47.95.62 1.45l1.3.4a1.8 1.8 0 0 1 0 3.4l-1.3.4c-.15.5-.36 1-.62 1.45l.65 1.2a1.8 1.8 0 0 1-2.4 2.4l-1.2-.65c-.45.26-.95.47-1.45.62l-.4 1.3a1.8 1.8 0 0 1-3.4 0l-.4-1.3a7.1 7.1 0 0 1-1.45-.62l-1.2.65a1.8 1.8 0 0 1-2.4-2.4l.65-1.2a7.1 7.1 0 0 1-.62-1.45l-1.3-.4a1.8 1.8 0 0 1 0-3.4l1.3-.4c.15-.5.36-1 .62-1.45l-.65-1.2a1.8 1.8 0 0 1 2.4-2.4l1.2.65c.45-.26.95-.47 1.45-.62l.4-1.3Z" fill="url(#ng-neutral)" fill-opacity="0.88"/>
    <circle cx="12" cy="12" r="5.6" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" fill-opacity="0.82"/>
  </svg>`,

  // Semantic Nucleo Glass Folder Icons (for crisp recognition in collapsed rail)
  glassWork: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M8.5 6.5V5.2A1.7 1.7 0 0 1 10.2 3.5h3.6a1.7 1.7 0 0 1 1.7 1.7v1.3" stroke="url(#ng-work)" stroke-width="2" stroke-linecap="round"/>
    <rect x="4" y="6.2" width="16" height="12.6" rx="2.8" fill="url(#ng-work)" fill-opacity="0.92"/>
    <rect x="2.8" y="9.8" width="18.4" height="10.2" rx="2.6" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <rect x="10.2" y="12.2" width="3.6" height="2" rx="1" fill="#FFFFFF" fill-opacity="0.72"/>
  </svg>`,

  glassForum: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="6" y="4" width="15" height="11" rx="3" fill="url(#ng-cyan)" fill-opacity="0.88"/>
    <path d="M3 9.5a2.8 2.8 0 0 1 2.8-2.8h10.4A2.8 2.8 0 0 1 19 9.5v6.2a2.8 2.8 0 0 1-2.8 2.8H9.2L5.4 21v-2.5H5.8A2.8 2.8 0 0 1 3 15.7V9.5Z" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <path d="M7.2 11.4h7.2M7.2 14.4h4.6" stroke="#FFFFFF" stroke-opacity="0.68" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,

  glassVisual: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="14.5" cy="9.5" r="6" fill="url(#ng-rose)" fill-opacity="0.88"/>
    <rect x="3" y="8.5" width="14.5" height="11.5" rx="3" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <circle cx="7.4" cy="12.6" r="1.4" fill="#FFFFFF" fill-opacity="0.75"/>
    <path d="M5.5 17.5l3.5-3.2 2.4 2.1 2.2-1.8 2 2.9" stroke="#FFFFFF" stroke-opacity="0.68" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  glassGlobe: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.2" fill="url(#ng-emerald)" fill-opacity="0.86"/>
    <ellipse cx="12" cy="12" rx="4.2" ry="8.2" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <path d="M4.2 12h15.6" stroke="#FFFFFF" stroke-opacity="0.62" stroke-width="1.15" stroke-linecap="round"/>
  </svg>`,

  glassTools: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4" y="4" width="16" height="6.8" rx="2.4" fill="url(#ng-amber)" fill-opacity="0.88"/>
    <rect x="4" y="13.2" width="16" height="6.8" rx="2.4" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <circle cx="15" cy="7.4" r="1.6" fill="#FFFFFF" fill-opacity="0.85"/>
    <circle cx="9" cy="16.6" r="1.6" fill="#FFFFFF" fill-opacity="0.85"/>
  </svg>`,

  glassCode: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4.5" y="3.8" width="15" height="16.4" rx="3" fill="url(#ng-cobalt)" fill-opacity="0.86"/>
    <rect x="2.8" y="6.8" width="18.4" height="12.4" rx="2.8" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <path d="M9.4 10.6 7 13l2.4 2.4M14.6 10.6 17 13l-2.4 2.4" stroke="#FFFFFF" stroke-opacity="0.82" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  glassSpec: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="6" y="3.5" width="13.5" height="17" rx="2.6" fill="url(#ng-slate)" fill-opacity="0.82"/>
    <rect x="4.2" y="5.2" width="13.5" height="15.3" rx="2.6" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <path d="M7.5 10h6.8M7.5 13.2h6.8M7.5 16.4h4.2" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,

  glassAi: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4.5" y="4.5" width="15" height="15" rx="4.2" fill="url(#ng-violet)" fill-opacity="0.9"/>
    <circle cx="12" cy="12" r="5.6" fill="url(#ng-glass-pane)" stroke="url(#ng-glass-stroke)" stroke-width="1"/>
    <path d="M12 8.8l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3Z" fill="#FFFFFF" fill-opacity="0.88"/>
  </svg>`,

  // --- Tabler Icons (24x24, 1.75px stroke, round cap & join) ---

  // Tabler: chevrons-left / chevrons-right (mirrors right settings panel double-chevron icon)
  sidebarCollapse: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M11 7l-5 5l5 5"/>
    <path d="M17 7l-5 5l5 5"/>
  </svg>`,

  sidebarExpand: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 7l5 5l-5 5"/>
    <path d="M13 7l5 5l-5 5"/>
  </svg>`,

  // Tabler: chevrons-right (tuck right split pane away, visually distinct from left sidebar box icon)
  sidebarRightCollapse: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 7l5 5l-5 5"/>
    <path d="M13 7l5 5l-5 5"/>
  </svg>`,

  // Tabler: menu-2
  menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 6l16 0"/>
    <path d="M4 12l16 0"/>
    <path d="M4 18l16 0"/>
  </svg>`,

  // Tabler: chevron-right
  chevron: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M9 6l6 6l-6 6"/>
  </svg>`,

  // Tabler: search
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/>
    <path d="M21 21l-6 -6"/>
  </svg>`,

  // Tabler: settings
  settings: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"/>
    <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>
  </svg>`,

  // Tabler: refresh
  refresh: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/>
    <path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>
  </svg>`,

  // Tabler: grip-vertical (refined 6-dot drag handle with slightly fuller dots)
  gripVertical: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="9" cy="5.5" r="1.9"/>
    <circle cx="15" cy="5.5" r="1.9"/>
    <circle cx="9" cy="12" r="1.9"/>
    <circle cx="15" cy="12" r="1.9"/>
    <circle cx="9" cy="18.5" r="1.9"/>
    <circle cx="15" cy="18.5" r="1.9"/>
  </svg>`,

  // Tabler: eye
  eye: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/>
    <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"/>
  </svg>`,

  // Tabler: eye-off
  eyeOff: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/>
    <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"/>
    <path d="M3 3l18 18"/>
  </svg>`,

  // Tabler: copy
  copy: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z"/>
    <path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"/>
  </svg>`,

  // Tabler: folder-symlink
  move: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 21v-4a3 3 0 0 1 3 -3h5"/>
    <path d="M8 17l3 -3l-3 -3"/>
    <path d="M3 11v-5a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8"/>
  </svg>`,

  // Tabler: star
  star: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z"/>
  </svg>`,

  // Tabler: star-filled
  starFilled: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z"/>
  </svg>`,

  // Tabler: arrow-right
  arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M5 12l14 0"/>
    <path d="M13 18l6 -6"/>
    <path d="M13 6l6 6"/>
  </svg>`,

  // Tabler: arrow-up
  arrowUp: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 5l0 14"/>
    <path d="M18 11l-6 -6"/>
    <path d="M6 11l6 -6"/>
  </svg>`,

  // Tabler: external-link
  externalLink: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/>
    <path d="M11 13l9 -9"/>
    <path d="M15 4h5v5"/>
  </svg>`,

  // Tabler: app-window
  appWindow: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 5m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/>
    <path d="M6 8h.01"/>
    <path d="M9 8h.01"/>
  </svg>`,

  // Tabler: layout-columns
  splitView: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/>
    <path d="M12 4l0 16"/>
  </svg>`,

  // Tabler: spy (incognito)
  incognito: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 11h18"/>
    <path d="M5 11v-4a3 3 0 0 1 3 -3h8a3 3 0 0 1 3 3v4"/>
    <path d="M7 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/>
    <path d="M17 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/>
    <path d="M10 17h4"/>
  </svg>`,

  // Tabler: pencil
  edit: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/>
    <path d="M13.5 6.5l4 4"/>
  </svg>`,

  // Tabler: history
  history: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 8l0 4l2 2"/>
    <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/>
  </svg>`,

  // Tabler: trash
  trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 7l16 0"/>
    <path d="M10 11l0 6"/>
    <path d="M14 11l0 6"/>
    <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/>
    <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>
  </svg>`,

  // Tabler: plus
  plus: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 5l0 14"/>
    <path d="M5 12l14 0"/>
  </svg>`,

  // Tabler: layout-navbar (horizontal tabs layout)
  layoutTabs: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/>
    <path d="M4 9l16 0"/>
  </svg>`,

  // Tabler: layout-sidebar (left sidebar layout)
  layoutSidebar: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/>
    <path d="M9 4l0 16"/>
  </svg>`,

  // Tabler: check
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M5 12l5 5l10 -10"/>
  </svg>`,

  // Brand: X (Simple Icons official mark)
  brandX: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>`,

  // Brand: Bonjour! (official waving-hand mark extracted from bonjour.bio)
  brandBonjour: `<svg width="14" height="14" viewBox="0 0 21 22" fill="currentColor" aria-hidden="true">
    <g transform="translate(0 1.4955)">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M20.6338 13.533C20.0988 15.9435 18.775 17.7406 16.5992 18.8344C13.9476 20.1698 11.313 20.0008 8.80987 18.3914C8.24819 18.028 7.75398 17.5479 7.27326 17.0746C6.18532 15.9977 2.48465 12.3006 1.40177 11.217C0.848523 10.6676 0.560089 10.0387 0.701774 9.25433C0.829965 8.54939 1.25165 8.06591 1.91285 7.73965L1.69695 7.51988C1.53502 7.35421 1.37478 7.19362 1.21286 7.03471C0.907559 6.74057 0.664667 6.41092 0.56009 5.99168C0.28684 4.88103 0.897438 3.81264 1.99212 3.48806C2.02248 3.47961 2.05285 3.46947 2.08658 3.45764L2.14393 3.43904C2.03935 2.59717 2.23489 1.94158 2.85363 1.46239C3.54269 1.02548 4.2458 0.814078 5.20204 1.34964C5.25829 1.25098 5.3275 1.09084 5.38485 1.01139C5.51351 0.833138 5.6656 0.632819 5.82078 0.484056C6.53796 -0.130202 7.29733 -0.0395995 7.81763 0.109392C8.127 0.222141 8.45163 0.433548 8.67543 0.652945C9.56113 1.52121 10.4371 2.40078 11.313 3.28183C11.7043 3.67402 12.0939 4.0679 12.4869 4.4584C12.9255 4.89793 13.364 5.33746 13.8043 5.7753C13.8414 5.81249 13.8835 5.8463 13.9662 5.8632L13.9139 5.63498C13.8734 5.46255 13.8346 5.29182 13.7941 5.12108C13.7402 4.89793 13.6862 4.67479 13.6288 4.45333C13.5125 3.98507 13.3944 3.5168 13.3016 3.04347C13.0739 1.88379 13.8447 0.735941 14.9867 0.485748C16.1741 0.225413 17.3515 0.926966 17.6247 2.0951C18.0076 3.73487 18.4934 5.33746 19.1934 6.87073C19.3468 7.20376 19.5088 7.53341 19.6707 7.86305C19.8158 8.16058 19.9625 8.45641 20.1025 8.75732C20.4702 9.55185 20.7346 10.773 20.7823 11.2694C20.8571 12.0484 20.8571 12.527 20.6338 13.533ZM10.8255 6.81664C11.0161 7.00598 11.087 7.22912 11.006 7.49284C10.9335 7.73458 10.758 7.86812 10.5219 7.91207C10.279 7.95603 10.0867 7.85122 9.91805 7.68048C8.20433 5.96125 6.48893 4.24372 4.77353 2.52787C4.41763 2.17117 3.94704 2.16272 3.608 2.49913C3.27741 2.82708 3.29259 3.31394 3.6468 3.66725L8.79638 8.81142C9.09324 9.10725 9.12022 9.49099 8.86216 9.74964C8.60409 10.01 8.21614 9.99476 7.92265 9.70569C7.92265 9.70569 3.86945 5.66034 3.12729 4.9216C2.80006 4.59364 2.34971 4.57167 2.02586 4.85567C1.63959 5.19377 1.64466 5.70092 2.04272 6.09818C2.04272 6.09818 6.31014 10.3582 7.3576 11.4046C7.65109 11.6971 7.66627 12.0656 7.40651 12.326C7.14844 12.5863 6.77399 12.5778 6.48556 12.2972L3.29428 9.11233C3.03789 8.85706 2.74272 8.76916 2.40706 8.90271C1.86393 9.11571 1.74586 9.78007 2.17092 10.2095C2.64826 10.6896 3.12729 11.1663 3.60632 11.6447C3.86776 11.9033 4.12752 12.1637 4.38727 12.424C4.83763 12.8737 5.2863 13.3233 5.73497 13.7747C6.68966 14.7332 7.64434 15.6934 8.61252 16.6418C10.5168 18.5098 13.4905 18.9814 15.8688 17.8201C19.1866 16.2006 20.5056 12.2533 18.8122 8.96356C17.7461 6.89609 16.9298 4.74072 16.4322 2.46531C16.4001 2.31824 16.3276 2.16948 16.2365 2.04945C15.9633 1.686 15.4657 1.58119 15.0592 1.78067C14.6223 1.99367 14.4284 2.4501 14.5532 2.95894C14.9428 4.56322 15.3308 6.16749 15.717 7.77177C15.744 7.88503 15.7575 8.01351 15.7322 8.12508C15.6293 8.56123 15.0828 8.84354 14.624 8.37527C14.1467 7.88841 13.666 7.40831 13.1835 6.92652L13.1802 6.92314L12.6387 6.38218C11.0094 4.74917 9.37998 3.11616 7.7506 1.48483C7.37446 1.10785 6.91062 1.08418 6.57158 1.42059C6.23087 1.75869 6.24942 2.22865 6.6205 2.60056L10.8255 6.81664Z"/>
      <path d="M0.267854 15.8184C0.621537 15.5638 1.03175 15.7271 1.20713 16.1277C1.48537 16.753 1.85467 17.3141 2.32684 17.8093C2.9592 18.4735 3.70791 18.962 4.56793 19.278C4.82593 19.3727 4.9659 19.5687 4.98276 19.8392C4.99794 20.1028 4.87315 20.3039 4.64044 20.4239C4.44652 20.5253 4.24585 20.4966 4.04855 20.4172C2.23072 19.7056 0.912027 18.4634 0.0907975 16.6905C-0.026153 16.394 -0.0858296 16.073 0.267854 15.8184Z"/>
      <path d="M6.11294 17.8245C6.10113 17.5169 5.91564 17.3124 5.51599 17.1839C4.9359 16.9558 4.44181 16.6262 4.01686 16.1918C3.65262 15.8183 3.37775 15.389 3.16191 14.9158C3.02026 14.6048 2.70661 14.4747 2.38958 14.5761C2.10123 14.6707 1.92248 14.9682 1.9815 15.2792C2.00342 15.3873 2.05401 15.4921 2.10291 15.5935C2.76731 16.9575 3.80776 17.9039 5.23943 18.4093C5.69305 18.5681 6.1298 18.2724 6.11294 17.8245Z"/>
    </g>
  </svg>`,

  // Brand: GitHub (Simple Icons official Invertocat mark)
  brandGithub: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>`,

  // Tabler: x
  close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 6l-12 12"/>
    <path d="M6 6l12 12"/>
  </svg>`,

  // Crisp vector keyboard modifier glyphs (Tabler / Apple HIG geometry)
  keyCommand: `<svg class="kbd-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 9a2 2 0 1 1 2 -2v10a2 2 0 1 1 -2 -2h10a2 2 0 1 1 -2 2v-10a2 2 0 1 1 2 2h-10"/>
  </svg>`,

  keyOption: `<svg class="kbd-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 6h5.5l6.5 12h6"/>
    <path d="M14.5 6h6.5"/>
  </svg>`,

  keyShift: `<svg class="kbd-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 4.5l7.5 8h-4.5v7h-6v-7h-4.5z"/>
  </svg>`,

  keyControl: `<svg class="kbd-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M6 15l6 -6l6 6"/>
  </svg>`
};

// Render any shortcut label (e.g. "⌘K", "⌥⇧F", "Alt+Shift+F", "Ctrl+T") as sculpted individual keycaps with crisp SVG modifiers
export function renderShortcutKeycapsHtml(label, extraClass = '') {
  const raw = String(label || '').trim();
  const cls = extraClass ? `kbd-group ${extraClass}` : 'kbd-group';
  if (!raw || raw === '未设置') {
    return `<span class="${cls}"><kbd class="kbd-cap is-muted">未设置</kbd></span>`;
  }

  const tokens = [];
  if (raw.includes('+')) {
    for (const part of raw.split('+')) {
      const p = part.trim();
      if (p) tokens.push(p);
    }
  } else {
    let i = 0;
    while (i < raw.length) {
      const ch = raw[i];
      if (ch === '⌘' || ch === '⌥' || ch === '⇧' || ch === '⌃') {
        tokens.push(ch);
        i += 1;
      } else {
        const rest = raw.slice(i).trim();
        if (rest) tokens.push(rest);
        break;
      }
    }
  }

  const glyphMap = {
    '⌘': ICONS.keyCommand,
    'cmd': ICONS.keyCommand,
    'command': ICONS.keyCommand,
    'meta': ICONS.keyCommand,
    '⌥': ICONS.keyOption,
    'opt': ICONS.keyOption,
    'option': ICONS.keyOption,
    '⇧': ICONS.keyShift,
    'shift': ICONS.keyShift,
    '⌃': ICONS.keyControl
  };

  const escapeText = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const caps = tokens
    .map((tok) => {
      const svg = glyphMap[tok.toLowerCase()] || glyphMap[tok];
      if (svg) {
        return `<kbd class="kbd-cap is-icon">${svg}</kbd>`;
      }
      const display = tok.length === 1 ? tok.toUpperCase() : tok;
      return `<kbd class="kbd-cap">${escapeText(display)}</kbd>`;
    })
    .join('');

  return `<span class="${cls}" aria-label="${escapeText(raw)}">${caps}</span>`;
}
