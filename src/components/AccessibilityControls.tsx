import React from 'react';
import { Type, Wifi, Globe } from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import type {
  AccessibilitySettings,
  FontSizeSetting,
  LanguageCode,
} from '../types/learning';

interface AccessibilityControlsProps {
  settings: AccessibilitySettings;
  onChange: (next: AccessibilitySettings) => void;
}

export const AccessibilityControls: React.FC<AccessibilityControlsProps> = ({
  settings,
  onChange,
}) => {
  const t = UI_STRINGS[settings.language];

  const cycleFontSize = () => {
    const order: FontSizeSetting[] = ['normal', 'large', 'xlarge'];
    const next = order[(order.indexOf(settings.fontSize) + 1) % order.length];
    onChange({ ...settings, fontSize: next });
  };

  const toggleLanguage = () => {
    const next: LanguageCode = settings.language === 'en' ? 'es' : 'en';
    onChange({ ...settings, language: next });
  };

  return (
    <div
      role="region"
      aria-label="Accessibility preferences"
      className="flex flex-wrap items-center gap-2 text-xs"
    >
      <button
        type="button"
        onClick={cycleFontSize}
        aria-label={`${t.a11yFontSize}: ${settings.fontSize}`}
        className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D0C3] bg-[#FFFEFA] px-2.5 py-1.5 font-medium text-[#20242C] transition-colors hover:border-[#873D48]"
      >
        <Type className="h-3.5 w-3.5 text-[#873D48]" />
        <span>
          {t.a11yFontSize}:{' '}
          {settings.fontSize === 'normal'
            ? '100%'
            : settings.fontSize === 'large'
              ? '112%'
              : '125%'}
        </span>
      </button>

      <button
        type="button"
        aria-pressed={settings.lowBandwidth}
        onClick={() =>
          onChange({ ...settings, lowBandwidth: !settings.lowBandwidth })
        }
        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-medium transition-colors ${
          settings.lowBandwidth
            ? 'border-[#873D48] bg-[#873D48]/10 text-[#873D48]'
            : 'border-[#D8D0C3] bg-[#FFFEFA] text-[#20242C] hover:border-[#873D48]'
        }`}
      >
        <Wifi className="h-3.5 w-3.5" />
        <span>{t.a11yLowBandwidth}</span>
      </button>

      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={`${t.a11yLanguage}: ${settings.language.toUpperCase()}`}
        className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D0C3] bg-[#FFFEFA] px-2.5 py-1.5 font-medium text-[#20242C] transition-colors hover:border-[#873D48]"
      >
        <Globe className="h-3.5 w-3.5 text-[#873D48]" />
        <span>{settings.language.toUpperCase()}</span>
      </button>
    </div>
  );
};
