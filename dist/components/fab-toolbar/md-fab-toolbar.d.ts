/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdToolbarFab extends MateElement {
    _b: any;
    disabled: boolean;
    vertical: boolean;
    label: string;
    static delegatesFocus: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    update(): void;
    focus(o: any): void;
}
declare class MdFabToolbar extends MateElement {
    _out: any;
    expanded: boolean;
    horizontal: boolean;
    variant: string;
    autoClose: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    disconnectedCallback(): void;
    toggle(): void;
    show(): void;
    close(): void;
    _stagger(): void;
    update(): void;
}
export { MdFabToolbar, MdToolbarFab };
declare global {
    interface HTMLElementTagNameMap {
        'md-toolbar-fab': MdToolbarFab;
        'md-fab-toolbar': MdFabToolbar;
    }
}
