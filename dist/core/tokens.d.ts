/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
export declare function injectTokens(): void;
declare const MateCha: {
    version: string;
    schemeFromSeed: (seedHex: any, isDark: any, variant?: string) => {
        hct: {
            hue: number;
            chroma: number;
            tone: number;
        };
        effectiveChroma: number;
        tokens: {
            '--mate-bg-outer': string;
            '--mate-surface-bg': string;
            '--mate-surface-card': string;
            '--mate-surface-container': string;
            '--mate-surface-container-high': string;
            '--mate-surface-nav': string;
            '--mate-primary': string;
            '--mate-on-primary': string;
            '--mate-primary-container': string;
            '--mate-on-primary-container': string;
            '--mate-secondary-container': string;
            '--mate-tertiary-pink': string;
            '--mate-on-tertiary-pink': string;
            '--mate-floating-purple': string;
            '--mate-on-floating-purple': string;
            '--mate-text-primary': string;
            '--mate-text-secondary': string;
            '--mate-text-muted': string;
            '--mate-outline': string;
            '--mate-outline-variant': string;
            '--mate-switch-track-off': string;
            '--mate-switch-thumb-off': string;
            '--mate-dialog-bg': string;
            '--mate-snackbar-bg': string;
            '--mate-snackbar-text': string;
            '--mate-seg-active-bg': string;
            '--mate-seg-active-text': string;
        };
        sys: {
            '--md-sys-color-secondary': any;
            '--md-sys-color-on-secondary': any;
            '--md-sys-color-on-secondary-container': any;
            '--md-sys-color-tertiary': any;
            '--md-sys-color-on-tertiary': any;
            '--md-sys-color-inverse-primary': any;
            '--md-sys-color-surface-variant': any;
            '--md-sys-color-surface-dim': any;
            '--md-sys-color-surface-bright': any;
            '--md-sys-color-surface-container-low': any;
            '--md-sys-color-surface-container-highest': any;
        };
    };
    hctToHex: (hue: any, chroma: any, tone: any) => string;
    rgbToHct: (r: any, g: any, b: any) => {
        hue: number;
        chroma: number;
        tone: number;
    };
    hexToRgb: (hex: any) => {
        r: number;
        g: number;
        b: number;
    };
    rgbToHex: (r: any, g: any, b: any) => string;
    readonly state: {
        dark: any;
        seed: string;
        variant: string;
        custom: boolean;
    };
    applyTheme(o?: {}): {
        dark: any;
        seed: string;
        variant: string;
        custom: boolean;
    };
    setSeed(hex: any, variant: any): {
        dark: any;
        seed: string;
        variant: string;
        custom: boolean;
    };
    setVariant(v: any): {
        dark: any;
        seed: string;
        variant: string;
        custom: boolean;
    };
    setDark(d: any): {
        dark: any;
        seed: string;
        variant: string;
        custom: boolean;
    };
    toggleDark(): {
        dark: any;
        seed: string;
        variant: string;
        custom: boolean;
    };
    /** Remove everything MateCha wrote on <html>, restoring the built-in palette (or the page's own tokens). */
    resetTheme(): void;
    toast(message: any, o?: {}): any;
};
export { MateCha };
