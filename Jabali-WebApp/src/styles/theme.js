export const themeConfig = {
  light: {
    name: 'light',
    colors: {
      primary: '#5B72B5',        // Calm periwinkle-slate (balanced, non-glaring)
      primaryLight: '#D6DEF5',
      primaryDark: '#465A99',
      primaryAlpha: 'rgba(91, 114, 181, 0.12)',
      secondary: '#499B90',      // Soothing sage-teal
      secondaryLight: '#CCE9E4',
      secondaryDark: '#367D73',
      secondaryAlpha: 'rgba(73, 155, 144, 0.12)',
      accent: '#DC9B48',
      background: '#F3F1EB',     // Glare-reducing warm linen
      bg: '#F3F1EB',
      bgSecondary: '#E9E6DE',
      surface: '#FCFBF8',        // Soft warm porcelain (avoids stark white glare)
      surfaceElevated: '#F7F5EF',
      sidebarBg: '#29304D',
      text: '#262C42',           // Soft deep navy-charcoal
      textSecondary: '#5A627A',
      textMuted: '#858CA3',
      border: '#DDD9CE',
      borderLight: '#E8E5DC',
      error: '#C76B68',          // Muted terracotta coral
      success: '#59986D',        // Calm moss green
      successDark: '#3E7A51',
      warning: '#DC9B48',
      info: '#5B8FC4',
      pink: '#C47593',
      teal: '#499B90',
      red: '#C76B68',
      blue: '#5B8FC4',
      green: '#59986D',
      yellow: '#C99342',
      purple: '#7F72B8',
      indigo: '#5B72B5',
    },
    typography: {
      fontFamily: '"Nunito", "Poppins", "Inter", sans-serif',
    },
    spacing: {
      small: '8px',
      medium: '16px',
      large: '24px',
    },
    borderRadius: '16px',
  },
  dark: {
    name: 'dark',
    colors: {
      primary: '#6A81C6',        // Balanced twilight periwinkle (readable & gentle)
      primaryLight: '#36426E',
      primaryDark: '#A3B4EC',    // Light periwinkle for dark-mode badges & active labels
      primaryAlpha: 'rgba(106, 129, 198, 0.16)',
      secondary: '#4E9F94',      // Calm muted seafoam-teal
      secondaryLight: '#20423E',
      secondaryDark: '#8FD3CA',
      secondaryAlpha: 'rgba(78, 159, 148, 0.14)',
      accent: '#E0A65B',
      background: '#171B2A',     // Comfortable twilight slate-navy
      bg: '#171B2A',
      bgSecondary: '#121522',
      surface: '#20253A',        // Cohesive elevated slate-indigo
      surfaceElevated: '#272D46',
      sidebarBg: '#121523',
      text: '#E3E7F4',           // Soft moonlit off-white (no harsh glare)
      textSecondary: '#9DA7C4',
      textMuted: '#6E7794',
      border: '#2F3652',
      borderLight: '#272D45',
      error: '#DF8B87',          // Soft muted rose-coral
      success: '#76B58A',
      successDark: '#98D0AA',
      warning: '#E0A65B',
      info: '#7EB0E0',
      pink: '#C9829E',
      teal: '#4E9F94',
      red: '#CE7B78',
      blue: '#6598CC',
      green: '#64A378',
      yellow: '#CFA054',
      purple: '#8A7EC4',
      indigo: '#6A81C6',
    },
    typography: {
      fontFamily: '"Nunito", "Poppins", "Inter", sans-serif',
    },
    spacing: {
      small: '8px',
      medium: '16px',
      large: '24px',
    },
    borderRadius: '16px',
  },
};
