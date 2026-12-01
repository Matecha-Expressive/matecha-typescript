/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdFabMenuItem extends MateElement {
    _b: any;
    _tag: any;
    disabled: boolean;
    label: string;
    href: string;
    hasIcon: boolean;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _mount(): void;
    update(): void;
    focus(o: any): void;
}
declare class MdFabMenu extends MateElement {
    _out: any;
    _t: any;
    open: boolean;
    label: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    disconnectedCallback(): void;
    get items(): MdFabMenuItem[];
    show(): void;
    close(): void;
    toggle(): void;
    _stagger(): void;
    update(): void;
}
export { MdFabMenu, MdFabMenuItem };
declare global {
    interface HTMLElementTagNameMap {
        'md-fab-menu-item': MdFabMenuItem;
        'md-fab-menu': MdFabMenu;
    }
}
