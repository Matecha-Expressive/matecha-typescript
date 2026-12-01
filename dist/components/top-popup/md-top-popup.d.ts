/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdTopPopup extends MateElement {
    _ot: any;
    _prev: any;
    _ct: any;
    _p: any;
    _at: any;
    _esc: any;
    _dy: any;
    _shown: any;
    _panel: any;
    _root: any;
    open: boolean;
    modal: boolean;
    duration: number;
    noSwipeDismiss: boolean;
    quick: boolean;
    returnValue: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    show(): void;
    close(v?: any): void;
    toggle(): void;
    _cancel(): void;
    _arm(): void;
    disconnectedCallback(): void;
    update(): void;
    _show(): void;
    _hide(): void;
}
export { MdTopPopup };
declare global {
    interface HTMLElementTagNameMap {
        'md-top-popup': MdTopPopup;
    }
}
