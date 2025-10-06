import { companyConfig } from '@/config/company';

// Helper function to convert hex to HSL
const hexToHsl = (hex: string): string => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: h = 0;
    }
    h /= 6;
  }

  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
};

export const applyThemeColors = () => {
  const root = document.documentElement;
  const { theme } = companyConfig;
  
  // Convert hex colors to HSL and apply to CSS custom properties
  root.style.setProperty('--primary', hexToHsl(theme.colors.primary));
  root.style.setProperty('--primary-hover', hexToHsl(theme.colors.primaryHover));
  root.style.setProperty('--accent', hexToHsl(theme.colors.accent));
  
  // Button specific colors
  root.style.setProperty('--btn-primary-bg', hexToHsl(theme.buttons.primary.background));
  root.style.setProperty('--btn-primary-hover', hexToHsl(theme.buttons.primary.hover));
  root.style.setProperty('--btn-primary-text', hexToHsl(theme.buttons.primary.text));
};

export const applySEOConfig = () => {
  const { seo } = companyConfig;
  
  // Update document title
  document.title = seo.title;
  
  // Update meta description
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', seo.description);
  }
  
  // Update Open Graph title
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', seo.title);
  }
  
  // Update Open Graph description
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) {
    ogDescription.setAttribute('content', seo.description);
  }
  
  // Update Twitter title
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) {
    twitterTitle.setAttribute('content', seo.title);
  }
  
  // Update Twitter description
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) {
    twitterDescription.setAttribute('content', seo.description);
  }
};

export default applyThemeColors;
