/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
declare const _controlOf: (el: any) => any;
declare let _kbModality: boolean;
declare const btnVars: (n: any, o: any) => any;
declare const DIS12 = "color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)";
declare const _ticker: {
    phase: number;
    now: number;
    add(f: any): void;
    del(f: any): void;
};
declare const _reduceMotion: () => boolean;
declare const CLOSE_SVG = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z\"/></svg>";
declare const SWIPE_CSS = "\n.sw{position:relative;touch-action:pan-y}\n.swa{position:absolute;inset-block:0;inset-inline-end:0;display:flex;align-items:center;gap:6px;padding-inline:8px 2px;z-index:1}\n.swa ::slotted(*){transform:scale(.6);opacity:0;transition:transform .38s var(--mate-spring-fast),opacity .25s ease;transition-delay:var(--_d,0s)}\n.swa ::slotted([data-open]){transform:none;opacity:1}\n.swx{position:relative;z-index:2;transform:translateX(var(--_x,0px))}\n.swx.drag{transition:none!important}\n@media(prefers-reduced-motion:reduce){.swa ::slotted(*){transition:none}}";
declare class _SwipeCtl {
    swallow: any;
    d: any;
    x: any;
    open: any;
    can: any;
    tap: any;
    cb: any;
    act: any;
    main: any;
    h: any;
    constructor(host: any, o: any);
    rtl(): boolean;
    w(): any;
    set(x: any): void;
    apply(open: any): void;
    setOpen(v: any, user: any): void;
}
declare const _swipeActions: (slot: any, open: any) => any;
declare const ITEM_LAYOUT = "\n.row{position:relative;display:flex;align-items:center;gap:var(--md-list-item-gap,14px);min-height:var(--md-list-item-row-min,var(--md-list-item-one-line-container-height,56px));box-sizing:border-box;width:100%}\n.body{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:2px;text-align:start}\n.overline{display:none;font:500 11px/16px var(--md-ref-typeface-plain,Inter,sans-serif);letter-spacing:.5px;text-transform:uppercase;color:var(--md-sys-color-on-surface-variant)}\n.headline{font:500 15px/20px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-list-item-label-text-color,var(--md-sys-color-on-surface));overflow:hidden;text-overflow:ellipsis}\n.support{font:400 13px/18px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-list-item-supporting-text-color,var(--md-sys-color-on-surface-variant))}\n.trail-support{font:500 12px/16px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-list-item-trailing-supporting-text-color,var(--md-sys-color-on-surface-variant));flex:none}\n.start,.end{display:flex;align-items:center;flex:none;gap:10px;color:var(--md-list-item-leading-icon-color,var(--md-sys-color-on-surface-variant))}\n.end{color:var(--md-list-item-trailing-icon-color,var(--md-sys-color-on-surface-variant))}\n.start ::slotted([slot=start]){display:flex;align-items:center;justify-content:center}\n.start ::slotted(md-icon),.end ::slotted(md-icon){--md-icon-size:24px}\n.start ::slotted(img),.start ::slotted([slot=start][class~=avatar]){width:40px;height:40px;border-radius:50%;object-fit:cover}\n.start:not(.has),.end:not(.has),.overline:not(.has),.support:not(.has),.trail-support:not(.has){display:none}\n.overline.has{display:block}";
declare const _supportsPopover: boolean;
declare const _textOf: (el: any) => any;
declare const ARROW_SVG = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 10l5 5 5-5z\"/></svg>";
declare const _placeAround: (s: any, A: any, placement?: string, gap?: number) => string;
declare const _onTopLayer: (s: any, on: any) => void;
declare const _resolveFor: (el: any) => any;
declare const _SV_BACK = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z\"/></svg>";
declare const _SV_SEARCH = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14\"/></svg>";
declare const _INTERACTIVE = "button,a,input,textarea,select,[role=button],md-text-button,md-filled-button,md-filled-tonal-button,md-outlined-button,md-elevated-button,md-icon-button,md-filled-icon-button,md-filled-tonal-icon-button,md-outlined-icon-button,md-fab";
declare const _IC: {
    kbd: string;
    clock: string;
    edit: string;
    cal: string;
    prev: string;
    next: string;
    down: string;
    up: string;
};
declare const _pad2: (n: any) => string;
export { ARROW_SVG, CLOSE_SVG, DIS12, ITEM_LAYOUT, SWIPE_CSS, _IC, _INTERACTIVE, _SV_BACK, _SV_SEARCH, _SwipeCtl, _controlOf, _kbModality, _onTopLayer, _pad2, _placeAround, _reduceMotion, _resolveFor, _supportsPopover, _swipeActions, _textOf, _ticker, btnVars };
