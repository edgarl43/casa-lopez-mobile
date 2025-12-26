// ═══════════════════════════════════════════════════════════════════════
// CASA LOPEZ LUXURY BRAND COLORS
// ═══════════════════════════════════════════════════════════════════════

export const COLORS = {
  // Primary
  CHAMPAGNE_GOLD: '#C9A961',    // Primary brand, CTAs, active states
  DEEP_CHARCOAL: '#1A1A1A',     // Primary text, headers
  WARM_CREAM: '#FDFBF7',        // Main background (NOT pure white)
  PURE_WHITE: '#FFFFFF',        // Cards, elevated surfaces
  
  // Secondary
  ROSE_GOLD: '#B76E79',         // Accent highlights
  SOFT_TAUPE: '#8B8680',        // Secondary text
  LIGHT_GRAY: '#E8E6E1',        // Borders, dividers
  MEDIUM_GRAY: '#6B7280',       // Tertiary text, icons
  
  // Status
  SUCCESS_GREEN: '#2C5F4F',     // Success states
  ERROR_RED: '#DC2626',         // Errors
};

// ═══════════════════════════════════════════════════════════════════════
// SPACING SYSTEM (Base unit: 4px)
// ═══════════════════════════════════════════════════════════════════════

export const SPACING = {
  XXS: 4,
  XS: 8,
  SM: 12,
  MD: 16,
  LG: 24,
  XL: 32,
  XXL: 48,
};

// ═══════════════════════════════════════════════════════════════════════
// TYPOGRAPHY
// ═══════════════════════════════════════════════════════════════════════

export const TYPOGRAPHY = {
  H1: { fontSize: 32, fontWeight: '700' as const },
  H2: { fontSize: 24, fontWeight: '600' as const },
  H3: { fontSize: 20, fontWeight: '500' as const },
  BODY_LARGE: { fontSize: 17, fontWeight: '400' as const },
  BODY: { fontSize: 16, fontWeight: '400' as const },
  BODY_SMALL: { fontSize: 14, fontWeight: '400' as const },
  LABEL: { fontSize: 14, fontWeight: '500' as const },
  CAPTION: { fontSize: 12, fontWeight: '400' as const },
  PRICE: { fontSize: 26, fontWeight: '700' as const, fontFamily: 'Georgia' },
  PRICE_LARGE: { fontSize: 32, fontWeight: '700' as const, fontFamily: 'Georgia' },
};
