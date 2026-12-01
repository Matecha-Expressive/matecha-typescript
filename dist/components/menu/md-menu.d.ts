/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdMenu extends MateElement {
    _ot: any;
    initialFocusItem: any;
    _closeT: any;
    _lastReason: any;
    _anchorP: any;
    _reposition: any;
    _outside: any;
    _onKey: any;
    _tt: any;
    _typed: any;
    _shown: any;
    _s: any;
    anchor: string;
    positioning: string;
    quick: boolean;
    hasOverflow: boolean;
    open: boolean;
    xOffset: number;
    yOffset: number;
    typeaheadDelay: number;
    anchorCorner: string;
    menuCorner: string;
    stayOpenOnOutsideClick: boolean;
    stayOpenOnFocusout: boolean;
    skipRestoreFocus: boolean;
    defaultFocus: string;
    variant: string;
    matchAnchorWidth: boolean;
    clampWidth: boolean;
    role: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get anchorElement(): any;
    set anchorElement(v: any);
    _anchorEl(): any;
    get items(): any[];
    _enabled(): any[];
    get surfaceElement(): any;
    show(): void;
    close(): void;
    update(): void;
    disconnectedCallback(): void;
    _requestClose(reason: any): void;
    _doOpen(): void;
    _items(): any[];
    _setActive(item: any, soft?: any): void;
    _doClose(): void;
    _teardown(): void;
    _focusout(): void;
    _place(): void;
    _key(e: any): void;
    _typeahead(ch: any, en: any): void;
}
declare class MdMenuItem extends MateElement {
    _tag: any;
    _item: any;
    _tabbable: any;
    disabled: boolean;
    type: string;
    href: string;
    target: string;
    keepOpen: boolean;
    selected: boolean;
    typeaheadText: string;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get isMenuItem(): boolean;
    _mount(): void;
    _click(e: any): void;
    update(): void;
    focus(o: any): void;
}
declare class MdSubMenu extends MateElement {
    _ot: any;
    _ct: any;
    anchorCorner: string;
    menuCorner: string;
    hoverOpenDelay: number;
    hoverCloseDelay: number;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    get isSubMenu(): boolean;
    get item(): any;
    get menu(): any;
    _wire(): void;
    update(): void;
    show(focusFirst: any): void;
    close(focusItem: any): void;
}
export { MdMenu, MdMenuItem, MdSubMenu };
declare global {
    interface HTMLElementTagNameMap {
        'md-menu': MdMenu;
        'md-menu-item': MdMenuItem;
        'md-sub-menu': MdSubMenu;
    }
}
