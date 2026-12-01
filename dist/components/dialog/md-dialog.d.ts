/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdDialog extends MateElement {
    _ot: any;
    _prev: any;
    _ct: any;
    _p: any;
    _ro: any;
    _shown: any;
    _content: any;
    _panel: any;
    _d: any;
    open: boolean;
    quick: boolean;
    returnValue: string;
    type: string;
    noFocusTrap: boolean;
    fullscreen: boolean;
    stacked: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _blockify(): void;
    _dividers(): void;
    _cancel(): void;
    show(): void;
    close(v?: any): void;
    update(): void;
    _show(): void;
    _hide(): void;
    get dialogElement(): any;
}
export { MdDialog };
declare global {
    interface HTMLElementTagNameMap {
        'md-dialog': MdDialog;
    }
}
