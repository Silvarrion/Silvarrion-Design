/* Silvarrion Design System – generiert aus src/tokens.json, nicht von Hand ändern */
export const themes = {
  "central": {
    "primary": "#B8DE6F",
    "primarySoft": "#1F2613",
    "onPrimary": "#0A0C10",
    "secondary": "#1F242D",
    "onSecondary": "#F2F5F1",
    "tertiary": "#7DD3FC",
    "neutral": "#9AA3B2",
    "surface": "#161A21",
    "surfaceRaised": "#1F242D",
    "surfaceBar": "#12151B",
    "onSurface": "#F2F5F1",
    "onSurfaceMuted": "#9AA3B2",
    "onSurfaceDim": "#6B7280",
    "background": "#0E1014",
    "border": "#2A313C",
    "borderStrong": "#3A4250",
    "focus": "#B8DE6F",
    "error": "#FF6B6B",
    "primaryHalo": "rgba(184, 222, 111, 0.18)",
    "primaryGlow": "rgba(184, 222, 111, 0.25)",
    "primaryGhost": "rgba(184, 222, 111, 0.08)",
    "tertiaryGhost": "rgba(125, 211, 252, 0.12)",
    "scrim": "rgba(0, 0, 0, 0.45)",
    "qrInk": "#000000",
    "qrPaper": "#FFFFFF",
    "cardBandDefault": "#22D3EE",
    "statusActive": "#34D399",
    "statusPassive": "#38BDF8",
    "statusHonorary": "#FACC15",
    "statusPending": "#FB923C",
    "statusCancelled": "#FF6B6B",
    "cardSurface": "#161A21",
    "cardHairline": "#2A313C",
    "cardInk": "#E8ECF2",
    "cardSub": "#AAB3C2",
    "cardMuted": "#8A94A6",
    "cardPhoto": "#1E232C"
  },
  "hub": {
    "primary": "#EDEDED",
    "primarySoft": "#2F2F2F",
    "onPrimary": "#121212",
    "secondary": "#262626",
    "onSecondary": "#EDEDED",
    "tertiary": "#8AB8FF",
    "neutral": "#949494",
    "surface": "#1B1B1B",
    "surfaceRaised": "#262626",
    "surfaceBar": "#1B1B1B",
    "onSurface": "#EDEDED",
    "onSurfaceMuted": "#949494",
    "onSurfaceDim": "#5E5E5E",
    "background": "#121212",
    "border": "#2C2C2C",
    "borderStrong": "#3A3A3A",
    "focus": "#EDEDED",
    "error": "#E5484D",
    "primaryHalo": "rgba(237, 237, 237, 0.55)",
    "primaryGlow": "rgba(237, 237, 237, 0.12)",
    "primaryGhost": "rgba(237, 237, 237, 0.06)",
    "tertiaryGhost": "rgba(47, 127, 240, 0.18)",
    "scrim": "rgba(0, 0, 0, 0.45)",
    "qrInk": "#000000",
    "qrPaper": "#FFFFFF",
    "cardBandDefault": "#22D3EE",
    "statusActive": "#34D399",
    "statusPassive": "#38BDF8",
    "statusHonorary": "#FACC15",
    "statusPending": "#FB923C",
    "statusCancelled": "#FF6B6B",
    "cardSurface": "#161A21",
    "cardHairline": "#2A313C",
    "cardInk": "#E8ECF2",
    "cardSub": "#AAB3C2",
    "cardMuted": "#8A94A6",
    "cardPhoto": "#1E232C"
  },
  "silvarrion": {
    "primary": "#00D9F5",
    "primarySoft": "#00252A",
    "onPrimary": "#07070D",
    "secondary": "#111120",
    "onSecondary": "#EEEEF8",
    "tertiary": "#F5A623",
    "neutral": "#8A8AB4",
    "surface": "#0C0C18",
    "surfaceRaised": "#111120",
    "surfaceBar": "#181830",
    "onSurface": "#EEEEF8",
    "onSurfaceMuted": "#8A8AB4",
    "onSurfaceDim": "#36364E",
    "background": "#07070D",
    "border": "#1A1A2A",
    "borderStrong": "#36364E",
    "focus": "#00D9F5",
    "error": "#FF6B6B",
    "primaryHalo": "rgba(0, 217, 245, 0.18)",
    "primaryGlow": "rgba(0, 217, 245, 0.25)",
    "primaryGhost": "rgba(0, 217, 245, 0.08)",
    "tertiaryGhost": "rgba(245, 166, 35, 0.1)",
    "scrim": "rgba(0, 0, 0, 0.45)",
    "qrInk": "#000000",
    "qrPaper": "#FFFFFF",
    "cardBandDefault": "#22D3EE",
    "statusActive": "#34D399",
    "statusPassive": "#38BDF8",
    "statusHonorary": "#FACC15",
    "statusPending": "#FB923C",
    "statusCancelled": "#FF6B6B",
    "cardSurface": "#161A21",
    "cardHairline": "#2A313C",
    "cardInk": "#E8ECF2",
    "cardSub": "#AAB3C2",
    "cardMuted": "#8A94A6",
    "cardPhoto": "#1E232C"
  }
} as const;

export const radius = {
  "none": 0,
  "sm": 6,
  "md": 10,
  "lg": 14,
  "xl": 22,
  "full": 999
} as const;

export const spacing = {
  "1": 4,
  "2": 8,
  "3": 12,
  "4": 16,
  "5": 24,
  "6": 32,
  "7": 44,
  "8": 56,
  "9": 72,
  "10": 96,
  "gutter": 24,
  "container": 1200,
  "rail": 76,
  "rowHeight": 48,
  "cardBand": 52
} as const;

export const control = {
  "sm": 38,
  "md": 48,
  "lg": 56,
  "compact": 34,
  "minTouch": 44
} as const;

export const icon = {
  "sm": 16,
  "md": 18,
  "lg": 20,
  "wellSm": 32,
  "wellMd": 44,
  "stroke": 1.75
} as const;

export const border = {
  "hairline": 1,
  "ring": 2,
  "heavy": 4
} as const;

export const motion = {
  "easing": {
    "kinetic": [
      0.23,
      1,
      0.32,
      1
    ],
    "snap": [
      0.4,
      0,
      0.2,
      1
    ]
  },
  "duration": {
    "quick": 200,
    "work": 200,
    "base": 400,
    "slow": 600,
    "sweep": 800
  }
} as const;

export const typography = {
  "displayLg": {
    "family": "display",
    "fontSize": 56,
    "lineHeight": 62,
    "letterSpacing": -1.12,
    "fontWeight": "700"
  },
  "displayMd": {
    "family": "display",
    "fontSize": 40,
    "lineHeight": 44,
    "letterSpacing": -0.8,
    "fontWeight": "600"
  },
  "displaySm": {
    "family": "display",
    "fontSize": 28,
    "lineHeight": 31,
    "letterSpacing": -0.56,
    "fontWeight": "600"
  },
  "headlineLg": {
    "family": "display",
    "fontSize": 22,
    "lineHeight": 29,
    "letterSpacing": -0.44,
    "fontWeight": "600"
  },
  "headlineMd": {
    "family": "display",
    "fontSize": 18,
    "lineHeight": 23,
    "letterSpacing": -0.36,
    "fontWeight": "600"
  },
  "bodyMd": {
    "family": "sans",
    "fontSize": 16,
    "lineHeight": 24,
    "letterSpacing": 0,
    "fontWeight": "400"
  },
  "bodySm": {
    "family": "sans",
    "fontSize": 14,
    "lineHeight": 21,
    "letterSpacing": 0,
    "fontWeight": "400"
  },
  "button": {
    "family": "sans",
    "fontSize": 16,
    "lineHeight": 19,
    "letterSpacing": 0,
    "fontWeight": "600"
  },
  "labelSm": {
    "family": "sans",
    "fontSize": 12,
    "lineHeight": 14,
    "letterSpacing": 1.44,
    "fontWeight": "600"
  },
  "monoMd": {
    "family": "mono",
    "fontSize": 18,
    "lineHeight": 25,
    "letterSpacing": 0,
    "fontWeight": "600"
  },
  "monoSm": {
    "family": "mono",
    "fontSize": 14,
    "lineHeight": 20,
    "letterSpacing": 0,
    "fontWeight": "500"
  },
  "codeDigit": {
    "family": "mono",
    "fontSize": 22,
    "lineHeight": 22,
    "letterSpacing": 0,
    "fontWeight": "600"
  }
} as const;

export type ThemeName = keyof typeof themes;
export type ColorName = keyof (typeof themes)[ThemeName];
export type Theme = (typeof themes)[ThemeName];
