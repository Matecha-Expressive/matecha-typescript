/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
import { MateElement } from '../../core/mate-element.js';
declare class MdFocusRing extends MateElement {
    _offs: any;
    _ctl: any;
    _bind: any;
    visible: boolean;
    inward: boolean;
    static props: Record<string, any>;
    static styles: any;
    build(): void;
    _unbind(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    update(): void;
}
export { MdFocusRing };
declare global {
    interface HTMLElementTagNameMap {
        'md-focus-ring': MdFocusRing;
    }
}
