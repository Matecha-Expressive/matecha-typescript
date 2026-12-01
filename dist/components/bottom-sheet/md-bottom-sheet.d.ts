/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdBottomSheet extends MateElement {
    _ot: any;
    _prev: any;
    _ct: any;
    _wasExp: any;
    _p: any;
    _rs: any;
    _ro: any;
    _esc: any;
    _dragged: any;
    _dy: any;
    _shown: any;
    _content: any;
    _sheet: any;
    _root: any;
    open: boolean;
    standard: boolean;
    expanded: boolean;
    noDragHandle: boolean;
    quick: boolean;
    returnValue: string;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    show(): void;
    close(v?: any): void;
    toggle(): void;
    _cancel(): void;
    _height(): void;
    disconnectedCallback(): void;
    update(): void;
    _show(): void;
    _hide(): void;
}
export { MdBottomSheet };
declare global {
    interface HTMLElementTagNameMap {
        'md-bottom-sheet': MdBottomSheet;
    }
}
