/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import './tokens.js';
/**
 * @license
 * matecha 3.8.0 — Material 3 Expressive web components
 * API-compatible with @material/web v2.5.0 (all.js): same tag names, attributes, properties, methods, events,
 * slots, parts and --md-sys-* / --md-<component>-* tokens. From-scratch, dependency-free implementation.
 * Visual design & motion come from the MateUI HTML (spring motion, shape morphing on press, 52x32 pill switch,
 * detached-handle slider, wavy progress, ...).  Drop-in:  import './matecha-3.8.0-all.js'
 *
 * Sections
 *  00 Core (tokens, MateElement)        01 Ripple · FocusRing · Elevation · Icon · Divider
 *  02 Buttons (sizes XS–XL) · IconButtons · FAB        03 Checkbox · Radio · Switch · Slider (thin, px, thick, vertical, wavy, centered, icon)
 *  04 Progress (linear / circular, wavy) 05 Chips (assist/filter/input/suggestion, chip-set)
 *  06 Tabs (primary/secondary)          07 List · List item (swipe actions) · Item
 *  08 Fields · Text fields (Expressive shapes) · Select · Search bar (sizes)
 *  09 Menu · Menu item · Sub-menu       10 Dialog (+ fullscreen, stacked actions)
 *  11 Expressive additions: connected button group, split button (XS–XL), segmented buttons (expressive + outlined), FAB menu,
 *     navigation bar (+ horizontal wide), navigation drawer, top app bar (small / center / medium / large / search, subtitle),
 *     snackbar, tooltip, card (swipe actions), badge, avatar, loading indicator (Material timing), toolbar (distribute, toolbar FAB), swipe item
 *  12 Switch bar   13 Top popup   14 Pull to refresh   15 Search view   16 Navigation rail
 *  17 Toggle button   18 Bottom app bar   19 Bottom sheet   20 Carousel   21 Text field group
 *  22 FAB toolbar   23 Time picker   24 Date picker
 *  Global: window.MateCha  (HCT dynamic colour: setSeed / setDark / setVariant / applyTheme / resetTheme / toast)
 *          window.MateChaComponents (tag registry)
 */
declare const css: (strings: any, ...vals: any[]) => any;
declare const copyAria: (host: any, inner: any) => void;
declare const BASE_CSS = ":host{box-sizing:border-box}:host([hidden]){display:none!important}*,*::before,*::after{box-sizing:border-box}";
/** Minimal reactive base. Subclasses declare `static props`, `static styles`, `build()` (once) and `update()` (on change). */
declare class MateElement extends HTMLElement {
    build?(): void;
    update?(): void;
    _holdT: ReturnType<typeof setTimeout>;
    _holdTouch: boolean;
    _internals: ElementInternals;
    _reflecting: string | null;
    _reflect: Set<string>;
    _q: boolean;
    _built: boolean;
    _p: Record<string, any>;
    _info: any;
    static props: Record<string, any>;
    static styles: any;
    static formAssociated: boolean;
    static delegatesFocus: boolean;
    static get observedAttributes(): string[];
    static _prep(C: any): any;
    constructor();
    _setProp(n: any, raw: any, fromAttr: any): void;
    attributeChangedCallback(name: any, old: any, val: any): void;
    _schedule(): void;
    _doUpdate(): void;
    connectedCallback(): void;
    requestUpdate(): void;
    $(sel: string): any;
    $$(sel: string): any[];
    emit(name: any, init: any): Event;
    redispatch(e: any): Event;
    /** Expressive press morph (HTML `.is-hold`): shape swaps for the pointer-down duration (+70ms). */
    bindHold(target: any, cls?: string): void;
}
declare const defineElement: (name: any, C: any) => void;
declare const MOTION = ".32s cubic-bezier(.2,0,0,1)";
export { BASE_CSS, MOTION, MateElement, copyAria, css, defineElement };
