/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import '../ripple/md-ripple.js';
import { MateElement } from '../../core/mate-element.js';
declare class MdSideSheet extends MateElement {
    open: boolean;
    standard: boolean;
    position: string;
    headline: string;
    back: boolean;
    noClose: boolean;
    hasActions: boolean;
    quick: boolean;
    returnValue: string;
    _root: any;
    _sheet: any;
    _shown: boolean;
    _esc: any;
    _ct: any;
    _ot: any;
    _prev: any;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    show(): void;
    close(v?: any): void;
    toggle(): void;
    _cancel(why?: string): void;
    disconnectedCallback(): void;
    update(): void;
    _show(): void;
    _hide(): void;
}
export { MdSideSheet };
declare global {
    interface HTMLElementTagNameMap {
        'md-side-sheet': MdSideSheet;
    }
}
