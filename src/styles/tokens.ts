export const THEME_TOKENS = {
  colors: {
    navy: '#071B2B',
    navyBrand: '#0E2240',
    navyDeep: '#04111D',
    navyHover: '#12315A',
    goldBrand: '#B58D3D',
    goldAccessible: '#87631D',
    champagne: '#E6C486',
    gold: '#D5BD9C',
    goldSoft: '#F2DFC1',
    paper: '#F7F4ED',
    ivory: '#FAF8F4',
    sand: '#EFEAE0',
    ink: '#132633',
    inkMuted: '#52606A',
    obsidian: '#07111A',
    charcoal: '#13202B',
    border: '#D9D5CA',
    borderStrong: '#BFC4BE',
  },
  radii: {
    button: 'rounded-full',
    media: 'rounded-2xl',
    mediaLg: 'rounded-2xl md:rounded-[28px]',
    card: 'rounded-2xl',
    input: 'rounded-xl',
  },
} as const;

/* Borderless Luxury Glass & Navy/Gold/Obsidian Pill Buttons */
export const BTN = {
  primary:
    'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--pa-navy)] hover:bg-[var(--pa-navy-hover)] text-white shadow-[0_10px_26px_rgba(7,27,43,0.28)] font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0',
  ivory:
    'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--pa-ivory)]/92 hover:bg-white text-[var(--pa-navy)] backdrop-blur-xl shadow-[0_10px_28px_rgba(4,17,29,0.22)] font-bold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0',
  navyOnIvory:
    'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--pa-ivory)]/94 hover:bg-white text-[var(--pa-navy-brand)] backdrop-blur-xl shadow-[0_10px_28px_rgba(4,17,29,0.25)] font-bold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0',
  gold:
    'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--pa-champagne)] hover:bg-[var(--pa-gold-soft)] text-[var(--pa-navy)] shadow-[0_8px_24px_rgba(7,27,43,0.22)] font-bold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0',
  ghostDark:
    'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--pa-obsidian)]/65 hover:bg-[var(--pa-navy)]/85 text-[var(--pa-gold-soft)] backdrop-blur-xl shadow-[0_8px_24px_rgba(4,17,29,0.28)] font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0',
  outlineDark:
    'inline-flex items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/22 text-[var(--pa-gold-soft)] backdrop-blur-md font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0',
  outlineLight:
    'inline-flex items-center justify-center gap-2 rounded-full text-[var(--pa-ink)] bg-[var(--pa-sand)]/85 hover:bg-white shadow-[0_4px_14px_rgba(7,27,43,0.06)] hover:text-[var(--pa-navy)] font-semibold transition-all duration-200 whitespace-nowrap shrink-0',
  outlineNavy:
    'inline-flex items-center justify-center gap-2 rounded-full text-[var(--pa-navy)] bg-[var(--pa-navy)]/8 hover:bg-[var(--pa-navy)] hover:text-white font-semibold transition-all duration-200 whitespace-nowrap shrink-0',
  dark:
    'inline-flex items-center justify-center gap-2 rounded-full bg-[var(--pa-obsidian)] hover:bg-[var(--pa-navy)] text-white shadow-[0_8px_20px_rgba(7,17,26,0.24)] transition-all duration-200 hover:-translate-y-0.5 font-semibold whitespace-nowrap shrink-0',
} as const;
