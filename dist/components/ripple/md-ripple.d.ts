/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdRipple extends MateElement {
    _waves: any;
    _offs: any;
    _ctl: any;
    _bind: any;
    _press: any;
    _hover: any;
    _layer: any;
    disabled: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _unbind(): void;
    connected(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    update(): void;
    _sync(): void;
    _start(e: any): void;
    _release(): void;
}
export { MdRipple };
declare global {
    interface HTMLElementTagNameMap {
        'md-ripple': MdRipple;
    }
}
